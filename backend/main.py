import torch
import torch.nn.functional as F
from torchvision import transforms
from PIL import Image
import io
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from training.model import BrainTumorModel
import os
from login.routes import router as auth_router
from login.auth import get_current_user, db
from firebase_admin import storage, firestore
import uuid
import datetime

app = FastAPI(title="BrainScan AI API")

# Include Authentication Routes
app.include_router(auth_router)

# Add CORS middleware to allow the frontend to communicate with the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, specify the exact frontend origin
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configuration
MODEL_PATH = "checkpoints/phase2_best.pth"
CLASS_NAMES = ['glioma', 'meningioma', 'notumor', 'pituitary']
DEVICE = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")

# Load model globally
model = BrainTumorModel(num_classes=len(CLASS_NAMES))
if os.path.exists(MODEL_PATH):
    try:
        model.load_state_dict(torch.load(MODEL_PATH, map_location=DEVICE))
        model.to(DEVICE)
        model.eval()
        print(f"Model loaded successfully from {MODEL_PATH}")
    except Exception as e:
        print(f"Error loading model: {e}")
else:
    print(f"Warning: Model checkpoint not found at {MODEL_PATH}")

# Preprocessing pipeline
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
])

@app.post("/predict")
async def predict(
    file: UploadFile = File(...), 
    current_user: dict = Depends(get_current_user)
):
    """
    Receives an image, performs inference, and saves the result to the user's history.
    """
    if not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    try:
        # 1. Read and open image
        content = await file.read()
        img = Image.open(io.BytesIO(content)).convert('RGB')
        
        # 2. Preprocess and Inference
        img_tensor = transform(img).unsqueeze(0).to(DEVICE)
        with torch.no_grad():
            outputs = model(img_tensor)
            probabilities = F.softmax(outputs, dim=1)[0]
            confidence, predicted_idx = torch.max(probabilities, 0)
        
        prediction = CLASS_NAMES[predicted_idx.item()]
        conf_score = round(confidence.item() * 100, 2)
        scan_id = str(uuid.uuid4())
        
        # 3. Save results to Firestore (No image storage for now)
        history_data = {
            "scan_id": scan_id,
            "prediction": prediction,
            "confidence": conf_score,
            "timestamp": datetime.datetime.now(),
            "probabilities": {
                CLASS_NAMES[i]: round(probabilities[i].item() * 100, 2)
                for i in range(len(CLASS_NAMES))
            }
        }
        
        user_email = current_user.get("email")
        db.collection("users").document(user_email).collection("history").document(scan_id).set(history_data)
        
        # Prepare response
        results = {
            "prediction": prediction,
            "confidence": conf_score,
            "probabilities": history_data["probabilities"],
            "scan_id": scan_id,
            "status": "success"
        }
        return results
        
    except Exception as e:
        print(f"Prediction Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/history")
async def get_history(current_user: dict = Depends(get_current_user)):
    """
    Retrieves the classification history for the current user.
    """
    try:
        user_email = current_user.get("email")
        history_ref = db.collection("users").document(user_email).collection("history")
        
        # Order by timestamp descending
        docs = history_ref.order_by("timestamp", direction=firestore.Query.DESCENDING).stream()
        
        history = []
        for doc in docs:
            data = doc.to_dict()
            # Convert timestamp to string for JSON serialization
            if "timestamp" in data:
                data["timestamp"] = data["timestamp"].isoformat()
            history.append(data)
            
        return {"history": history, "status": "success"}
    except Exception as e:
        print(f"History Fetch Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
async def health():
    """
    Health check endpoint to verify API and model status.
    """
    return {
        "status": "healthy", 
        "model_loaded": os.path.exists(MODEL_PATH),
        "device": str(DEVICE)
    }

if __name__ == "__main__":
    import uvicorn
    # Run the server on port 8000
    uvicorn.run(app, host="0.0.0.0", port=8000)
