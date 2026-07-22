from langchain_core.prompts import ChatPromptTemplate
from services.llm import llm

summary_prompt = ChatPromptTemplate.from_template("""
You are an AI Industrial Knowledge Assistant.

Analyze the following document and return:

1. A concise summary (3-5 sentences)

2. Key Topics (maximum 6)

3. Important Entities (technologies, equipment, organizations, etc.)

4. Key Takeaways

Document:
{document}
""")


def generate_summary(document_text: str):

    messages = summary_prompt.format_messages(
        document=document_text
    )

    response = llm.invoke(messages)

    return response.content