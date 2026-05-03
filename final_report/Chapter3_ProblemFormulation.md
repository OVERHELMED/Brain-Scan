# Chapter 3: Problem Formulation

## 3.1 Problem Statement
The manual classification of brain tumors from MRI scans is a high-stakes, labor-intensive process prone to human error and fatigue. Existing automated solutions often struggle with:
1.  **Multi-Grade Complexity**: Distinguishing between similar-looking tumor types (e.g., Glioma vs. Meningioma).
2.  **Domain Shift**: Poor generalization when moving from training data to scans from different clinical environments.
3.  **Efficiency**: High computational requirements that prevent real-time clinical use.

The goal is to design a system that classifies MRI scans into four categories (Glioma, Meningioma, Pituitary, No Tumor) with >95% accuracy and robust generalization.

## 3.2 Dataset Description
The project utilizes a comprehensive dataset consisting of T1-weighted contrast-enhanced MRI images.
- **Internal Dataset**: Divided into training (5,712 images) and testing (1,311 images) sets.
- **External Dataset**: An independent set of 3,160 images used solely for robustness validation.
- **Classes**: 
  - **Glioma**: A common type of tumor originating in the glial cells.
  - **Meningioma**: A tumor that arises from the meninges (membranes covering the brain).
  - **Pituitary**: Tumors in the pituitary gland.
  - **No Tumor**: Healthy brain scans.

## 3.3 Objectives and Constraints
### 3.3.1 Technical Objectives
- **High Sensitivity**: Minimize false negatives (missing a tumor).
- **High Precision**: Minimize false positives (misidentifying a tumor type).
- **Inference Speed**: Prediction must be delivered in under 2 seconds.

### 3.3.2 Constraints
- **Hardware**: Must be deployable on standard server hardware without requiring high-end data center GPUs.
- **Data Privacy**: The system must handle medical data securely (integrated via Firebase Auth).

## 3.4 Evaluation Metrics
To mathematically formulate the success of the model, we use:
1.  **Accuracy**: $\frac{TP + TN}{TP + TN + FP + FN}$
2.  **Precision**: $\frac{TP}{TP + FP}$
3.  **Recall (Sensitivity)**: $\frac{TP}{TP + FN}$
4.  **F1-Score**: $2 \times \frac{Precision \times Recall}{Precision + Recall}$
5.  **Confusion Matrix**: To visualize the misclassification between specific classes.

## 3.5 Research Questions
- Can a compound-scaled architecture like EfficientNet-V2-S outperform traditional ResNet models in neuro-oncology?
- Does a two-phase fine-tuning strategy (warmup + full unfreeze) significantly improve generalization on external data?
- How can a web-based full-stack architecture be optimized for medical imaging workflows?
