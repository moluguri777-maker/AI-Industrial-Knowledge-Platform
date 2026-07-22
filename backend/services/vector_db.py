from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

# Load embedding model once
embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

# Open existing Chroma DB (or create if it doesn't exist)
db = Chroma(
    persist_directory="./chroma_db",
    embedding_function=embedding_model
)


def add_documents(chunks):
    """
    Store document chunks into ChromaDB.
    """
    db.add_documents(chunks)


def search_documents(query):
    """
    Search relevant chunks with similarity scores.
    """

    return db.similarity_search_with_relevance_scores(
        query,
        k=3
    )


def get_db():
    return db