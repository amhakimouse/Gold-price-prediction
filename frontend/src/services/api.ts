import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

export interface PredictionInput {
  SPX: number;
  USO: number;
  SLV: number;
  'EUR/USD': number;
}

export interface PredictionResponse {
  prediction: number;
  unit: string;
}

// Alias for consistency with component naming if needed
export type GoldPriceOutput = PredictionResponse;

export const predictGoldPrice = async (data: PredictionInput): Promise<PredictionResponse> => {
  const response = await axios.post<PredictionResponse>(`${API_BASE_URL}/predict`, data);
  return response.data;
};

export const getModelInfo = async () => {
  const response = await axios.get(`${API_BASE_URL}/model-info`);
  return response.data;
};
