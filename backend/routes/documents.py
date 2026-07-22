from fastapi import APIRouter
from pathlib import Path
import json

router = APIRouter()

DOCUMENTS_FILE = Path("data/documents.json")


@router.get("/documents")
def get_documents():

    if not DOCUMENTS_FILE.exists():
        return []

    with open(DOCUMENTS_FILE, "r") as f:
        documents = json.load(f)

    return documents