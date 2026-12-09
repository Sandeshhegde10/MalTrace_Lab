# 🛡️ Android Malware Detection (AMD)

An AI-powered **Android Malware Detection** web platform that analyzes `.apk` files using static feature extraction and machine learning classification to identify malicious applications.

> **Developed by:** **Team Limitless Legends** — Sandesh, Likhit, Amogh, and Manomaya (**BMS College of Engineering**)

---

## ✨ Features

- **Static APK Analysis** — Extracts permissions, hardware/software features, activities, services, receivers, providers, intent filters, and Dalvik classes/methods using **Androguard** without executing the app.
- **Feature Selection & Preprocessing** — Applies label encoding, mean imputation, min-max normalization, Relevance-Redundancy Feature Selection (**RRFS** with Fisher's Ratio & Absolute Cosine), and random oversampling.
- **Multiple ML Classifiers** — Supports **KNN**, **Random Forest (RF)**, **SVM**, **Naive Bayes (NB)**, and **MLP** with 5-fold stratified cross-validation and `RandomizedSearchCV` hyperparameter tuning.
- **FastAPI Backend** — REST API for model training (`/train`), APK scanning (`/predict_apk`), and health checks (`/health`).
- **Interactive Web UI** — Dark cybersecurity-themed **React + TypeScript + Material-UI + Three.js** frontend with drag-and-drop APK upload, live scan progress, results visualization, scan history, and backend status monitoring.

---

## 📁 Project Structure

```text
Malware-detection-ml/
├── backend/
│   ├── app.py                  # Primary FastAPI server (model loading, /train, /predict_apk, /health)
│   └── api.py                  # Alternative FastAPI entrypoint
├── frontend/
│   ├── src/
│   │   ├── components/         # CyberBackdrop (Three.js 3D scene) & floating dock Navbar
│   │   ├── pages/              # HomePage, LoadingPage, ResultsPage, HistoryPage, SettingsPage, AboutPage
│   │   ├── App.tsx             # Router & theme provider
│   │   └── theme.js            # Dark cybersecurity MUI theme tokens
│   ├── package.json
│   └── index.html
├── FeatureExtractionModule/
│   └── FeatureExtraction.py    # Static APK feature extraction & fuzzy matching
├── MachineLearningModule/
│   ├── Classifiers/            # RF, SVM, KNN, NB, MLP classifiers
│   ├── DataAcquisition/        # CSV dataset loader
│   ├── DataPreProcessing/      # Conversions, Missing Values, Normalisation, RRFS, Balancing
│   ├── DataSplittingAndCV/     # Train/test split & Stratified K-Fold CV
│   ├── ModelEvaluation/        # Accuracy, Precision, Recall, F1-Score, ROC-AUC, Confusion Matrix
│   └── MachineLearningFlow.py  # End-to-end training & persistence pipeline
├── Datasets/
│   ├── Drebin_v1.csv
│   └── Dataset-features-categories.csv
├── Util/
│   └── Util.py                 # Evaluation metrics reporting
├── test/
│   ├── conftest.py
│   └── test_feature_extraction.py
├── main.py                     # CLI entrypoint for training & APK prediction
├── pyproject.toml
└── requirements.txt
```

---

## 🚀 Quick Start

### 1. Backend & ML Setup

```bash
# Create and activate a Python 3.13+ virtual environment
python -m venv .venv
# Windows:
.venv\Scripts\activate
# Linux/macOS:
# source .venv/bin/activate

# Install Python dependencies
pip install androguard fuzzywuzzy python-Levenshtein imbalanced-learn scikit-learn pandas numpy scipy matplotlib joblib fastapi uvicorn python-multipart pytest
```

### 2. Train the Model

```bash
python main.py --dataset Datasets/Drebin_v1.csv --algorithm KNN
```

This trains the classifier and saves `models/final_model.joblib` and `models/most_relevant_features.pkl`.

### 3. Start the Backend Server

```bash
uvicorn backend.app:app --host 127.0.0.1 --port 8000
```

### 4. Start the Frontend

```bash
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```

Open **`http://127.0.0.1:5173/home`** in your browser.

---

## 🧪 Testing & Verification

```bash
# Run Python unit tests
pytest -v

# Run frontend lint & production build
cd frontend
npm run lint
npm run build
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Check API status and whether a trained model is loaded |
| `POST` | `/train` | Train a model (`dataset_path`, `algorithm`) |
| `POST` | `/predict_apk` | Upload an `.apk` file and receive malware prediction & confidence |
