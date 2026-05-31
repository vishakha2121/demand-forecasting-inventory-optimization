# test_import.py
import sys
print("Python path:", sys.path)

try:
    from app.main import app
    print("✅ Successfully imported app from app.main!")
    print(f"App object: {app}")
    print(f"App title: {app.title}")
except Exception as e:
    print(f"❌ Error importing app: {e}")