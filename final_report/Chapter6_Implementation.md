CHAPTER 6
IMPLEMENTATION
The implementation phase of the proposed Hybrid Deep Learning Model for Brain Tumor MRI Classification System focuses on translating the designed architecture into a functional, deployable application. This stage integrates deep learning-based image classification with a modern web-based interface, enabling real-time interaction between the user and the AI system.
The implementation combines multiple technologies, including deep learning frameworks, backend APIs, and frontend interfaces, to ensure a seamless and efficient workflow. The system is designed to accept MRI images, process them using a trained deep learning model, and provide accurate classification results with minimal latency.
Unlike traditional standalone machine learning pipelines, the proposed system is implemented as a complete application consisting of a frontend interface, backend processing layer, and AI inference engine. This integrated approach enhances usability, scalability, and real-world applicability.
The implementation follows a structured approach involving:
•	Model development and training using deep learning frameworks 
•	Backend API development for handling prediction requests 
•	Frontend interface for user interaction 
•	Secure authentication mechanisms 
•	Efficient deployment strategies 
The primary objectives of the implementation phase are:
•	To develop a reliable and efficient brain tumor classification system 
•	To ensure real-time processing and low latency 
•	To provide a user-friendly interface for medical professionals 
•	To maintain modularity and scalability for future enhancements 
The system successfully bridges the gap between complex AI models and practical clinical usage by providing a complete end-to-end solution.
 
6.1 Development Environment and Tools
The implementation of the proposed system is carried out using a well-defined development environment that supports efficient deep learning computation, backend processing, and frontend interaction. The selection of tools and technologies ensures high performance, flexibility, and ease of development.
 
6.1.1 Hardware Environment
The system is developed and tested on a machine equipped with modern hardware capabilities to support deep learning operations.
•	Device: MacBook Air 
•	Processor: Apple M2 Chip 
•	Memory: 16 GB RAM 
•	Acceleration: Apple Silicon MPS (Metal Performance Shaders) 
The use of MPS enables hardware-accelerated tensor operations, improving both training and inference performance without requiring a dedicated GPU.
 
6.1.2 Programming Languages
The implementation utilizes multiple programming languages suited to different components of the system:
•	Python 3.10 for backend and deep learning implementation 
•	JavaScript (ES6+) for frontend development 
Python is chosen for its strong ecosystem in machine learning and deep learning, while JavaScript enables the development of interactive user interfaces.
 
6.1.3 Deep Learning Frameworks
The AI component of the system is implemented using PyTorch and TIMM (PyTorch Image Models).
•	PyTorch provides dynamic computation graphs and efficient tensor operations 
•	TIMM offers access to state-of-the-art pretrained models, including EfficientNet-V2-S 
These frameworks enable the implementation of a robust and efficient deep learning model for MRI classification.
 
6.1.4 Backend Framework
The backend is implemented using FastAPI, a modern Python-based web framework.
Key features include:
•	Asynchronous request handling 
•	High performance and low latency 
•	Easy integration with machine learning models 
•	Automatic request validation 
FastAPI is responsible for receiving MRI images, processing them, and returning classification results.
 
6.1.5 Frontend Framework
The frontend is developed using React, a widely used JavaScript library for building user interfaces.
Key features include:
•	Component-based architecture 
•	Efficient state management 
•	Dynamic UI rendering 
•	Integration with backend APIs 
The frontend provides an intuitive interface for uploading MRI scans and viewing results.
 
6.1.6 Build and Development Tools
The system uses modern development tools to streamline the workflow:
•	Vite for fast frontend build and development 
•	Node.js for managing frontend dependencies 
These tools improve development speed and ensure efficient application bundling.
 
6.1.7 Authentication and Security Tools
User authentication is handled using Firebase Authentication.
Key features:
•	Google Sign-In integration 
•	Secure token-based authentication 
•	Easy integration with frontend applications 
This ensures that only authorized users can access the system.
 
6.1.8 Summary
The development environment and tools used in the implementation provide a strong foundation for building a scalable and efficient brain tumor classification system. The combination of Python, PyTorch, FastAPI, React, and Firebase ensures that the system is both technically robust and user-friendly.
 
📸 FIGURES (CODE SCREENSHOTS TO ADD)
Add these in respective sections later:
 
