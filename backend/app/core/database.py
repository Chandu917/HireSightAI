from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.getenv("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = "hiresight_ai"

client = AsyncIOMotorClient(MONGO_URL)
db = client[DB_NAME]

def get_database():
    return db
