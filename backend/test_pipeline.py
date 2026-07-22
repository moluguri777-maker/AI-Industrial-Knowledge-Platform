import json

from services.parser import extract_pdf_text
from services.chunker import chunk_text
from services.metadata import generate_metadata


pdf = "../documents/KPIT_JD_Andoird_Engineer.pdf"


text = extract_pdf_text(pdf)

chunks = chunk_text(text)

metadata = generate_metadata(pdf)


output = {

    "metadata": metadata,

    "chunks": []

}


for index, chunk in enumerate(chunks):

    output["chunks"].append({

        "id": index + 1,

        "length": len(chunk),

        "text": chunk

    })


with open("processed/output.json", "w", encoding="utf-8") as file:

    json.dump(output, file, indent=4)


print("Pipeline completed successfully!")

print("Total Chunks:", len(chunks))