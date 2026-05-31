from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import all routers
from app.api.routes import products, stores, demand, forecast, inventory, simulation, dashboard, gemini_insights
from app.database import engine, Base

# Create FastAPI app
app = FastAPI(title="Demand Forecasting API", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(bind=engine)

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
    return {"message": "Demand Forecasting API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}