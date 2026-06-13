# Gold Price Prediction Web App

A production-grade full-stack machine learning application that predicts Gold ETF (GLD) prices based on market indicators.

## 🚀 Overview

This project transforms an exploratory Jupyter Notebook into a polished, interactive web application. It uses a **RandomForestRegressor** model trained on historical financial data to provide real-time predictions for gold prices based on S&P 500, Oil prices, Silver prices, and currency exchange rates.

### Key Features
- **Accurate Predictions:** Trained model with ~98.9% R-squared score.
- **Modern UI:** Glassmorphism design with dark mode, animations, and responsive layout.
- **Production Ready:** FastAPI backend with Pydantic validation, structured logging, and comprehensive tests.
- **Dockerized:** Easy deployment using Docker and Docker Compose.

---

## 🏗️ Architecture

```mermaid
graph TD
    User[User / Browser] <--> Frontend[React Frontend - Vite/TS/Tailwind]
    Frontend <--> API[FastAPI Backend]
    API <--> Model[RandomForest Model - Joblib]
    API <--> Data[Historical CSV Data]
```

---

## 🛠️ Tech Stack

- **Backend:** Python, FastAPI, Scikit-Learn, Pandas, Joblib, Pytest.
- **Frontend:** React, TypeScript, Vite, TailwindCSS (v4), Framer Motion, Lucide React.
- **DevOps:** Docker, Docker Compose.

---

## 🏃 Getting Started

### Prerequisites
- Docker & Docker Compose
- *OR* Python 3.10+ and Node.js 18+

### Option 1: Using Docker (Recommended)
1. Clone the repository.
2. Run the application:
   ```bash
   docker-compose up --build
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option 2: Local Development
**Backend Setup:**
1. Navigate to `backend/`.
2. Install dependencies: `pip install -r requirements.txt`.
3. Train the model: `python scripts/train_model.py`.
4. Run server: `uvicorn app.main:app --reload`.

**Frontend Setup:**
1. Navigate to `frontend/`.
2. Install dependencies: `npm install`.
3. Start dev server: `npm run dev`.

---

## 🧪 Testing

### Backend Tests
Run the following from the root directory:
```bash
PYTHONPATH=backend pytest backend/tests/test_api.py
```

---

## 📂 Project Structure

```text
Gold-price-prediction/
├── backend/             # FastAPI application
│   ├── app/             # API logic, schemas, and model loader
│   ├── scripts/         # Training and preprocessing scripts
│   ├── tests/           # Backend unit and integration tests
│   └── Dockerfile
├── frontend/            # React + TypeScript application
│   ├── src/             # UI components and services
│   └── Dockerfile
├── models/              # Serialized ML model artifacts
├── data/                # Dataset (gld_price_data.csv)
├── docker-compose.yml
└── README.md
```

---

## 🤝 Contributing
Feel free to fork this project and submit pull requests. For major changes, please open an issue first to discuss what you would like to change.

---

<footer>
  <p align="center">
    Created by <a href="https://github.com/amhakimouse"><b>Hakim</b></a> 
    <img src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" width="20" height="20" alt="GitHub Logo">
  </p>
</footer>
