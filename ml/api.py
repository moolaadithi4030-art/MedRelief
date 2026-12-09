
from pathlib import Path

import joblib

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


# 1. Create FastAPI application
app = FastAPI(
    title="MedRelief ML API",
    description="Predicts the likelihood of equipment request fulfilment",
    version="1.0"
)


# 2. Allow React frontend to communicate with API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://medrelief-five.vercel.app"
    ],
    allow_origin_regex=r"https://medrelief-[a-zA-Z0-9-]+\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# 3. Load trained ML model
MODEL_PATH = Path(__file__).parent / "medrelief_final_model.pkl"

model = joblib.load(MODEL_PATH)


# 4. Define incoming request data
class PredictionInput(BaseModel):

    available_inventory: int = Field(ge=0)
    competing_requests: int = Field(ge=0)
    distance_km: float = Field(ge=0)
    historical_fulfillment_rate: float = Field(ge=0, le=1)

    category: str
    urgency: str


# 5. Create homepage endpoint
@app.get("/")
def home():

    return {
        "message": "MedRelief ML API is running!",
        "model": "Calibrated Logistic Regression"
    }


# 6. Create prediction endpoint
@app.post("/predict")
def predict(data: PredictionInput):

    # Convert incoming data into DataFrame
    import pandas as pd

    input_data = pd.DataFrame([{
        "available_inventory": data.available_inventory,
        "competing_requests": data.competing_requests,
        "distance_km": data.distance_km,
        "historical_fulfillment_rate": data.historical_fulfillment_rate,
        "category": data.category,
        "urgency": data.urgency
    }])

    # Generate fulfilment probability
    probability = model.predict_proba(input_data)[0][1]

    percentage = round(float(probability * 100), 2)

    # Assign prediction category
    if percentage >= 70:
        level = "High"

    elif percentage >= 40:
        level = "Medium"

    else:
        level = "Low"

    # Return prediction
    return {
        "fulfillment_probability": percentage,
        "prediction_level": level,
        "model": "Calibrated Logistic Regression",
        "message": "This is an estimated likelihood, not a guarantee."
    }
