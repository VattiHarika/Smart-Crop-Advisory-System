from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Smart Crop ML Service is running"}

@app.post("/predict")
async def predict_disease(file: UploadFile = File(...)):
    # Mock ML prediction logic
    diseases = ["Healthy", "Leaf Rust", "Blight", "Powdery Mildew"]
    
    # Read file content just to ensure it works
    contents = await file.read()
    
    # Return mock prediction
    predicted_disease = random.choice(diseases)
    confidence = random.uniform(0.75, 0.99)
    
    return {
        "filename": file.filename,
        "prediction": predicted_disease,
        "confidence": f"{confidence:.2f}"
    }
