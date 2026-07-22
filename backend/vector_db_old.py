from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

PDF_PATH = "../documents/KPIT_JD_Andoird_Engineer.pdf"

print("Loading PDF...")

loader = PyPDFLoader(PDF_PATH)
documents = loader.load()

print(f"Pages loaded: {len(documents)}")

print("Splitting into chunks...")

text_splitter = RecursiveCharacterTextSplitter(
    chunk_size=250,
    chunk_overlap=40,
    separators=[
        "\n\n",   # Paragraphs
        "\n",     # New lines
        ". ",     # Sentences
        " ",      # Words
        ""
    ]
)

chunks = text_splitter.split_documents(documents)

print(f"Chunks created: {len(chunks)}")

print("Loading embedding model...")

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

print("Creating ChromaDB...")

db = Chroma.from_documents(
    documents=chunks,
    embedding=embedding_model,
    persist_directory="./chroma_db"
)

print("Vector database created successfully!")
print(f"Stored {len(chunks)} chunks.")