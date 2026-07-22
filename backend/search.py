from langchain_huggingface import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

db = Chroma(
    persist_directory="./chroma_db",
    embedding_function=embedding_model
)

while True:
    query = input("\nAsk a question (type 'exit' to quit): ")

    if query.lower() == "exit":
        break

    results = db.max_marginal_relevance_search(
        query,
        k=3,
        fetch_k=10
    )

    print("\nTop Results:\n")

    for i, doc in enumerate(results, start=1):
        print("=" * 80)
        print(f"Result {i}")
        print(f"Page: {doc.metadata.get('page', 'Unknown') + 1}")
        print()
        print(doc.page_content)
        print()