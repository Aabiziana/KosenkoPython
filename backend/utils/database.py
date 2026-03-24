import os

from pymongo import MongoClient


mongo_uri = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
mongo_db_name = os.getenv("MONGO_DB_NAME", "mydatabase")

client = MongoClient(mongo_uri)
db = client[mongo_db_name]

def get_collection(collection: str):
    return db[collection]
