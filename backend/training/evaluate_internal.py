import torch
import torch.nn as nn
from dataloader import get_dataloaders
from model import BrainTumorModel
from sklearn.metrics import classification_report, confusion_matrix
import seaborn as sns
import matplotlib.pyplot as plt
import os

def evaluate_model(model_path, data_loader, classes, device, split_name="Internal"):
    print(f"\n--- Evaluating on {split_name} Split ---")
    
    # Load model
    model = BrainTumorModel(num_classes=len(classes))
    model.load_state_dict(torch.load(model_path, map_location=device))
    model.to(device)
    model.eval()
    
    all_preds = []
    all_labels = []
    
    with torch.no_grad():
        for images, labels in data_loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            _, predicted = outputs.max(1)
            
            all_preds.extend(predicted.cpu().numpy())
            all_labels.extend(labels.cpu().numpy())
            
    # Metrics
    print(classification_report(all_labels, all_preds, target_names=classes))
    
    # Confusion Matrix
    cm = confusion_matrix(all_labels, all_preds)
    plt.figure(figsize=(10, 8))
    sns.heatmap(cm, annot=True, fmt='d', xticklabels=classes, yticklabels=classes, cmap='Greens')
    plt.xlabel('Predicted')
    plt.ylabel('True')
    plt.title(f'Confusion Matrix - {split_name} Validation')
    
    # Use backend/reports directory
    save_path = os.path.join("/Users/adarshkumar/Final-project/backend/reports", f"cm_{split_name.lower()}.png")
    plt.savefig(save_path)
    print(f"Confusion matrix saved to {save_path}")

if __name__ == "__main__":
    DATA_PATH = "/Users/adarshkumar/Final-project/backend/dataset"
    # Use CPU/MPS for evaluation to avoid CUDA dependency issues if not present
    DEVICE = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")
    print(f"Using device: {DEVICE}")
    
    _, val_loader, _, classes = get_dataloaders(DATA_PATH)
    
    # Check if phase 2 exists
    p2_path = "/Users/adarshkumar/Final-project/backend/checkpoints/phase2_best.pth"
    if os.path.exists(p2_path):
        evaluate_model(p2_path, val_loader, classes, DEVICE, split_name="Internal")
    else:
        print(f"Checkpoint not found at {p2_path}. Please train the model first.")
