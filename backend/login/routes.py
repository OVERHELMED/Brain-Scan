from fastapi import APIRouter, Depends, HTTPException
from .auth import verify_google_token, get_current_user, sync_user_to_firestore

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/google")
async def google_login(payload: dict):
    """
    Endpoint to handle Google Login/Signup.
    Expects an 'id_token' from the frontend.
    """
    id_token = payload.get("id_token")
    if not id_token:
        raise HTTPException(status_code=400, detail="ID token is required")
    
    result = verify_google_token(id_token)
    if result["status"] == "error":
        raise HTTPException(status_code=401, detail=result["message"])
    
    # Sync user data to Firestore
    sync_user_to_firestore(result)
    
    return result

@router.get("/me")
async def get_me(user: dict = Depends(get_current_user)):
    """
    Returns the current authenticated user's information.
    """
    return user
