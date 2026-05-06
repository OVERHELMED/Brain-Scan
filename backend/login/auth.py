import firebase_admin
from firebase_admin import credentials, auth, firestore
import os
import datetime
from fastapi import HTTPException, Security
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

import json

# Initialize Firebase Admin SDK
FIREBASE_SERVICE_ACCOUNT = os.getenv("FIREBASE_SERVICE_ACCOUNT")

if not firebase_admin._apps:
    if FIREBASE_SERVICE_ACCOUNT:
        # Load from environment variable (JSON string)
        try:
            service_account_info = json.loads(FIREBASE_SERVICE_ACCOUNT)
            cred = credentials.Certificate(service_account_info)
            print("Firebase initialized using environment variable.")
        except Exception as e:
            print(f"Error parsing FIREBASE_SERVICE_ACCOUNT env var: {e}")
            # Fallback to file if env var parsing fails
            SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), "..", "firebase", "serviceAccount.json")
            cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
    else:
        # Fallback to local file
        SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), "..", "firebase", "serviceAccount.json")
        if os.path.exists(SERVICE_ACCOUNT_PATH):
            cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
            print(f"Firebase initialized using local file: {SERVICE_ACCOUNT_PATH}")
        else:
            print("Error: No Firebase credentials found (env var or local file).")
            cred = None

    if cred:
        firebase_admin.initialize_app(cred, {
            'storageBucket': 'brainscan-97ad4.firebasestorage.app'
        })

db = firestore.client()

security = HTTPBearer()

async def get_current_user(res: HTTPAuthorizationCredentials = Security(security)):
    """
    Dependency to verify the Firebase ID token and return the user's information.
    """
    token = res.credentials
    try:
        # Verify the ID token sent by the frontend
        decoded_token = auth.verify_id_token(token)
        return decoded_token
    except Exception as e:
        raise HTTPException(
            status_code=401,
            detail=f"Invalid authentication credentials: {str(e)}"
        )

def verify_google_token(id_token: str):
    """
    Verifies a Google ID token and returns the user's information.
    If the user doesn't exist, Firebase will have already created one 
    on the client-side before this token was generated.
    """
    try:
        decoded_token = auth.verify_id_token(id_token)
        uid = decoded_token['uid']
        email = decoded_token.get('email')
        name = decoded_token.get('name')
        picture = decoded_token.get('picture')
        
        return {
            "uid": uid,
            "email": email,
            "name": name,
            "picture": picture,
            "status": "success"
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}

def sync_user_to_firestore(user_data: dict):
    """
    Syncs user information to the 'users' collection in Firestore.
    Uses the user's UID as the document ID.
    """
    try:
        uid = user_data.get("uid")
        if not uid:
            return
        
        user_ref = db.collection("users").document(uid)
        
        # Prepare user data for Firestore
        data = {
            "uid": uid,
            "email": user_data.get("email"),
            "name": user_data.get("name"),
            "picture": user_data.get("picture"),
            "last_login": firestore.SERVER_TIMESTAMP
        }
        
        # Set with merge=True to create if doesn't exist, or update if it does
        user_ref.set(data, merge=True)
        return True
    except Exception as e:
        print(f"Error syncing user to Firestore: {e}")
        return False

def get_user_by_email(email: str):
    """
    Retrieves user information from Firebase by email.
    """
    try:
        user = auth.get_user_by_email(email)
        return {
            "uid": user.uid,
            "email": user.email,
            "display_name": user.display_name,
            "photo_url": user.photo_url,
            "disabled": user.disabled
        }
    except auth.UserNotFoundError:
        return None
    except Exception as e:
        raise Exception(f"Error fetching user: {str(e)}")
