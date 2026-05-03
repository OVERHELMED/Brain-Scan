import torch
import torch.nn as nn
import torch.optim as optim
from tqdm import tqdm
import os
import time

def train_one_epoch(model, dataloader, criterion, optimizer, device):
    model.train()
    running_loss = 0.0
    correct = 0
    total = 0
    
    pbar = tqdm(dataloader, desc='Training')
    for images, labels in pbar:
        images, labels = images.to(device), labels.to(device)
        
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        
        running_loss += loss.item() * images.size(0)
        _, predicted = outputs.max(1)
        total += labels.size(0)
        correct += predicted.eq(labels).sum().item()
        
        pbar.set_postfix({'loss': loss.item(), 'acc': 100.*correct/total})
        
    return running_loss / total, correct / total

def validate(model, dataloader, criterion, device):
    model.eval()
    running_loss = 0.0
    correct = 0
    total = 0
    
    with torch.no_grad():
        for images, labels in dataloader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            loss = criterion(outputs, labels)
            
            running_loss += loss.item() * images.size(0)
            _, predicted = outputs.max(1)
            total += labels.size(0)
            correct += predicted.eq(labels).sum().item()
            
    return running_loss / total, correct / total

def run_training(model, train_loader, val_loader, num_epochs, lr, device, save_path, phase_name):
    print(f"\n--- Starting {phase_name} ---")
    criterion = nn.CrossEntropyLoss(label_smoothing=0.1)
    optimizer = optim.AdamW(model.parameters(), lr=lr)
    
    best_acc = 0.0
    
    for epoch in range(num_epochs):
        print(f"Epoch {epoch+1}/{num_epochs}")
        train_loss, train_acc = train_one_epoch(model, train_loader, criterion, optimizer, device)
        val_loss, val_acc = validate(model, val_loader, criterion, device)
        
        print(f"Train Loss: {train_loss:.4f} | Train Acc: {train_acc:.4f}")
        print(f"Val Loss: {val_loss:.4f} | Val Acc: {val_acc:.4f}")
        
        if val_acc > best_acc:
            best_acc = val_acc
            torch.save(model.state_dict(), save_path)
            print(f"Checkpoint saved to {save_path}")
            
    return best_acc

if __name__ == "__main__":
    from dataloader import get_dataloaders
    from model import BrainTumorModel
    
    # Settings
    DATA_PATH = "/Users/adarshkumar/Final-project/dataset"
    SAVE_DIR = "/Users/adarshkumar/Final-project/checkpoints"
    os.makedirs(SAVE_DIR, exist_ok=True)
    
    DEVICE = torch.device("cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu")
    print(f"Using device: {DEVICE}")
    
    # Data
    train_l, val_l, ext_l, classes = get_dataloaders(DATA_PATH)
    
    # Model
    model = BrainTumorModel(num_classes=len(classes)).to(DEVICE)
    
    # PHASE 1: Feature Extraction
    model.freeze_backbone()
    phase1_save = os.path.join(SAVE_DIR, "phase1_best.pth")
    run_training(model, train_l, val_l, num_epochs=5, lr=1e-3, device=DEVICE, save_path=phase1_save, phase_name="Phase 1: Feature Extraction")
    
    # PHASE 2: Fine-Tuning
    model.unfreeze_backbone()
    # Load best from phase 1
    model.load_state_dict(torch.load(phase1_save))
    phase2_save = os.path.join(SAVE_DIR, "phase2_best.pth")
    run_training(model, train_l, val_l, num_epochs=20, lr=1e-5, device=DEVICE, save_path=phase2_save, phase_name="Phase 2: Fine-Tuning")
