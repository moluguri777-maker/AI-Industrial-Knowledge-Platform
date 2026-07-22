from langchain_core.prompts import ChatPromptTemplate

from services.llm import llm
from services.vector_db import search_documents

prompt = ChatPromptTemplate.from_template(
"""
You are an AI Industrial Knowledge Assistant.

You MUST answer ONLY using the context provided.

If the answer is not present, reply:

"I couldn't find this information in the uploaded documents."

Context:
{context}

Question:
{question}

Give a professional answer.
"""
)


def ask_question(question: str):

    results = search_documents(question)

    docs = [doc for doc, score in results]

    scores = [score for doc, score in results]

    # ---------------- Confidence ----------------

    if scores:
        avg_score = sum(scores) / len(scores)
        confidence = f"{round(avg_score * 100)}%"
    else:
        confidence = "N/A"

    # --------------------------------------------

    print("\n========== RETRIEVED DOCUMENTS ==========")

    for i, (doc, score) in enumerate(results, 1):

        print(f"\nChunk {i}")
        print("Source:", doc.metadata.get("source"))
        print("Page:", doc.metadata.get("page"))
        print("Score:", round(score, 3))
        print(doc.page_content[:300])

    print("=========================================\n")

    context = ""

    for doc in docs:

        context += f"""
Source: {doc.metadata.get('source')}
Page: {doc.metadata.get('page', 0) + 1}

{doc.page_content}

-------------------------
"""

    messages = prompt.format_messages(
        context=context,
        question=question
    )

    unique_sources = {}

    for doc in docs:

        source = doc.metadata.get("source", "Unknown")
        page = doc.metadata.get("page", 0) + 1

        unique_sources[(source, page)] = {
            "source": source,
            "page": page,
        }

    try:

        response = llm.invoke(messages)

        return {
            "answer": response.content,
            "confidence": confidence,
            "sources": list(unique_sources.values())
        }

    except Exception as e:

        print("Gemini Error:", e)

        return {
            "answer": (
                "⚠️ The AI service is temporarily unavailable because the "
                "Gemini API quota has been reached. "
                "Please try again later."
            ),
            "confidence": confidence,
            "sources": list(unique_sources.values())
        }