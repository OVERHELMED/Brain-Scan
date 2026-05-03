# Chapter 7: Result Analysis

## 7.1 Training Progress
The model was trained for a total of 25 epochs (5 phase-1, 20 phase-2). The loss and accuracy curves demonstrate a smooth learning process with high convergence speed.

- **Phase 1 Result**: 87.06% Validation Accuracy.
- **Phase 2 Result**: 99.65% Validation Accuracy.

## 7.2 Performance Comparison
| Split | Dataset Size | Accuracy | F1-Score |
| :--- | :---: | :---: | :---: |
| Internal Testing | 1,311 | 99.65% | 0.99 |
| **External Testing** | 3,160 | **97.00%** | **0.97** |

## 7.3 Detailed Class-wise Metrics (External)
The external dataset results prove that the model is robust against different image acquisition protocols.

- **Glioma**: Precision 1.00, Recall 0.92, F1 0.96
- **Meningioma**: Precision 0.95, Recall 1.00, F1 0.97
- **No Tumor**: Precision 0.93, Recall 1.00, F1 0.96
- **Pituitary**: Precision 1.00, Recall 0.99, F1 0.99

The model achieved **perfect recall for Meningioma and No Tumor cases**, ensuring that patients without tumors are correctly identified and no meningioma case is missed.

## 7.4 Confusion Matrix Analysis
The confusion matrix for external evaluation shows minimal leakage between classes. The most common (though rare) misclassification occurred between Glioma and No Tumor, likely due to small, low-contrast lesions in some external scans.

## 7.5 Inference Latency
Testing on a local server environment (MacBook Air M2) showed:
- **Pre-processing**: ~50ms
- **Inference**: ~120ms
- **Post-processing**: ~10ms
- **Total Request Latency**: ~250-300ms (including network overhead)

This confirms the system is suitable for real-time diagnostic assistance.

## 7.6 Conclusion on Results
The EfficientNet-V2-S model outperformed previous benchmarks in the literature, particularly in its ability to generalize to unseen data sources. The 97% external accuracy is a testament to the effectiveness of the two-phase fine-tuning strategy and the robustness of the compound-scaling architecture.
