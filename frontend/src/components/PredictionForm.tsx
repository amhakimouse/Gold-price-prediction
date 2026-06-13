import React, { useState } from 'react';
import type { PredictionInput } from '../services/api';
import { TrendingUp, Droplets, Coins, Globe, Loader2 } from 'lucide-react';

interface PredictionFormProps {
  onPredict: (data: PredictionInput) => Promise<void>;
  isLoading: boolean;
}

const PredictionForm: React.FC<PredictionFormProps> = ({ onPredict, isLoading }) => {
  const [formData, setFormData] = useState<PredictionInput>({
    SPX: 1447.16,
    USO: 78.47,
    SLV: 15.18,
    'EUR/USD': 1.47,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
            <TrendingUp size={16} className="text-yellow-500" /> S&P 500 Index (SPX)
          </label>
          <input
            type="number"
            step="any"
            name="SPX"
            value={formData.SPX}
            onChange={handleChange}
            className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
            <Droplets size={16} className="text-blue-500" /> Oil Price (USO)
          </label>
          <input
            type="number"
            step="any"
            name="USO"
            value={formData.USO}
            onChange={handleChange}
            className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
            <Coins size={16} className="text-gray-400" /> Silver Price (SLV)
          </label>
          <input
            type="number"
            step="any"
            name="SLV"
            value={formData.SLV}
            onChange={handleChange}
            className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-400 flex items-center gap-2">
            <Globe size={16} className="text-green-500" /> EUR/USD Exchange Rate
          </label>
          <input
            type="number"
            step="any"
            name="EUR/USD"
            value={formData['EUR/USD']}
            onChange={handleChange}
            className="w-full bg-neutral-800/50 border border-neutral-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-500 hover:to-yellow-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-yellow-900/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="animate-spin" size={20} /> Predicting...
          </>
        ) : (
          'Predict Gold Price'
        )}
      </button>
    </form>
  );
};

export default PredictionForm;
