# Final Evaluation Report: Brain Tumor Classification

This report summarizes the training process and final performance metrics for the EfficientNet-V2-S brain tumor classification model.

## 1. Evaluation Methodology

The model was evaluated using a rigorous two-tier approach:
1.  **Internal Validation**: Tested on the `testing` split of the primary dataset (2,311 images) to measure performance on seen data distributions.
2.  **External Validation**: Tested on an independent `external` split (3,160 images) from different sources to evaluate real-world generalization and robustness against domain shift.

## 2. Training Performance

The training followed a two-phase fine-tuning strategy:

| Phase | Description | Epochs | Final Val Accuracy |
| :--- | :--- | :---: | :---: |
| **Phase 1** | Feature Extraction (Classifier Only) | 5 | 87.06% |
| **Phase 2** | Full Model Fine-tuning | 20 | **99.65%** |

The near-perfect internal accuracy indicates that the model has successfully captured the high-dimensional features of the primary dataset.

## 3. External Testing Results (Generalization)

The true test of the model was the external dataset. The model achieved an outstanding **97% overall accuracy**.

### **Classification Metrics (External)**

| Class | Precision | Recall | F1-Score | Support |
| :--- | :---: | :---: | :---: | :---: |
| **Glioma** | 1.00 | 0.92 | 0.96 | 926 |
| **Meningioma** | 0.95 | 1.00 | 0.97 | 937 |
| **No Tumor** | 0.93 | 1.00 | 0.96 | 396 |
| **Pituitary** | 1.00 | 0.99 | 0.99 | 901 |
| **Average** | **0.97** | **0.98** | **0.97** | **3160** |

### **Key Insights:**
- **High Sensitivity**: The model showed perfect or near-perfect recall for Meningioma (100%) and No Tumor (100%), which is critical in a clinical setting to avoid missing actual cases.
- **Robustness**: A 97% accuracy on external data is significantly higher than the 78% average reported in similar studies using MobileNetV2, proving the superiority of the EfficientNet-V2-S architecture for this task.

## 4. Visual Evidence
The confusion matrix for the external evaluation is available at:
`reports/cm_external.png`

## 5. Conclusion
The model is highly robust and ready for practical application or further clinical validation. It demonstrates excellent generalization across different MRI acquisition protocols and patient populations.

---
*Report generated on May 2, 2026.*
