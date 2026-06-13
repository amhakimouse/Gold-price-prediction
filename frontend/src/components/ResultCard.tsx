import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { GoldPriceOutput } from '../services/api';
import { TrendingUp, AlertCircle } from 'lucide-react';

interface ResultCardProps {
  result: GoldPriceOutput | null;
  error: string | null;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, error }) => {
  return (
    <div className="mt-8">
      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-3 text-red-400"
          >
            <AlertCircle size={20} />
            <span>{error}</span>
          </motion.div>
        )}

        {result && !error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-8 text-center space-y-4 border-yellow-500/30 bg-gradient-to-b from-yellow-500/5 to-transparent"
          >
            <div className="flex justify-center">
              <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                <TrendingUp size={32} />
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="text-neutral-400 font-medium">Predicted Gold Price (GLD)</h3>
              <div className="text-5xl font-bold text-white tracking-tight">
                ${result.prediction.toFixed(2)}
                <span className="text-xl text-neutral-500 ml-2">{result.unit}</span>
              </div>
            </div>
            <p className="text-sm text-neutral-500 italic">
              * This is an AI-generated prediction based on market indicators.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ResultCard;
