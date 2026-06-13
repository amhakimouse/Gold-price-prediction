from fastapi import APIRouter, HTTPException
from app.schemas import GoldPriceInput, GoldPriceOutput
from app.model_loader import ModelLoader
import pandas as pd
import numpy as np

router = APIRouter()

@router.post("/predict", response_model=GoldPriceOutput)
async def predict_gold_price(payload: GoldPriceInput):
    try:
        # Prepare input data for the model
        # The model expects [SPX, USO, SLV, EUR/USD]
        input_data = np.array([[payload.SPX, payload.USO, payload.SLV, payload.EUR_USD]])
        
        # Perform prediction
        prediction = ModelLoader.predict(input_data)
        
        return GoldPriceOutput(prediction=float(prediction[0]))
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@router.get("/model-info")
async def get_model_info():
    return {
        "model_type": "RandomForestRegressor",
        "features": ["SPX", "USO", "SLV", "EUR/USD"],
        "target": "GLD"
    }
