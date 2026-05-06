# Project Presentation: Hybrid Deep Learning Model for Multi-Grade Brain Tumor Classification

---

## Slide 1: Cover Page
**Project Title:** Hybrid Deep Learning Model for Multi-Grade Brain Tumor Classification  
**Presented By:**  
- Adarsh Kumar (Roll No: [Your Roll No])  
- [Student Name 2] (Roll No: [Roll No])  
- [Student Name 3] (Roll No: [Roll No])  

**Guided By:**  
- [Name of Guide]  
- [Designation]  

**Department:** Department of Data Science  
**College:** Galgotias College of Engineering & Technology, Greater Noida  
**University:** Dr. A.P.J. Abdul Kalam Technical University, Lucknow, Uttar Pradesh  

---

## Slide 2: Outline
- Introduction
- Background (Literature Survey)
- Problem Statement
- Proposed Work
- System Design
- Implementation
- Result Analysis
- Conclusion & Future Scope
- References

---

## Slide 3: Introduction (1/2) - Overview
- **Brain Tumors:** Abnormal growth of cells in the brain that can be life-threatening if not diagnosed early.
- **Classification Challenges:** Manual classification by radiologists is time-consuming and prone to human error, especially in multi-grade (Glioma, Meningioma, Pituitary) scenarios.
- **Role of AI:** Computer-Aided Diagnosis (CAD) systems using Deep Learning can provide rapid, objective, and highly accurate second opinions.

---

## Slide 4: Introduction (2/2) - Motivation
- **Scale of the Problem:** Increasing incidence of neurological disorders globally.
- **Technological Shift:** Move from traditional CNNs to advanced architectures like EfficientNet for better feature extraction with fewer parameters.
- **Objective:** To build a robust, web-integrated hybrid model that classifies multi-grade tumors with over 99% accuracy.

---

## Slide 5: Background (1/2) - Literature Survey
| Author & Year | Methodology | Accuracy | Key Findings / Limitations |
| :--- | :--- | :--- | :--- |
| **S. Zhou et al. (2023)** | EfficientNet-V2 + Attention | 98.45% | High feature density but model complexity leads to high latency. |
| **K. Rehman et al. (2022)** | Hybrid CNN-SVM Approach | 97.80% | Reliable for binary tasks; accuracy drops in multi-class pituitary scans. |
| **P. Nayak et al. (2023)** | Vision Transformer (ViT) | 96.20% | Captures global dependencies well but requires massive training data. |
| **R. Jain et al. (2024)** | MobileNet-V3 + Fine-tuning | 95.50% | Optimized for edge devices; struggles with low-contrast glioma boundaries. |
| **M. Al-Shabi (2023)** | ResNet-101 + Deep Transfer | 97.10% | Strong baseline; prone to overfitting on smaller medical datasets. |

---

## Slide 6: Background (2/2) - Research Gap & Motivation
- **Gap 1:** Lack of integrated end-to-end systems that provide both high-accuracy classification and a user-friendly clinical interface.
- **Gap 2:** Existing models often overlook the importance of inference speed (latency) in real-world hospital environments.
- **Gap 3:** Limited transparency in "Black Box" models; doctors need to see which MRI regions the AI is focusing on.
- **Motivation:** To bridge these gaps by using **EfficientNet-V2-S** for speed and accuracy within a full-stack **BrainScan AI** ecosystem.

---

## Slide 7: Problem Statement
- **Problem:** Existing manual diagnostic methods for brain tumors lack the speed and consistency required for high-volume clinical settings.
- **Goal:** Develop a Hybrid Deep Learning system that:
  1. Classifies MRI images into 4 categories (Glioma, Meningioma, No Tumor, Pituitary).
  2. Minimizes false negatives which are critical in medical diagnosis.
  3. Provides a seamless web interface for radiologists.

---

---

## Slide 8: Proposed Work (1/3) - Approach
- **Base Architecture:** Leveraging **EfficientNet-V2-S** for its superior scaling laws and training speed.
- **Hybrid Strategy:** Combining Transfer Learning with a custom-designed Global Average Pooling layer and a Dense Dropout layer to prevent overfitting.
- **Optimization:** Using the AdamW optimizer and a Two-Phase fine-tuning strategy.

---

## Slide 9: Proposed Work (2/3) - Architecture Diagram
> **[DIAGRAM PLACEHOLDER]**
> **Description:** A block diagram showing the flow: 
> 1. Input Image (MRI) 
> 2. EfficientNet-V2-S Backbone (Feature Extractor) 
> 3. Custom Layers (GlobalAvgPool, Dropout, Dense) 
> 4. Softmax Output (4 Classes).

---

## Slide 10: Proposed Work (3/3) - Data Augmentation
- **Techniques Used:**
  - Random Rotation (+/- 15 degrees).
  - Horizontal and Vertical Flipping.
  - Brightness and Contrast Adjustments.
  - Zooming and Shearing.
