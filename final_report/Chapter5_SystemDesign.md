# Detailed System Design: HYBRID DEEP LEARNING MODEL FOR BRAIN TUMOR CLASSIFICATION

This document provides a comprehensive breakdown of the system's architecture, data flows, and functional use cases.

## 1. Use Case Diagram
The Use Case diagram illustrates the functional requirements of the system from the perspective of the primary actor: the Medical Professional (Radiologist/Doctor).

```mermaid
useCaseDiagram
    actor "Medical Professional" as User
    
    package "BrainScan AI System" {
        usecase "Login / Sign Up (Google Auth)" as UC1
        usecase "Upload MRI Scan (JPEG/PNG/DICOM)" as UC2
        usecase "View Real-time Analysis" as UC3
        usecase "Interpret Classification Results" as UC4
        usecase "Download Diagnostic Report" as UC5
        usecase "View Personal Scan History" as UC6
    }
    
    package "External Systems" {
        actor "Firebase Auth" as Firebase
        actor "EfficientNet Inference Engine" as AI
    }
    
    User --> UC1
    User --> UC2
    User --> UC3
    User --> UC4
    User --> UC5
    User --> UC6
    
    UC1 ..> Firebase : <<verify>>
    UC2 ..> AI : <<process>>
```

---

## 2. Data Flow Diagrams (DFD)

### 2.1 DFD Level 0: Context Diagram
The Level 0 DFD defines the boundary between the system and its external environment.

```mermaid
graph LR
    User((Medical Professional)) -- "MRI Scan & Credentials" --> System[BrainScan AI Classification System]
    System -- "Classification results & Analysis Reports" --> User
```

### 2.2 DFD Level 1: Process Overview
Level 1 breaks down the main system into its major functional processes.

```mermaid
graph TD
    User((User)) -- "Google Login" --> P1[1.0 Authenticate User]
    P1 -- "Auth Token" --> User
    
    User -- "MRI Image File" --> P2[2.0 Image Management]
    P2 -- "Image Stream" --> P3[3.0 Deep Learning Inference]
    
    subgraph "Backend Server"
        P3 -- "Raw Probabilities" --> P4[4.0 Result Processing]
    end
    
    P4 -- "Structured JSON" --> User
    P4 -- "Log Meta" --> D1[(Local History Cache)]
```

### 2.3 DFD Level 2: Detailed Inference Pipeline
Level 2 focuses on the internal logic of the Inference Engine (Process 3.0).

```mermaid
graph TD
    In[3.0 Image Stream] --> P31[3.1 Data Preprocessing]
    P31 -- "224x224 Normalized Tensor" --> P32[3.2 EfficientNet-V2 Forward Pass]
    P32 -- "Logits" --> P33[3.3 Softmax Activation]
    P33 -- "Probability Vector" --> P34[3.4 Class Mapping & Confidence Scoring]
    P34 --> Out[3.5 Structured Result]
```

---

## 3. System Flow Diagram
This diagram shows the step-by-step logic flow of the entire application.

```mermaid
flowchart TD
    Start([Start]) --> Login{Authenticated?}
    Login -- No --> GAuth[Google Sign-In via Firebase]
    GAuth --> Dashboard
    Login -- Yes --> Dashboard[User Dashboard]
    
    Dashboard --> Upload[Select MRI Scan]
    Upload --> Validate{Valid Image?}
    Validate -- No --> Error[Show Error Toast]
    Error --> Upload
    
    Validate -- Yes --> API[POST to /predict]
    API --> Pre[Resize & Normalize]
    Pre --> Infer[Run EfficientNet-V2-S]
    Infer --> Response[Format Results JSON]
    
    Response --> View[Display Grade & Probabilities]
    View --> Download[Download Report PDF]
    Download --> End([End])
```

---

## 4. Component Descriptions

### 4.1 Frontend Component (React)
- **State Engine**: Manages the transitions between `UPLOAD`, `LOADING`, and `RESULT` phases.
- **API Client**: A centralized service using `fetch` to communicate with the FastAPI backend.
- **Auth Guard**: Protects the dashboard routes, ensuring only authenticated users can access the system.

### 4.2 Backend Component (FastAPI)
- **Uvicorn Worker**: Handles high-concurrency requests.
- **PyTorch Integration**: Loads the model weights on startup to ensure zero "cold-start" latency for diagnosis.
- **Schema Validation**: Uses Pydantic to ensure incoming requests contain valid image files.

### 4.3 AI Engine (EfficientNet-V2-S)
- **Backbone**: EfficientNet-V2-S pre-trained on ImageNet.
- **Head**: Dropout (0.3) -> Linear (4 classes).
- **Optimization**: MPS/CUDA acceleration where available.

### 4.4 Security & Storage
- **JWT**: Firebase handles token generation and validation.
- **In-Memory Processing**: Images are processed in RAM to prevent PII (Personally Identifiable Information) leaks on disk.
