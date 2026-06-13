import joblib
import os
import logging

logger = logging.getLogger(__name__)

class ModelLoader:
    _model = None

    @classmethod
    def load_model(cls):
        if cls._model is None:
            # Check for model in possible locations
            # /app/models inside Docker, or ../../models locally
            possible_paths = [
                os.path.join(os.path.dirname(__file__), '../../models/random_forest.joblib'),
                '/app/models/random_forest.joblib'
            ]
            
            model_path = None
            for path in possible_paths:
                if os.path.exists(path):
                    model_path = path
                    break
            
            if model_path is None:
                logger.error(f"Model file not found. Searched: {possible_paths}")
                raise FileNotFoundError(f"Model file not found. Searched: {possible_paths}")
            
            logger.info(f"Loading model from {model_path}")
            cls._model = joblib.load(model_path)
            logger.info("Model loaded successfully")
        return cls._model

    @classmethod
    def predict(cls, data: list):
        model = cls.load_model()
        return model.predict(data)
