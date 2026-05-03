# Chapter 2: Literature Review

## 2.1 Introduction to Medical Image Classification
The field of medical image classification has evolved significantly over the past decade. Traditional methods relied on handcrafted feature extraction techniques such as Scale-Invariant Feature Transform (SIFT) and Histogram of Oriented Gradients (HOG), followed by classical machine learning classifiers like Support Vector Machines (SVM) or Random Forests. While effective to an extent, these methods often failed to capture the intricate spatial hierarchies present in MRI scans.

## 2.2 Deep Learning in Neuro-Oncology
The advent of Convolutional Neural Networks (CNNs) revolutionized brain tumor classification. Key milestones include:
- **LeNet and AlexNet**: Established the potential of deep architectures for pattern recognition.
- **ResNet (Residual Networks)**: Introduced skip connections, allowing for much deeper models (ResNet-50, ResNet-101) by solving the vanishing gradient problem.
- **VGGNet**: Demonstrated that smaller filters (3x3) in deeper layers could achieve high performance.

## 2.3 EfficientNet Architecture
EfficientNet, introduced by Tan and Le (2019), proposed a novel scaling method called "Compound Scaling" that uniformly scales width, depth, and resolution. This project utilizes **EfficientNet-V2-S**, which improves upon the original version with faster training speeds and better parameter efficiency through the use of Fused-MBConv layers and progressive learning.

## 2.4 Comparative Studies
Several studies have compared different architectures for brain tumor classification:
- **MobileNetV2**: Often used for edge deployments due to its lightweight nature, but sometimes lacks the representational power for multi-grade classification (averaging ~80-85% accuracy in complex scenarios).
- **InceptionV3**: Uses multi-scale feature extraction but can be computationally expensive to train and deploy.
- **EfficientNet series**: Consistently outperforms both ResNet and Inception on ImageNet and various medical benchmarks while using fewer parameters.

## 2.5 Transfer Learning in Medical Imaging
Given the relatively limited availability of labeled medical data compared to natural images, Transfer Learning has become a standard practice. Pre-training models on massive datasets like ImageNet and fine-tuning them on specific medical tasks allows the model to leverage low-level features (edges, textures) while specializing in the high-level semantic features of MRI scans.

## 2.6 Gap in Existing Literature
While many researchers have achieved high accuracy on specific, curated datasets, there is often a significant drop in performance when these models are tested on external data from different MRI machines or hospitals. This project addresses this gap by implementing a robust two-phase training strategy and validating the model on an independent external dataset.
