import firebase_admin
from firebase_admin import credentials, storage
import os

# Root is one level up from scratch/
SERVICE_ACCOUNT_PATH = os.path.join(os.path.dirname(__file__), "..", "backend", "firebase", "serviceAccount.json")

print(f"Loading cert from: {os.path.abspath(SERVICE_ACCOUNT_PATH)}")

cred = credentials.Certificate(SERVICE_ACCOUNT_PATH)
if not firebase_admin._apps:
    firebase_admin.initialize_app(cred)

try:
    bucket = storage.bucket("brainscan-97ad4.appspot.com")
    print(f"Checking bucket: {bucket.name}")
    list(bucket.list_blobs(max_results=1))
    print("Bucket brainscan-97ad4.appspot.com exists!")
except Exception as e:
    print(f"Bucket brainscan-97ad4.appspot.com failed: {e}")

try:
    bucket = storage.bucket("brainscan-97ad4.firebasestorage.app")
    print(f"Checking bucket: {bucket.name}")
    list(bucket.list_blobs(max_results=1))
    print("Bucket brainscan-97ad4.firebasestorage.app exists!")
except Exception as e:
    print(f"Bucket brainscan-97ad4.firebasestorage.app failed: {e}")
