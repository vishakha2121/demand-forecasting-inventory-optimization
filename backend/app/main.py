from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Create FastAPI app FIRST - before importing routers
app = FastAPI(title="Demand Forecasting API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Import database and models AFTER creating app
from app.database import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

# Import routers AFTER app is created to avoid circular imports
from app.api.routes import products, stores, demand, forecast, inventory, simulation, dashboard, gemini_insights

# Include routers
app.include_router(products.router, prefix="/api/products", tags=["Products"])
app.include_router(stores.router, prefix="/api/stores", tags=["Stores"])
app.include_router(demand.router, prefix="/api/demand", tags=["Demand"])
app.include_router(forecast.router, prefix="/api/forecast", tags=["Forecast"])
app.include_router(inventory.router, prefix="/api/inventory", tags=["Inventory"])
app.include_router(simulation.router, prefix="/api/simulation", tags=["Simulation"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboard"])
app.include_router(gemini_insights.router, prefix="/api/insights", tags=["AI Insights"])

@app.get("/")
def root():
    return {"message": "Demand Forecasting API is running", "status": "active"}

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "demand-forecasting-api"}

@app.get("/api/test")
def test_endpoint():
    return {"message": "API is working correctly"}