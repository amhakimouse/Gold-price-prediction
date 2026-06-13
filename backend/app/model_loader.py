import joblib
import os
import logging

logger = logging.getLogger(__name__)

class ModelLoader:
    _model = None

    @classmethod
    def load_model(cls):
        if cls._model is None:
            model_path = os.path.join(os.path.dirname(__file__), '../../models/random_forest.joblib')
            if not os.path.exists(model_path):
                logger.error(f"Model file not found at {model_path}")
                raise FileNotFoundError(f"Model file not found at {model_path}")
            
            logger.info(f"Loading model from {model_path}")
            cls._model = joblib.load(model_path)
            logger.info("Model loaded successfully")
        return cls._model

    @classmethod
    def predict(cls, data: list):
        model = cls.load_model()
        return model.predict(data)
