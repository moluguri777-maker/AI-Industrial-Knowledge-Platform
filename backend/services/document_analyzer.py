import json
import re

from services.llm import llm


DOCUMENT_TYPES = {
    "Maintenance Manual": [
        "maintenance",
        "preventive maintenance",
        "corrective maintenance",
        "lubrication",
        "repair"
    ],
    "Inspection Report": [
        "inspection",
        "inspection report",
        "audit",
        "finding"
    ],
    "Safety SOP": [
        "safety",
        "sop",
        "procedure",
        "hazard",
        "ppe",
        "emergency"
    ],
    "Work Order": [
        "work order",
        "service request",
        "job card"
    ],
    "OEM Manual": [
        "manual",
        "manufacturer",
        "installation",
        "operation manual"
    ],
    "Engineering Drawing": [
        "p&id",
        "drawing",
        "schematic",
        "diagram",
        "blueprint"
    ]
}


def detect_document_type(text):

    lower = text.lower()

    for doc_type, keywords in DOCUMENT_TYPES.items():

        for keyword in keywords:

            if keyword in lower:
                return doc_type

    return "General Document"


def extract_entities(text):

    prompt = f"""
You are an Industrial AI assistant.

Extract the following information.

Return ONLY valid JSON.

{{
    "equipment":[...],
    "departments":[...],
    "personnel":[...],
    "dates":[...],
    "standards":[...]
}}

If nothing is found return empty arrays.

Document:

{text[:5000]}
"""

    try:

        response = llm.invoke(prompt)

        content = response.content.strip()

        match = re.search(r"\{.*\}", content, re.DOTALL)

        if match:

            return json.loads(match.group())

    except Exception as e:

        print("Entity Extraction Error:", e)

    return {
        "equipment": [],
        "departments": [],
        "personnel": [],
        "dates": [],
        "standards": []
    }