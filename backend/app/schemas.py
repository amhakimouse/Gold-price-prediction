from pydantic import BaseModel, Field

class GoldPriceInput(BaseModel):
    SPX: float = Field(..., description="S&P 500 Index closing value", example=1447.16)
    USO: float = Field(..., description="United States Oil Fund price", example=78.47)
    SLV: float = Field(..., description="iShares Silver Trust price", example=15.18)
    EUR_USD: float = Field(..., alias="EUR/USD", description="Euro to USD exchange rate", example=1.47)

    class Config:
        populate_by_name = True

class GoldPriceOutput(BaseModel):
    prediction: float = Field(..., description="Predicted Gold ETF price (GLD)")
    unit: str = Field("USD", description="Currency unit")
