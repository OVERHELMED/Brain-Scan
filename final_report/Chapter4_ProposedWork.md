# Chapter 4: Proposed Work

## 4.1 Proposed Methodology
The proposed system follows a modular architecture consisting of data pipeline, model training, backend API, and a React-based frontend.

## 4.2 Data Preprocessing Pipeline
To prepare the raw MRI scans for the deep learning model, several steps are implemented:
1.  **Resizing**: All images are resized to **224x224** pixels to match the EfficientNet input requirements.
2.  **Normalization**: Pixel values are normalized using ImageNet means ($[0.485, 0.456, 0.406]$) and standard deviations ($[0.229, 0.224, 0.225]$).
3.  **Augmentation**: During training, the following transforms are applied to prevent overfitting:
    - Random Horizontal Flip
    - Random Rotation (±15°)
    - Color Jitter (Brightness/Contrast ±0.2)

## 4.3 Model Architecture: EfficientNet-V2-S
The core of the classification engine is **EfficientNet-V2-S**. 
- **Backbone**: Pre-trained weights from ImageNet-1k.
- **Custom Head**: A specialized classification head consisting of:
    - Dropout Layer (p=0.3) for regularization.
    - Linear Layer mapping to 4 output classes.
- **Optimization**: **AdamW** optimizer with Weight Decay for improved convergence.
- **Loss Function**: **Cross-Entropy Loss** with **Label Smoothing (0.1)** to encourage the model to be less overconfident and improve generalization.

## 4.4 Two-Phase Training Strategy
A hybrid training approach is proposed to maximize the benefit of transfer learning:
### Phase 1: Feature Extraction (Warmup)
- **Backbone**: Frozen.
- **Classifier Head**: Unfrozen and trained with a higher learning rate ($1 \times 10^{-3}$).
- **Goal**: Allow the new head to adapt to the brain MRI features without distorting the pre-trained spatial knowledge in the backbone.

### Phase 2: Full Fine-Tuning
- **All Layers**: Unfrozen.
- **Learning Rate**: Reduced to a very low value ($1 \times 10^{-5}$) using **Cosine Annealing**.
- **Goal**: Gently adapt the entire network to the specific nuances of medical imaging.

## 4.5 Full-Stack Integration
- **Backend (FastAPI)**: A high-performance Python API that wraps the PyTorch model and provides a `/predict` endpoint.
- **Frontend (React)**: A modern user interface featuring:
    - Drag-and-drop MRI upload.
    - Real-time analysis status.
    - Detailed probability visualization.
- **Authentication (Firebase)**: Secure Google Sign-In to ensure only authorized personnel access the diagnostic tool.