Figure 6.1 – Model Architecture Code
👉 Place in 6.3 Model Architecture Implementation
📸 Screenshot of:
•	BrainTumorModel class 
•	EfficientNet-V2-S initialization 
•	Final linear layer 
 
Figure 6.2 – FastAPI Backend Code
👉 Place in 6.4 Backend Server Development
📸 Screenshot of:
•	/predict endpoint 
•	model loading 
•	request handling 
 
Figure 6.3 – Frontend API Integration
👉 Place in 6.5 Frontend UI
📸 Screenshot of:
•	API call using fetch 
•	sending MRI image 
•	receiving JSON 
 
Figure 6.4 – Firebase Configuration
👉 Place in 6.6 Authentication
📸 Screenshot of:
•	Firebase config 
•	Google provider setup 
 
Figure 6.5 – Training Code
👉 Place in 6.7 Training Protocol
📸 Screenshot of:
•	training loop 
•	loss function 
•	model saving
6.2 Data Handling and Preprocessing Implementation
The data handling and preprocessing stage forms the foundation of the proposed brain tumor MRI classification system. This stage is responsible for acquiring MRI images from the user, validating the input data, and transforming it into a standardized format suitable for deep learning inference.
A robust preprocessing pipeline is essential because deep learning models are highly sensitive to input variations. Any inconsistency in image size, format, or pixel distribution can negatively impact model performance. Therefore, this stage ensures that all input images are converted into a uniform representation before being passed to the AI model.
 
6.2.1 Data Input and Acquisition
The system receives MRI images through the frontend interface. The user uploads the image, which is then transmitted to the backend server via an API request.
Key characteristics of input handling:
•	Accepts standard image formats such as JPEG and PNG 
•	Supports real-time upload through the frontend interface 
•	Transfers image data as multipart form data to the backend 
The backend temporarily stores the uploaded image in memory for processing, ensuring minimal data persistence and enhanced security.
 
6.2.2 Input Validation
Before processing, the system verifies that the uploaded file is a valid MRI image.
Validation checks include:
•	File type verification (image formats only) 
•	File integrity and readability 
•	Non-empty file content 
If the uploaded file fails validation, the system returns an error response and prompts the user to upload a valid image. This step prevents invalid data from entering the inference pipeline.
 
6.2.3 Image Preprocessing Pipeline
After validation, the image undergoes a sequence of preprocessing operations to ensure compatibility with the EfficientNet-V2-S model.
Step 1: Image Resizing
All input images are resized to a fixed resolution of 224 × 224 pixels, which is the required input size for the model. This ensures consistency in spatial dimensions across all inputs.
 
Step 2: Channel Conversion
MRI images are typically grayscale, while pretrained deep learning models expect three-channel input. Therefore, the image is converted into RGB format.
This is achieved by replicating the grayscale channel across three channels, preserving the original information while making it compatible with the model.
 
Step 3: Pixel Normalization
Pixel values are normalized using ImageNet statistics:
•	Mean normalization 
•	Standard deviation scaling 
This step aligns the input distribution with the conditions under which the pretrained EfficientNet model was trained, improving prediction accuracy.
 
Step 4: Tensor Conversion
The processed image is converted into a tensor representation, which allows efficient computation within the PyTorch framework.
 
6.2.4 Batch Processing (Training Phase)
During the training phase, images are processed in batches to improve computational efficiency.
Advantages of batch processing:
•	Faster computation through parallel processing 
•	Better utilization of hardware resources 
•	Reduced training time 
The batch size is selected based on available memory to balance speed and performance.
 
6.2.5 Consistency Across Training and Inference
A key implementation requirement is maintaining consistency between training and inference pipelines.
The same preprocessing steps are applied to:
•	Training dataset 
•	Validation dataset 
•	Test dataset 
•	Real-time user input images 
This ensures that the model receives inputs with the same distribution during both training and deployment, reducing prediction errors.
 
6.2.6 Handling Variability in MRI Data
MRI images may vary significantly in:
•	Resolution 
•	Intensity distribution 
•	Noise levels 
The preprocessing pipeline mitigates these variations by:
•	Standardizing image size 
•	Normalizing pixel values 
•	Ensuring consistent input format 
These steps improve the robustness of the model and enable it to generalize better across different datasets.
 
