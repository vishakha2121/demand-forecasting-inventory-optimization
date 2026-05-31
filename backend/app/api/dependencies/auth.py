from fastapi import HTTPException, Depends
from fastapi.security import HTTPBearer

security = HTTPBearer()

def verify_token(token: str = Depends(security)):
    # Simple auth for practice
    if token.credentials != "test-token":
        raise HTTPException(401, "Invalid token")
    return {"user": "test_user"}