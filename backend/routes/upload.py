from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
import shutil
import json

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter

from services.vector_db import add_documents
from services.summarizer import generate_summary

# NEW
from services.document_analyzer import (
    detect_document_type,
    extract_entities,
)

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

DOCUMENTS_FILE = DATA_DIR / "documents.json"

if not DOCUMENTS_FILE.exists():
    DOCUMENTS_FILE.write_text("[]")


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):

    if not file.filename.endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    # Save uploaded PDF
    pdf_path = UPLOAD_DIR / file.filename

    with open(pdf_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Load PDF
    loader = PyPDFLoader(str(pdf_path))
    documents = loader.load()

    # Split into chunks
    splitter = RecursiveCharacterTextSplitter(
        chunk_size=250,
        chunk_overlap=40,
        separators=[
            "\n\n",
            "\n",
            ". ",
            " ",
            ""
        ]
    )

    chunks = splitter.split_documents(documents)

    print("=" * 50)
    print("Uploading:", file.filename)
    print("Pages:", len(documents))
    print("Chunks:", len(chunks))

    if len(chunks) == 0:
        raise HTTPException(
            status_code=400,
            detail="No text could be extracted from the PDF."
        )

    print(chunks[0].page_content[:200])

    # Add filename metadata
    for chunk in chunks:
        chunk.metadata["source"] = file.filename

    # Store in ChromaDB
    add_documents(chunks)

    
    # Combine representative chunks for summary
    if len(chunks) <= 30:
        selected_chunks = chunks
    else:
        first = chunks[:10]
    
        middle_start = max(0, len(chunks) // 2 - 5)
        middle = chunks[middle_start:middle_start + 10]
    
        last = chunks[-10:]
    
        selected_chunks = first + middle + last
    
    document_text = "\n".join(
        chunk.page_content for chunk in selected_chunks
    )

    # ---------------- AI SUMMARY ----------------

    try:
        summary = generate_summary(document_text)

    except Exception as e:

        print("Summary generation failed:", e)

        summary = (
            "⚠️ AI summary could not be generated at the moment because the "
            "Gemini API quota has been exceeded. The document has been "
            "uploaded and indexed successfully."
        )

    # ---------------- NEW ----------------

    document_type = detect_document_type(document_text)

    entities = extract_entities(document_text)

    # -------------------------------------

    with open(DOCUMENTS_FILE, "r") as f:
        documents = json.load(f)

    # Remove duplicate entry
    documents = [
        doc
        for doc in documents
        if doc["filename"] != file.filename
    ]

    documents.append({
        "filename": file.filename,
        "type": document_type,
        "entities": entities,
        "chunks": len(chunks),
        "status": "Indexed",
        "summary": summary,
    })

    with open(DOCUMENTS_FILE, "w") as f:
        json.dump(documents, f, indent=4)

    return {
        "message": "Upload successful",
        "filename": file.filename,
        "type": document_type,
        "entities": entities,
        "chunks": len(chunks),
        "summary": summary
    }