6.2.7 Data Security Considerations
Since MRI data may be sensitive, the system is designed to minimize data storage risks.
•	Images are processed in memory 
•	No permanent storage of uploaded scans 
•	Only prediction results are returned 
This approach enhances privacy and aligns with best practices in medical data handling.
 
6.2.8 Summary
The data handling and preprocessing implementation ensures that all MRI images are transformed into a consistent and standardized format suitable for deep learning inference. By performing validation, resizing, normalization, and tensor conversion, the system guarantees reliable input conditions for the EfficientNet model.
This stage plays a crucial role in maintaining model accuracy, robustness, and consistency across both training and real-time prediction scenarios.
 
📸 FIGURE (Optional but Recommended)
Figure 6.6 – Preprocessing Pipeline Code
👉 Place after preprocessing section (6.2.3)
📸 Screenshot of:
•	Image transformation pipeline 
•	Resize 
•	Normalize 
•	Tensor conversion 
Caption:
Figure 6.6: Image Preprocessing Pipeline Implementation
6.3 Model Architecture Implementation
The model architecture forms the core of the proposed brain tumor MRI classification system. In this implementation, a deep learning approach is adopted using the EfficientNet-V2-S architecture, which provides an optimal balance between accuracy and computational efficiency.
Unlike traditional multi-stage pipelines, the proposed model performs end-to-end learning, where feature extraction and classification are integrated into a single neural network. This enables the model to learn complex patterns directly from MRI images and produce accurate predictions.
 
6.3.1 Selection of EfficientNet-V2-S
EfficientNet-V2-S is selected as the backbone model due to its advanced architecture and proven performance in image classification tasks.
Key reasons for selection:
•	High accuracy with fewer parameters 
•	Efficient computation using optimized convolutional blocks 
•	Faster training and inference compared to earlier architectures 
•	Availability of pretrained weights for transfer learning 
These characteristics make EfficientNet-V2-S suitable for medical image classification, where both performance and efficiency are critical.
 
6.3.2 Model Initialization
The model is initialized using pretrained weights from the ImageNet dataset. This enables the network to leverage previously learned visual features, reducing training time and improving generalization.
Key steps include:
•	Loading EfficientNet-V2-S architecture from the TIMM library 
•	Initializing the model with pretrained weights 
•	Setting the model to training or evaluation mode as required 
 
6.3.3 Modification of Classification Head
Since the original model is designed for ImageNet classification, its final classification layer is replaced with a custom layer suited to the brain tumor dataset.
Modification details:
•	Removal of the original classification head 
•	Addition of a fully connected (linear) layer 
•	Output dimension adjusted to 4 classes 
Classes:
•	Glioma 
•	Meningioma 
•	Pituitary Tumor 
•	No Tumor 
This customization enables the model to perform classification specific to the medical dataset.
 
6.3.4 Input and Output Representation
The model operates on standardized input and produces structured output:
•	Input: Image tensor of size 224 × 224 × 3 
•	Output: Raw logits corresponding to four classes 
The logits are converted into probability values using the softmax function. The class with the highest probability is selected as the predicted tumor type.
 
6.3.5 Transfer Learning Strategy
The model is trained using a transfer learning approach, which consists of two phases:
Phase 1: Feature Learning
•	Backbone layers are frozen 
•	Only the classification head is trained 
•	Allows the model to adapt to the new dataset quickly 
Phase 2: Fine-Tuning
•	Selected layers of the backbone are unfrozen 
•	Model is trained with a lower learning rate 
•	Enables deeper feature refinement 
This two-phase strategy improves model performance while preventing overfitting.
 
6.3.6 Forward Pass and Prediction
During inference, the model processes the input image through the following steps:
•	Image passes through convolutional layers 
•	Feature maps are generated 
•	Global feature representation is obtained 
•	Fully connected layer produces logits 
•	Softmax converts logits into probabilities 
The final output includes:
•	Predicted tumor class 
•	Confidence score 
•	Probability distribution across all classes 
 
6.3.7 Model Efficiency
EfficientNet-V2-S is designed for high performance with optimized resource usage.
Advantages:
•	Reduced number of parameters 
•	Faster inference time 
•	Suitable for CPU and GPU execution 
•	Scalable for deployment 
This ensures that the system can provide real-time predictions without requiring high-end hardware.
 
