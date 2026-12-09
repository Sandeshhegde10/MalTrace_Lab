import statistics
import sys

import numpy as np
import pandas as pd
from scipy.spatial.distance import cosine


# --------------- Relevance-Redundancy Feature Selection (RRFS) --------------- #
def relevance_redundancy_feature_selection(dataset, class_name, relevance_measure, ms):
    """
    Function to perform Relevance-Redundancy Feature Selection (RRFS).

    Input:
        dataset
        class name
        relevance_measure - chosen relevance measure FR (Fisher's Ratio) or MM (Mean-Median)
        ms - maximum allowed similarity between consecutive pairs of features

    Output:
        dataset after RRFS
    """

    # Relevance
    if relevance_measure == "FR":
        dataset = relevance_measure_fisher_ratio(dataset, class_name)
    elif relevance_measure == "MM":
        dataset = relevance_measure_mean_median(dataset)
    else:
        print("ERROR - No feature selection relevance method choosen")
        sys.exit(1)

    # Redundancy
    dataset = redundancy_measure_absolute_cosine(dataset, ms)

    return dataset


# --------------- Relevance measure (unsupervised): Mean-median (MM) --------------- #
def relevance_measure_mean_median(dataset):
    """
    Function to reduce the number of features in the dataset based on the Mean-median (MM) relevance measure.

    Input:
        dataset

    Output:
        dataset with the features kept after applying the (unsupervised) relevance measure MM
    """

    features = dataset.columns.values
    arr_mm, arr_mm_features = [], []

    for feature in features:
        mm_value = abs(np.mean(dataset[feature]) - np.median(dataset[feature]))
        arr_mm.append(mm_value)
        arr_mm_features.append(feature)

    df = pd.DataFrame(arr_mm, index=pd.Index(arr_mm_features))
    features = cumulative_relevance(df)

    return dataset[features]


# --------------- Relevance measure (supervised): Fisher's ratio (FR) --------------- #
def relevance_measure_fisher_ratio(dataset, class_name):
    """
    Function to reduce the number of features in the dataset based on the Fisher's ratio (FR) relevance measure.

    Input:
        dataset

    Output:
        dataset with the features kept after applying the (supervised) relevance measure FR
    """

    features = [f for f in dataset.columns.values if f != class_name]
    arr_fr, arr_fr_features = [], []

    class_name_values = dataset[class_name].unique()
    if len(class_name_values) < 2:
        return dataset[features]

    for feature in features:
        class0_vals = dataset.loc[
            dataset[class_name] == class_name_values[0], feature
        ]
        class1_vals = dataset.loc[
            dataset[class_name] == class_name_values[1], feature
        ]

        # Mean values for each class label
        feature_mean_for_class0 = np.mean(class0_vals)
        feature_mean_for_class1 = np.mean(class1_vals)

        # Variance values for each class label
        feature_variance_for_class0 = (
            float(np.var(class0_vals, ddof=1)) if len(class0_vals) > 1 else 0.0
        )
        feature_variance_for_class1 = (
            float(np.var(class1_vals, ddof=1)) if len(class1_vals) > 1 else 0.0
        )

        if feature_variance_for_class0 + feature_variance_for_class1 == 0:
            continue

        fr_value = np.square(feature_mean_for_class0 - feature_mean_for_class1) / (
            feature_variance_for_class0 + feature_variance_for_class1
        )
        arr_fr.append(fr_value)
        arr_fr_features.append(feature)

    df = pd.DataFrame(arr_fr, index=pd.Index(arr_fr_features))
    features = cumulative_relevance(df)

    return dataset[features]


# --------------- Cumulative relevance --------------- #
def cumulative_relevance(df):
    """
    Function to obtained the features to be kept in the dataset based on cumulative relevance.

    Input:
        df - dataframe containing the relevance measure values for each feature and each feature's name

    Output:
        features to be kept based on the cumulative relevance threshold
    """
    if df.empty:
        return []

    df = df.copy()
    total = df[0].sum()
    if total == 0:
        return list(df.index.values)

    df[0] = df[0] / total
    df = df.sort_values(by=0, ascending=False)

    cumulative = 0.0
    features = []
    for i in df.index.values:
        if cumulative < 0.99:
            cumulative = cumulative + df.loc[i, 0]
            features.append(i)

    return features


# --------------- Redundancy measure: Absolute cosine (AC) --------------- #
def redundancy_measure_absolute_cosine(dataset, ms):
    """
    Function to reduce the number of features in the dataset based on the Absolute cosine (AC) redundancy measure.

    Input:
        dataset

    Output:
        dataset with the features kept after applying the redundancy measure AC
    """

    features = list(dataset.columns.values)
    if len(features) <= 1:
        return dataset[features]

    features_keep = [features[0]]
    prev = 0

    for i in range(1, len(features)):
        u = dataset[features[i]]
        v = dataset[features[prev]]
        if np.linalg.norm(u) == 0 or np.linalg.norm(v) == 0:
            s = 0.0
        else:
            # Cosine between consecutive features
            s = 1 - cosine(u, v)
        if s < ms:
            features_keep.append(features[i])
            prev = i

    return dataset[features_keep]
