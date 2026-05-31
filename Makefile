.PHONY: help install backend frontend db run clean

help:
	@echo "Available commands:"
	@echo "  make install    - Install all dependencies"
	@echo "  make backend    - Run backend server"
	@echo "  make frontend   - Run frontend server"
	@echo "  make db         - Initialize database"
	@echo "  make run        - Run both servers"
	@echo "  make clean      - Clean temporary files"

install:
	cd backend && pip install -r requirements.txt
	cd frontend && npm install

backend:
	cd backend && python run.py

frontend:
	cd frontend && npm run dev

db:
	cd database && python init_db.py

run:
	@echo "Starting backend..."
	cd backend && python run.py &
	@echo "Starting frontend..."
	cd frontend && npm run dev

clean:
	find . -type d -name "__pycache__" -exec rm -rf {} +
	find . -type d -name "node_modules" -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete