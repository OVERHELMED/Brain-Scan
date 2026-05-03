# Brain Tumor Dataset Analysis Report

This report provides a comprehensive overview of the dataset located in `dataset/`. The dataset is structured for a classification task with four categories: **Glioma**, **Meningioma**, **No Tumor**, and **Pituitary**.

## 1. Dataset Structure & Distribution

The dataset is divided into three main splits: `training`, `testing`, and `external`.

| Class | Training | Testing | External | Total |
| :--- | :---: | :---: | :---: | :---: |
| **Glioma** | 4,089 | 554 | 926 | 5,569 |
| **Meningioma** | 4,443 | 612 | 937 | 5,992 |
| **No Tumor** | 4,662 | 545 | 396 | 5,603 |
| **Pituitary** | 4,671 | 600 | 901 | 6,172 |
| **TOTAL** | **17,865** | **2,311** | **3,160** | **23,336** |

### Observations:
- **Balance**: The training set is relatively well-balanced across the four classes.
- **Split Ratios**: 
    - Training: ~76.5%
    - Testing: ~10%
    - External: ~13.5%
- **External Set**: The `external` set has a significantly lower count of `notumor` samples compared to other classes, which should be noted if used for validation.

## 2. Image Properties

| Property | Value |
| :--- | :--- |
| **Format** | JPEG (.jpg) |
| **Dimensions** | 512 x 512 pixels (Consistent) |
| **Color Space** | RGB (Stored as 3-channel, though MRI data) |
| **File Size** | Varies (Standard JPEG compression) |

## 3. Preparation for ML Model Training

Based on this analysis, the following preparation steps are recommended:

### Data Loading & Preprocessing
- **Normalization**: Rescale pixel values from [0, 255] to [0, 1] or [-1, 1].
- **Resizing**: While 512x512 is high quality, common architectures (ResNet, EfficientNet) often use 224x224 or 299x299 to reduce computational cost.
- **Augmentation**: Since the classes are balanced, focus on augmentations like rotation, zooming, and horizontal flipping (if medically appropriate) to improve generalization.

### Training Strategy
- **Framework**: Suggest using PyTorch or TensorFlow/Keras.
- **Loss Function**: Categorical Crossentropy (since it's a multi-class problem).
- **Validation**: Use the `testing` split for internal validation and `external` for final robustness testing.

---
*Analysis completed on May 2, 2026.*
