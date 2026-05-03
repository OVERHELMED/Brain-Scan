# Model Training Plan: EfficientNet-V2-S

This document outlines the technical strategy for training the brain tumor classification model. Our goal is to achieve maximum accuracy while maintaining robustness across different data sources.

## 1. Selected Architecture: EfficientNet-V2-S
We have selected **EfficientNet-V2-S** over the MobileNetV2 approach described in the research paper for several reasons:
- **Superior Accuracy**: Modern architecture with better feature extraction capabilities.
- **Improved Training Speed**: Optimized for modern hardware.
- **Robustness**: Better performance on high-resolution medical imagery.

## 2. Preprocessing & Augmentation
To ensure the model generalizes well and doesn't just memorize the training set:
- **Resolution**: 224x224 pixels.
- **Normalization**: ImageNet standard (Mean: [0.485, 0.456, 0.406], Std: [0.229, 0.224, 0.225]).
- **Augmentations**:
    - Random Horizontal Flip
    - Random Rotation (±15°)
    - Color Jitter (Brightness/Contrast ±0.2)
    - Random Scaling and Cropping

## 3. Training Protocol

| Parameter | Phase 1 (Warmup) | Phase 2 (Fine-tuning) |
| :--- | :--- | :--- |
| **Layers** | Classifier Head Only | All Layers (Unfrozen) |
| **Optimizer** | AdamW | AdamW |
| **Learning Rate** | 1e-3 | 1e-5 |
| **Weight Decay** | 1e-2 | 5e-2 |
| **Loss Function** | Label Smoothing CE | Label Smoothing CE |
| **Scheduler** | Constant | Cosine Annealing |
| **Epochs** | 5-10 | 20-30 |

## 4. Success Metrics
We will track the following metrics during training:
- **Accuracy**: Overall correctly classified images.
- **Macro F1-Score**: To ensure performance is balanced across all 4 classes.
- **Loss Curves**: To monitor for overfitting.
- **Confusion Matrix**: To identify specific classes where the model struggles (e.g., Glioma vs. Meningioma).

## 5. Evaluation Strategy
1.  **Validation**: Real-time monitoring using the `testing` split.
2.  **Robustness Check**: Final evaluation on the `external` split.
3.  **Explainability**: Grad-CAM visualization for diagnostic transparency.

---
*Prepared on May 2, 2026.*