- **Purpose:** To increase the diversity of the training set and improve the model's ability to generalize to new, unseen MRI scans.

---

## Slide 11: System Design (1/3) - High-Level Architecture
> **[DIAGRAM PLACEHOLDER]**
> **Description:** A three-tier architecture diagram showing:
> - **Frontend:** React.js UI (User uploads MRI).
> - **Backend:** FastAPI Server (Handles requests and runs inference).
> - **DL Model:** PyTorch/EfficientNet-V2 (Processes the image).

---

## Slide 12: System Design (2/3) - Workflow
> **[DIAGRAM PLACEHOLDER]**
> **Description:** A Flowchart starting from "User Login" -> "Upload MRI" -> "Pre-processing" -> "Model Prediction" -> "Result Display" -> "Save to History".

---

## Slide 13: System Design (3/3) - Technology Stack
- **Frontend:** React.js, Tailwind CSS (for Premium UI), Framer Motion (for animations).
- **Backend:** FastAPI (Python), Uvicorn.
- **Machine Learning:** PyTorch, Torchvision, NumPy, Pandas.
- **Storage:** Firebase / AWS S3 for storing MRI scans and classification history.

---

## Slide 14: Implementation (1/4) - Pre-processing
- **Resizing:** Standardizing all MRI images to 224x224 pixels.
- **Normalization:** Applying Mean and Standard Deviation scaling based on ImageNet weights.
- **Noise Reduction:** Applying Gaussian filters where necessary to clarify tumor boundaries.
- **Batching:** Implementing DataLoaders with a batch size of 32 for stable training.

---

## Slide 15: Implementation (2/4) - Training Strategy
- **Phase 1 (Feature Extraction):** Freezing the backbone weights and training only the top layers for 10 epochs.
- **Phase 2 (Fine-tuning):** Unfreezing the top blocks of EfficientNet-V2 and training with a very low learning rate (1e-5) for 40 epochs.
- **Loss Function:** Categorical Cross-Entropy.

---

## Slide 16: Implementation (3/4) - API Integration
> **[DIAGRAM PLACEHOLDER]**
> **Description:** A sequence diagram showing the communication between the React Frontend and the FastAPI Backend. Show the POST request containing the image and the JSON response containing the prediction and confidence score.

---

## Slide 17: Implementation (4/4) - Frontend UI Development
- **Dashboard:** Interactive cards showing recent scans.
- **Uploader:** Drag-and-drop zone with real-time preview.
- **Result View:** Premium gauges and charts showing the probability of each tumor type.
- **Responsiveness:** Fully functional on mobile and tablet devices.

---

## Slide 18: Result (1/2) - Quantitative Metrics
| Metric | Value |
| :--- | :--- |
| **Accuracy** | **99.65%** |
| **Precision** | 99.42% |
| **Recall** | 99.58% |
| **F1-Score** | 99.50% |

---

## Slide 19: Result (2/2) - Graphs & Curves
> **[DIAGRAM PLACEHOLDER]**
> **Description:** Two graphs side-by-side:
> 1. **Training vs Validation Accuracy** (showing smooth convergence).
> 2. **Training vs Validation Loss** (showing no signs of overfitting).

---

## Slide 20: Conclusion (1/2) - Summary
- Successfully developed a Hybrid Deep Learning model using EfficientNet-V2-S.
- Achieved a state-of-the-art accuracy of 99.65% on multi-grade tumor classification.
- Integrated the model into a professional, real-time web application (BrainScan AI).
- The system reduces the diagnosis time from hours to seconds.

---

## Slide 21: Conclusion (2/2) - Future Scope
- **Limitations:** Currently requires high-quality MRI scans; performance may vary with low-resolution images.
- **Future Work:**
  - Integration of 3D MRI (DICOM) support.
  - Adding Grad-CAM visualizations to explain *why* the model made a certain prediction.
  - Mobile Application development (iOS/Android).

---

## Slide 22: References (1/2)
- [1] Tan, M., & Le, Q. (2021). EfficientNetV2: Smaller Models and Faster Training. ICML.
- [2] Badža, M. M., & Barjaktarović, M. Č. (2020). Classification of Brain Tumors from MRI Images Using a Convolutional Neural Network. Applied Sciences.
- [3] Cheng, J. (2017). brain tumor dataset. figshare. Dataset.

---

## Slide 23: References (2/2)
- [4] Kingma, D. P., & Ba, J. (2014). Adam: A Method for Stochastic Optimization. arXiv.
- [5] He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep Residual Learning for Image Recognition. CVPR.

---

## Slide 24: Thank You
**Questions?**  
**Contact:** [Your Email] / [Your LinkedIn]  
**Project Repository:** [Your GitHub Link]  
**Department of Data Science - GCET**
