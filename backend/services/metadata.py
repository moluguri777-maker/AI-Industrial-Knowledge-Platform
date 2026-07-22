from pathlib import Path
import fitz


def generate_metadata(pdf_path):

    doc = fitz.open(pdf_path)

    metadata = doc.metadata

    result = {

        "filename": Path(pdf_path).name,

        "document_type": "PDF",

        "title": metadata.get("title") or "Unknown",

        "author": metadata.get("author") or "Unknown",

        "creator": metadata.get("creator") or "Unknown",

        "producer": metadata.get("producer") or "Unknown",

        "pages": len(doc)

    }

    doc.close()

    return result