6.3.8 Summary
The model architecture implementation leverages EfficientNet-V2-S to provide a powerful and efficient solution for brain tumor classification. By combining transfer learning with customized classification layers, the model achieves accurate predictions while maintaining computational efficiency.
This architecture serves as the central component of the system, enabling reliable and real-time MRI analysis.
 
📸 FIGURE (IMPORTANT)
Figure 6.1 – Model Architecture Code
👉 Place right after 6.3 section heading or before 6.3.1
📸 Screenshot should include:
•	BrainTumorModel class 
•	EfficientNet-V2-S initialization using TIMM 
•	Custom classifier (Linear layer → 4 classes) 
•	Freeze/unfreeze logic 
Caption:
Figure 6.1: Implementation of EfficientNet-V2-S Model Architecture for Brain Tumor Classification
6.3 Model Architecture Implementation
The model architecture forms the core of the proposed brain tumor MRI classification system. In this implementation, a deep learning approach is adopted using the EfficientNet-V2-S architecture, which provides an optimal balance between accuracy and computational efficiency.
Unlike traditional multi-stage pipelines, the proposed model performs end-to-end learning, where feature extraction and classification are integrated into a single neural network. This enables the model to learn complex patterns directly from MRI images and produce accurate predictions.
 
6.3.1 Selection of EfficientNet-V2-S
EfficientNet-V2-S is selected as the backbone model due to its advanced architecture and proven performance in image classification tasks.
Key reasons for selection:
•	High accuracy with fewer parameters 
•	Efficient computation using optimized convolutional blocks 
•	Faster training and inference compared to earlier architectures 
•	Availability of pretrained weights for transfer learning 
These characteristics make EfficientNet-V2-S suitable for medical image classification, where both performance and efficiency are critical.
 
6.3.2 Model Initialization
The model is initialized using pretrained weights from the ImageNet dataset. This enables the network to leverage previously learned visual features, reducing training time and improving generalization.
Key steps include:
•	Loading EfficientNet-V2-S architecture from the TIMM library 
•	Initializing the model with pretrained weights 
•	Setting the model to training or evaluation mode as required 
 
6.3.3 Modification of Classification Head
Since the original model is designed for ImageNet classification, its final classification layer is replaced with a custom layer suited to the brain tumor dataset.
Modification details:
•	Removal of the original classification head 
•	Addition of a fully connected (linear) layer 
•	Output dimension adjusted to 4 classes 
Classes:
•	Glioma 
•	Meningioma 
•	Pituitary Tumor 
•	No Tumor 
This customization enables the model to perform classification specific to the medical dataset.
 
6.3.4 Input and Output Representation
The model operates on standardized input and produces structured output:
•	Input: Image tensor of size 224 × 224 × 3 
•	Output: Raw logits corresponding to four classes 
The logits are converted into probability values using the softmax function. The class with the highest probability is selected as the predicted tumor type.
 
6.3.5 Transfer Learning Strategy
The model is trained using a transfer learning approach, which consists of two phases:
Phase 1: Feature Learning
•	Backbone layers are frozen 
•	Only the classification head is trained 
•	Allows the model to adapt to the new dataset quickly 
Phase 2: Fine-Tuning
•	Selected layers of the backbone are unfrozen 
•	Model is trained with a lower learning rate 
•	Enables deeper feature refinement 
This two-phase strategy improves model performance while preventing overfitting.
 
6.3.6 Forward Pass and Prediction
During inference, the model processes the input image through the following steps:
•	Image passes through convolutional layers 
•	Feature maps are generated 
•	Global feature representation is obtained 
•	Fully connected layer produces logits 
•	Softmax converts logits into probabilities 
The final output includes:
•	Predicted tumor class 
•	Confidence score 
•	Probability distribution across all classes 
 
6.3.7 Model Efficiency
EfficientNet-V2-S is designed for high performance with optimized resource usage.
Advantages:
•	Reduced number of parameters 
•	Faster inference time 
•	Suitable for CPU and GPU execution 
•	Scalable for deployment 
This ensures that the system can provide real-time predictions without requiring high-end hardware.
 
6.3.8 Summary
The model architecture implementation leverages EfficientNet-V2-S to provide a powerful and efficient solution for brain tumor classification. By combining transfer learning with customized classification layers, the model achieves accurate predictions while maintaining computational efficiency.
This architecture serves as the central component of the system, enabling reliable and real-time MRI analysis.
 
