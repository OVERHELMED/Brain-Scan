import torch
from torchvision import datasets, transforms
from torch.utils.data import DataLoader
import os

def get_dataloaders(data_dir, batch_size=32, img_size=224):
    """
    Creates dataloaders for training, validation, and external testing.
    """
    # ImageNet normalization stats
    norm_mean = [0.485, 0.456, 0.406]
    norm_std = [0.229, 0.224, 0.225]

    # Training transformations: Resize + Augmentation + Normalization
    train_transform = transforms.Compose([
        transforms.Resize((img_size, img_size)),
        transforms.RandomHorizontalFlip(),
        transforms.RandomRotation(15),
        transforms.ColorJitter(brightness=0.2, contrast=0.2),
        transforms.ToTensor(),
        transforms.Normalize(norm_mean, norm_std)
    ])

    # Validation/Test transformations: Resize + Normalization
    val_transform = transforms.Compose([
        transforms.Resize((img_size, img_size)),
        transforms.ToTensor(),
        transforms.Normalize(norm_mean, norm_std)
    ])

    # Datasets
    train_dir = os.path.join(data_dir, 'training')
    val_dir = os.path.join(data_dir, 'testing')
    ext_dir = os.path.join(data_dir, 'external')

    train_dataset = datasets.ImageFolder(train_dir, transform=train_transform)
    val_dataset = datasets.ImageFolder(val_dir, transform=val_transform)
    ext_dataset = datasets.ImageFolder(ext_dir, transform=val_transform)

    # Dataloaders
    train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True, num_workers=2)
    val_loader = DataLoader(val_dataset, batch_size=batch_size, shuffle=False, num_workers=2)
    ext_loader = DataLoader(ext_dataset, batch_size=batch_size, shuffle=False, num_workers=2)

    print(f"Loaded {len(train_dataset)} training images.")
    print(f"Loaded {len(val_dataset)} validation images.")
    print(f"Loaded {len(ext_dataset)} external testing images.")
    print(f"Classes found: {train_dataset.classes}")

    return train_loader, val_loader, ext_loader, train_dataset.classes

if __name__ == "__main__":
    # Test the dataloader
    data_path = "/Users/adarshkumar/Final-project/dataset"
    train_l, val_l, ext_l, classes = get_dataloaders(data_path)
    
    # Check a single batch
    images, labels = next(iter(train_l))
    print(f"Batch shape: {images.shape}")
    print(f"Labels: {labels}")
