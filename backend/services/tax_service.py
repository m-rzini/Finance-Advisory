from langchain.chains import RetrievalQA
from langchain_groq import ChatGroq


def consult(query: str, retriever) -> str:
    llm = ChatGroq(model="llama-3.3-70b-versatile")
    qa = RetrievalQA.from_chain_type(llm=llm, chain_type="stuff", retriever=retriever)
    response = qa.invoke(query)
    return response["result"]