📸 FIGURE (IMPORTANT)
Figure 6.1 – Model Architecture Code
👉 Place right after 6.3 section heading or before 6.3.1
📸 Screenshot should include:
•	BrainTumorModel class 
•	EfficientNet-V2-S initialization using TIMM 
•	Custom classifier (Linear layer → 4 classes) 
•	Freeze/unfreeze logic 
Caption:
Figure 6.1: Implementation of EfficientNet-V2-S Model Architecture for Brain Tumor Classification
 
🚀 Next
Say:
👉 “next”
We’ll move to 6.4 Backend (FastAPI) – very important + fig 6.2 💯
next
6.4 Backend Server Development (FastAPI)
The backend server is a critical component of the proposed brain tumor MRI classification system. It acts as the bridge between the frontend user interface and the AI inference engine. The backend is responsible for receiving MRI images, performing preprocessing, invoking the trained deep learning model, and returning structured prediction results.
The backend is implemented using FastAPI, a modern Python-based web framework known for its high performance, asynchronous capabilities, and seamless integration with machine learning models.
 
6.4.1 Backend Architecture Overview
The backend follows a modular architecture, where different functionalities are handled by separate components. This ensures scalability, maintainability, and efficient request handling.
The backend workflow can be summarized as:
1.	Receive MRI image from frontend 
2.	Validate input data 
3.	Preprocess the image 
4.	Pass image to AI model 
5.	Generate prediction 
6.	Format response 
7.	Send result to frontend 
This structured flow ensures smooth communication between system components.
 
6.4.2 API Endpoint Design
The backend exposes a RESTful API endpoint to handle prediction requests.
Prediction Endpoint: /predict
•	Method: POST 
•	Input: MRI image file (multipart form data) 
•	Output: JSON response containing prediction results 
Request Handling Process
•	The uploaded image is received as a file object 
•	The image is read into memory 
•	The file is validated to ensure it is a proper image 
Response Structure
The API returns a structured JSON response containing:
•	Predicted tumor class 
•	Confidence score 
•	Probability distribution across classes 
This structured format allows easy integration with the frontend interface.
 
6.4.3 Image Preprocessing in Backend
Before passing the image to the AI model, the backend performs preprocessing operations to ensure compatibility.
The preprocessing steps include:
•	Resizing the image to 224 × 224 pixels 
•	Converting the image to RGB format 
•	Normalizing pixel values using ImageNet statistics 
•	Converting the image into tensor format 
These steps ensure that the input data matches the format used during model training, thereby improving prediction accuracy.
 
6.4.4 Model Loading Strategy
To minimize latency, the trained model is loaded once during server startup.
Key aspects:
•	Model weights are loaded globally 
•	Model is set to evaluation mode 
•	No reloading during each request 
This approach reduces response time and ensures efficient inference.
 
6.4.5 Asynchronous Processing
FastAPI supports asynchronous request handling, allowing the backend to process multiple requests simultaneously.
Advantages:
•	Improved performance under multiple users 
•	Reduced waiting time 
•	Better scalability 
This is particularly useful in real-world scenarios where multiple MRI scans may be processed concurrently.
 
6.4.6 Error Handling and Validation
The backend includes robust error handling mechanisms to ensure reliability.
Common validations include:
•	Invalid file format 
•	Corrupted image 
•	Empty request 
If an error occurs, the backend returns a meaningful error message, allowing the frontend to notify the user appropriately.
 
6.4.7 Security Considerations
Security is an important aspect of backend design, especially for medical applications.
Key measures include:
•	Integration with Firebase authentication 
•	Validation of authenticated requests 
•	Processing images in memory to avoid data leakage 
These steps ensure that the system maintains data privacy and secure access.
 
6.4.8 Summary
The backend server implementation using FastAPI provides a robust and efficient mechanism for handling MRI image classification requests. By combining preprocessing, model inference, and structured response generation, the backend ensures seamless communication between the frontend and the AI model.
The use of asynchronous processing and optimized model loading further enhances system performance, making it suitable for real-time applications.
 
