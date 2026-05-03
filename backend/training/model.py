import torch
import torch.nn as nn
import timm

class BrainTumorModel(nn.Module):
    def __init__(self, num_classes=4, model_name='efficientnetv2_rw_s', pretrained=True):
        super(BrainTumorModel, self).__init__()
        # Load pre-trained EfficientNet-V2-S
        self.backbone = timm.create_model(model_name, pretrained=pretrained)
        
        # Get the number of input features for the classifier
        # For EfficientNet-V2-S, it's usually 1280
        in_features = self.backbone.get_classifier().in_features
        
        # Replace the original classifier with our own
        self.backbone.reset_classifier(0) # Remove original head
        
        self.classifier = nn.Sequential(
            nn.Dropout(p=0.3),
            nn.Linear(in_features, num_classes)
        )

    def forward(self, x):
        features = self.backbone(x)
        logits = self.classifier(features)
        return logits

    def freeze_backbone(self):
        for param in self.backbone.parameters():
            param.requires_grad = False

    def unfreeze_backbone(self):
        for param in self.backbone.parameters():
            param.requires_grad = True

if __name__ == "__main__":
    # Test the model
    model = BrainTumorModel(num_classes=4)
    dummy_input = torch.randn(1, 3, 224, 224)
    output = model(dummy_input)
    print(f"Model output shape: {output.shape}") # Should be [1, 4]
    
    # Check freezing
    model.freeze_backbone()
    trainable_params = sum(p.numel() for p in model.parameters() if p.requires_grad)
    print(f"Trainable params after freezing: {trainable_params}")
