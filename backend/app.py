from __future__ import annotations

import os
import pickle
import shutil
import tempfile
from contextlib import asynccontextmanager
from typing import Optional

import joblib
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from MachineLearningModule import MachineLearningFlow
from FeatureExtractionModule import FeatureExtraction

REPO_ROOT = os.path.dirname(os.path.dirname(__file__))
MODELS_DIR = os.path.join(REPO_ROOT, "models")
MODEL_FILE = os.path.join(MODELS_DIR, "final_model.joblib")
FEATURES_FILE = os.path.join(MODELS_DIR, "most_relevant_features.pkl")

# In-memory store for trained classifier and feature list
MODEL: dict = {"classifier": None, "features": None}


def _load_persisted_model() -> bool:
    """Load persisted model and features from disk if available."""
    if os.path.isfile(MODEL_FILE) and os.path.isfile(FEATURES_FILE):
        try:
            MODEL["classifier"] = joblib.load(MODEL_FILE)
            with open(FEATURES_FILE, "rb") as f:
                MODEL["features"] = pickle.load(f)
            return True
        except Exception:
            MODEL["classifier"] = None
            MODEL["features"] = None
    return False


@asynccontextmanager
async def lifespan(app: FastAPI):
    _load_persisted_model()
    yield


app = FastAPI(title="Android Malware Detection API", lifespan=lifespan)

# Root directory for datasets; user-provided paths must resolve within this directory
DATASETS_ROOT = os.path.abspath(
    os.path.normpath(os.path.join(REPO_ROOT, "Datasets"))
)

# Cache the resolved datasets root to avoid redundant filesystem operations
DATASETS_ROOT_REAL = os.path.realpath(DATASETS_ROOT)

# Allow frontend dev server origins during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_default_dataset_path() -> str:
    default = os.path.join(DATASETS_ROOT, "Drebin_v1.csv")
    return default


def validate_dataset_path(user_path: Optional[str]) -> str:
    """
    Validate and sanitize a user-provided dataset path.

    Returns the absolute, sanitized path if valid.
    Raises HTTPException if the path is invalid or outside the allowed directory.
    """
    if user_path is None:
        # Use the default dataset inside the datasets root
        safe_path = get_default_dataset_path()
    else:
        # Strip whitespace and reject empty strings
        user_path = user_path.strip()
        if not user_path:
            raise HTTPException(status_code=400, detail="Dataset path cannot be empty")

        # Reject absolute paths to prevent directory traversal
        if os.path.isabs(user_path):
            raise HTTPException(
                status_code=400,
                detail="Dataset path must be relative, absolute paths are not allowed",
            )

        # Reject paths containing null bytes
        if "\x00" in user_path:
            raise HTTPException(
                status_code=400, detail="Invalid characters in dataset path"
            )

        # Join with the datasets root and resolve to absolute path
        safe_path = os.path.join(DATASETS_ROOT, user_path)

    # Resolve the path completely, following symlinks
    resolved_path = os.path.realpath(safe_path)

    # Check that the resolved path is within the allowed directory
    # Strip trailing separator to handle consistent behavior across platforms
    normalized_root = DATASETS_ROOT_REAL.rstrip(os.sep)

    # Ensure path is strictly within the directory (not the directory itself)
    if not resolved_path.startswith(normalized_root + os.sep):
        raise HTTPException(status_code=400, detail="Invalid dataset path")

    # Verify the path points to a file, not a directory
    if not os.path.isfile(resolved_path):
        raise HTTPException(status_code=400, detail="Dataset file not found")

    return resolved_path


@app.post("/train")
def train(dataset_path: Optional[str] = None, algorithm: str = "KNN"):
    # Validate and sanitize the dataset path
    resolved_dataset_path = validate_dataset_path(dataset_path)

    classifier, most_relevant_features, evaluation_metrics = (
        MachineLearningFlow.machine_learning_flow(resolved_dataset_path, algorithm)
    )
    MODEL["classifier"] = classifier
    MODEL["features"] = most_relevant_features

    # Return relative path instead of absolute to avoid leaking server structure
    relative_path = os.path.relpath(resolved_dataset_path, DATASETS_ROOT_REAL)
    return JSONResponse(
        {"status": "trained", "algorithm": algorithm, "dataset": relative_path}
    )


@app.post("/predict_apk")
async def predict_apk(file: UploadFile = File(...)):
    if MODEL.get("classifier") is None or MODEL.get("features") is None:
        if not _load_persisted_model():
            raise HTTPException(
                status_code=400, detail="Model not trained. Call /train first."
            )

    safe_filename = os.path.basename(file.filename or "upload.apk")
    suffix = ".apk"
    if not safe_filename.lower().endswith(suffix):
        raise HTTPException(status_code=400, detail="Uploaded file is not an APK")

    # Save uploaded APK to a temp file
    tmp_dir = tempfile.mkdtemp(prefix="apk_upload_")
    try:
        tmp_path = os.path.join(tmp_dir, safe_filename)
        with open(tmp_path, "wb") as f:
            shutil.copyfileobj(file.file, f)

        # Extract features and predict
        try:
            extracted = FeatureExtraction.feature_extraction(
                tmp_path, MODEL["features"]
            )
        except Exception as e:
            raise HTTPException(
                status_code=500, detail=f"Feature extraction failed: {e}"
            )

        try:
            clf = MODEL["classifier"]
            pred = clf.predict(extracted)
            confidence = None
            if hasattr(clf, "predict_proba"):
                probs = clf.predict_proba(extracted)
                if len(probs) > 0:
                    confidence = round(float(max(probs[0])) * 100, 1)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")

        return JSONResponse(
            {
                "filename": safe_filename,
                "prediction": pred.tolist() if hasattr(pred, "tolist") else str(pred),
                "confidence": confidence,
            }
        )
    finally:
        try:
            shutil.rmtree(tmp_dir)
        except Exception:
            pass


@app.get("/health")
def health():
    if MODEL.get("classifier") is None:
        _load_persisted_model()
    return {"status": "ok", "model_loaded": MODEL.get("classifier") is not None}


# Serve static frontend if `frontend/dist` exists
frontend_dist = os.path.join(REPO_ROOT, "frontend", "dist")
if os.path.isdir(frontend_dist):
    app.mount("/", StaticFiles(directory=frontend_dist, html=True), name="frontend")