📸 FIGURE (IMPORTANT)
Figure 6.2 – FastAPI Backend Code
👉 Place after 6.4 section heading OR after 6.4.2
📸 Screenshot should include:
•	FastAPI app initialization 
•	/predict endpoint 
•	Image reading logic 
•	Model inference call 
•	JSON response 
Caption:
Figure 6.2: FastAPI Backend Implementation for MRI Image Prediction Endpoint
6.5 Frontend UI Implementation (React)
The frontend component provides the user interface through which medical professionals interact with the system. It is developed using React, enabling a responsive, dynamic, and user-friendly experience. The frontend is responsible for managing user input, communicating with the backend API, and displaying prediction results in a clear and interpretable format.
The interface is designed to guide the user through a structured workflow consisting of image upload, processing, and result visualization. A state-driven architecture is implemented to manage transitions between different application states such as idle, loading, and result display.
Key functionalities of the frontend include:
•	User authentication and session handling 
•	MRI image upload interface 
•	Real-time processing feedback through loading indicators 
•	Display of classification results and confidence scores 
•	Option to download diagnostic reports 
The frontend communicates with the backend using HTTP requests. The MRI image is sent as a file, and the backend returns a structured JSON response containing prediction results. This response is parsed and rendered dynamically in the user interface.
The design emphasizes simplicity and clarity, ensuring that users without technical expertise in artificial intelligence can easily interpret the results.
 
📸 Figure 6.3 – Frontend API Integration
👉 Place after API communication explanation in this section
📸 Screenshot should include:
•	API call using fetch or similar 
•	Sending MRI image to /predict endpoint 
•	Handling JSON response 
Caption:
Figure 6.3: Frontend API Integration for MRI Image Prediction
 
6.6 Authentication and Security Implementation
The system incorporates secure authentication mechanisms to ensure that only authorized users can access its functionality. Authentication is implemented using Firebase Authentication, which provides a reliable and scalable solution for user identity management.
The system supports Google Sign-In, allowing users to authenticate using their existing accounts. Upon successful authentication, a secure token is generated and used to validate subsequent requests.
Key features of the authentication system include:
•	Secure login using Google Sign-In 
•	Token-based authentication 
•	Restricted access to prediction functionality 
•	Protection of sensitive medical data 
From a security perspective, the system ensures that MRI images are processed in memory and are not permanently stored. This reduces the risk of data leakage and aligns with best practices for handling medical data.
 
📸 Figure 6.4 – Firebase Authentication Configuration
👉 Place after authentication explanation
📸 Screenshot should include:
•	Firebase configuration object 
•	Google provider initialization 
Caption:
Figure 6.4: Firebase Authentication Configuration for Secure User Access
 
6.7 Training Protocol Implementation
The training process is implemented using a structured pipeline that manages data loading, model training, validation, and checkpointing. The objective is to optimize the performance of the EfficientNet-V2-S model for accurate tumor classification.
The training follows a two-phase fine-tuning strategy:
•	Phase 1: The backbone network is frozen, and only the classification head is trained. This allows the model to quickly adapt to the new dataset. 
•	Phase 2: Selected layers of the backbone are unfrozen and fine-tuned using a lower learning rate, enabling deeper feature refinement. 
The training loop includes:
•	Forward pass through the model 
•	Loss computation using appropriate loss functions 
•	Backpropagation and optimization 
•	Validation after each epoch 
•	Saving the best-performing model 
The system uses performance metrics such as validation accuracy to determine the optimal model checkpoint. This ensures that the final model used for inference provides the best possible performance.
 
📸 Figure 6.5 – Training Implementation Code
👉 Place after training explanation
📸 Screenshot should include:
•	Training loop 
•	Loss function 
•	Optimizer 
•	Model saving logic 
Caption:
Figure 6.5: Training Protocol Implementation for EfficientNet-V2-S Model
 
6.8 Conclusion
The implementation phase successfully integrates deep learning techniques with a modern web-based architecture to create a complete brain tumor MRI classification system. By combining EfficientNet-V2-S for model inference, FastAPI for backend processing, React for frontend interaction, and Firebase for authentication, the system achieves both technical robustness and practical usability.
The modular design ensures that each component operates independently while contributing to the overall functionality. The system demonstrates efficient inference performance with low latency, enabling real-time classification of MRI images.
Overall, the implementation bridges the gap between advanced AI models and real-world clinical applications, providing a scalable and user-friendly solution for brain tumor diagnosis support.

