# 🏭 AI Industrial Knowledge Intelligence Platform

> **An AI-powered platform that transforms industrial documents into an intelligent knowledge repository using Retrieval-Augmented Generation (RAG), semantic search, and Large Language Models.**

![Python](https://img.shields.io/badge/Python-3.11-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![ChromaDB](https://img.shields.io/badge/ChromaDB-Vector%20Database-orange)
![OpenRouter](https://img.shields.io/badge/OpenRouter-LLM-blue)
![License](https://img.shields.io/badge/License-MIT-blue)

---

# 📖 Overview

Industrial organizations rely on thousands of technical documents including:

- Equipment Manuals
- Standard Operating Procedures (SOPs)
- Maintenance Guides
- Safety Documents
- Inspection Reports
- Technical Specifications

Finding relevant information across these documents is slow and inefficient.

The **AI Industrial Knowledge Intelligence Platform** enables engineers and operators to upload industrial documents and interact with them using natural language. Instead of manually searching hundreds of pages, users receive AI-generated answers with source references.

---

# 🚨 Problem Statement

Industrial knowledge is often fragmented across multiple documents, making information retrieval time-consuming and error-prone.

Challenges include:

- Large volumes of technical manuals
- Difficult keyword-based searches
- Knowledge scattered across departments
- Slow access to maintenance procedures
- Loss of organizational knowledge

---

# 💡 Solution

The platform converts industrial PDFs into an AI-searchable knowledge repository.

It uses:

- Retrieval-Augmented Generation (RAG)
- Semantic Search
- Vector Embeddings
- OpenRouter API
- Large Language Models (LLMs)

to provide context-aware answers grounded in the uploaded documents.

---

# ✨ Key Features

## 📄 Intelligent Document Upload

- Upload industrial PDF documents
- Automatic text extraction
- Smart document chunking
- Metadata generation

---

## 🤖 AI-Powered Question Answering

Ask questions like:

- How should a CR pump be installed?
- What maintenance procedures are recommended?
- What safety precautions should be followed?
- Which equipment requires periodic inspection?

The AI answers directly from uploaded documents.

---

## 🔍 Semantic Search

Instead of keyword matching, the platform performs semantic similarity search using embeddings, allowing users to retrieve relevant information even when exact keywords are absent.

---

## 🧠 AI Document Summarization

Automatically generates:

- Document Summary
- Key Topics
- Important Entities
- Key Takeaways

using Large Language Models through OpenRouter.

---

## 🏷 Automatic Document Classification

Automatically detects document type such as:

- Installation Manual
- Maintenance Manual
- Safety Manual
- SOP
- Inspection Report
- Technical Specification

---

## 🏭 Industrial Entity Extraction

Extracts important entities including:

- Equipment
- Departments
- Standards
- Organizations
- Technologies
- Dates

---

## 🎯 Confidence Score

Displays AI confidence based on document retrieval relevance.

---

## 📚 Knowledge Repository

Maintains a centralized repository showing:

- Document Name
- Document Type
- AI Summary
- Extracted Entities
- Chunk Count
- Index Status

---

## 📑 Source Citation

Every AI response includes document references to improve transparency and trust.

---

# 🏗 System Architecture

```
                Industrial PDF

                       │

                       ▼

              PDF Text Extraction

                       │

                       ▼

              Document Chunking

                       │

                       ▼

         HuggingFace Embeddings

                       │

                       ▼

             Chroma Vector Database

                       │

             Semantic Retrieval

                       │

                       ▼

            OpenRouter API (LLM)

                       │

                       ▼

          AI Generated Response

                       │

                       ▼

               React Dashboard
```

---

# ⚙ Technology Stack

## Frontend

- React.js
- Tailwind CSS
- Axios

## Backend

- FastAPI
- Python

## AI & NLP

- OpenRouter API
- LangChain
- HuggingFace Embeddings (all-MiniLM-L6-v2)
- Retrieval-Augmented Generation (RAG)

## Vector Database

- ChromaDB

## PDF Processing

- PyPDFLoader
- Recursive Character Text Splitter

---

# 🔄 Workflow

1. Upload industrial PDF
2. Extract text
3. Split into semantic chunks
4. Generate embeddings
5. Store embeddings in ChromaDB
6. User asks a question
7. Relevant chunks are retrieved
8. OpenRouter sends the retrieved context to the configured LLM and generates a context-aware response
9. Display response with confidence score and citations

---

# 📸 Screenshots

## Dashboard

> Add screenshot here

---<img width="1886" height="908" alt="image" src="https://github.com/user-attachments/assets/92f13dfe-bf0f-4aec-8b71-697f86f5d953" />


## Document Upload

> Add screenshot here

---<img width="1486" height="530" alt="image" src="https://github.com/user-attachments/assets/6c8ccd4e-9e6d-4f5a-941c-cdc58cb70dd1" />


## Knowledge Repository

> Add screenshot here

---<img width="473" height="692" alt="image" src="https://github.com/user-attachments/assets/07401776-d7ad-4114-b34b-25a4f650e0a0" />


## AI Chat Interface

> Add screenshot here

---<img width="978" height="681" alt="image" src="https://github.com/user-attachments/assets/a18384d8-9eb7-4dfe-9fa6-a8f54ebaf33c" />


# 📂 Project Structure

```
AI-Industrial-Knowledge-Platform/

│

├── backend/

│   ├── routes/

│   ├── services/

│   ├── uploads/

│   ├── data/

│   └── main.py

│

├── frontend/

│   ├── src/

│   ├── components/

│   ├── pages/

│   └── App.jsx

│

└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/moluguri777-maker/AI-Industrial-Knowledge-Platform.git

cd AI-Industrial-Knowledge-Platform
```

---

## Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload
```

---

## Frontend

```bash
cd frontend

npm install

npm run dev
```

---

# 💬 Example Questions

- How should the pump be installed?
- What maintenance schedule is recommended?
- Which equipment is mentioned in this document?
- Summarize this maintenance manual.
- What are the safety precautions before servicing the equipment?
- What standards are referenced in the document?

---

# 🎯 Future Enhancements

- OCR support for scanned PDFs
- Multi-document comparison
- Voice-based AI assistant
- Multi-language document support
- Predictive maintenance recommendations
- Role-based authentication
- Knowledge graph visualization

---

# 👨‍💻 Contributors

**Pranitha Moluguri**

B.Tech Engineering Physics

Indian Institute of Technology Patna

---

# 📜 License

This project is developed for educational and hackathon purposes.

---

# ⭐ Acknowledgements

- OpenRouter
- LangChain
- HuggingFace
- ChromaDB
- FastAPI
- React

---


# 🔑 Environment Variables

Create a `.env` file inside the backend folder:

```env
OPENROUTER_API_KEY=your_api_key
