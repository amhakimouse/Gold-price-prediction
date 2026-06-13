import { useState } from 'react';
import { Code } from 'lucide-react';
import PredictionForm from './components/PredictionForm';
import ResultCard from './components/ResultCard';
import { predictGoldPrice } from './services/api';
import type { PredictionInput, PredictionResponse } from './services/api';

function App() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePredict = async (data: PredictionInput) => {
    setIsLoading(true);
    setError(null);
    try {
      const prediction = await predictGoldPrice(data);
      setResult(prediction);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 flex flex-col min-h-screen">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-200">
          Gold Price Prediction
        </h1>
        <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
          Predict Gold ETF prices using machine learning and market indicators like SPX, Oil, and Silver.
        </p>
      </header>

      <main className="flex-grow">
        <div className="glass p-8 md:p-10 shadow-2xl">
          <PredictionForm onPredict={handlePredict} isLoading={isLoading} />
          <ResultCard result={result} error={error} />
        </div>

        <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 border-blue-500/20">
            <h4 className="font-bold text-white mb-2">How it works</h4>
            <p className="text-sm text-neutral-400">
              Uses a RandomForestRegressor model trained on historical market data (2008-2018) to find correlations.
            </p>
          </div>
          <div className="glass p-6 border-purple-500/20">
            <h4 className="font-bold text-white mb-2">Indicators</h4>
            <p className="text-sm text-neutral-400">
              Analyzes S&P 500, Crude Oil prices, Silver prices, and currency exchange rates.
            </p>
          </div>
          <div className="glass p-6 border-green-500/20">
            <h4 className="font-bold text-white mb-2">Performance</h4>
            <p className="text-sm text-neutral-400">
              The model achieved an R-squared score of 0.98 on historical test data, indicating high accuracy.
            </p>
          </div>
        </section>
      </main>

      <footer className="mt-20 py-8 border-t border-neutral-800 flex flex-col items-center gap-4">
        <div className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
          <Code size={20} />
          <span>Created by <a href="https://github.com/amhakimouse" className="font-bold text-yellow-500 hover:underline">Hakim</a></span>
        </div>
        <p className="text-xs text-neutral-600">© 2026 Gold Price Prediction Project</p>
      </footer>
    </div>
  );
}

export default App;
