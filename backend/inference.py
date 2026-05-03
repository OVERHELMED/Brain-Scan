import torch
import torch.nn.functional as F
from torchvision import transforms
from PIL import Image
from training.model import BrainTumorModel
import os

def predict_image(image_path, model_path, classes):
    # 1. Setup Device
    device = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")
    
    # 2. Load Model
    model = BrainTumorModel(num_classes=len(classes))
    model.load_state_dict(torch.load(model_path, map_location=device))
    model.to(device)
    model.eval()
    
    # 3. Preprocessing (Must match training preprocessing)
    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225])
    ])
    
    # 4. Load and Process Image
    if not os.path.exists(image_path):
        print(f"Error: Image not found at {image_path}")
        return

    img = Image.open(image_path).convert('RGB')
    img_tensor = transform(img).unsqueeze(0).to(device) # Add batch dimension
    
    # 5. Inference
    with torch.no_grad():
        outputs = model(img_tensor)
        probabilities = F.softmax(outputs, dim=1)
        confidence, predicted_idx = torch.max(probabilities, 1)
        
    # 6. Result
    result_class = classes[predicted_idx.item()]
    result_conf = confidence.item() * 100
    
    print("-" * 30)
    print(f"Prediction for: {os.path.basename(image_path)}")
    print(f"Result: {result_class.upper()}")
    print(f"Confidence: {result_conf:.2f}%")
    print("-" * 30)

if __name__ == "__main__":
    # --- USER CONFIGURATION ---
    # ADD YOUR IMAGE PATH HERE:
    IMAGE_TO_CHECK = "/Users/adarshkumar/Final-project/images.jpeg" 
    
    # Path to your trained model
    MODEL_PATH = "checkpoints/phase2_best.pth"
    
    # Class names (Must match training order)
    CLASS_NAMES = ['glioma', 'meningioma', 'notumor', 'pituitary']
    # ---------------------------

    predict_image(IMAGE_TO_CHECK, MODEL_PATH, CLASS_NAMES)
