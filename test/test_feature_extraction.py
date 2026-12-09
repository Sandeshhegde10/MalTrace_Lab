import numpy as np
from unittest.mock import patch, MagicMock
from FeatureExtractionModule.FeatureExtraction import feature_extraction


@patch("FeatureExtractionModule.FeatureExtraction.AnalyzeAPK")
@patch("FeatureExtractionModule.FeatureExtraction.fuzz.ratio")
def test_feature_extraction_basic(mock_ratio, mock_analyzeapk):
    # Mock AnalyzeAPK return values
    mock_a = MagicMock()
    mock_d = [MagicMock()]
    mock_analyzeapk.return_value = (mock_a, mock_d, None)

    # Mock the APK object behavior
    mock_a.get_activities.return_value = ["MainActivity"]
    mock_a.get_services.return_value = ["MyService"]
    mock_a.get_receivers.return_value = ["MyReceiver"]
    mock_a.get_providers.return_value = ["MyProvider"]
    mock_a.get_permissions.return_value = ["android.permission.INTERNET"]
    mock_a.get_features.return_value = ["android.hardware.camera"]
    mock_a.get_intent_filters.return_value = {
        "action": ["ACTION_MAIN"],
        "category": ["CATEGORY_LAUNCHER"],
    }

    # Mock the Dalvik class/method extraction
    mock_class = MagicMock()
    mock_class.get_name.return_value = "Lcom/example/MainActivity;"
    mock_method = MagicMock()
    mock_method.get_name.return_value = "onCreate"
    mock_class.get_methods.return_value = [mock_method]
    mock_d[0].get_classes.return_value = [mock_class]

    # Mock fuzzy matching
    mock_ratio.return_value = 95  # Always above threshold

    # Run the function
    apk_path = "dummy.apk"
    most_relevant_features = ["android.permission.INTERNET", "android.hardware.camera"]
    result = feature_extraction(apk_path, most_relevant_features)

    # Assertions
    assert isinstance(result, np.ndarray)
    assert result.shape == (1, len(most_relevant_features))
    assert np.all(result == 1)
