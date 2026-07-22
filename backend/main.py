from fastapi import FastAPI
from routes.upload import router as upload_router
from routes.chat import router as chat_router
from fastapi.middleware.cors import CORSMiddleware
from routes.documents import router as documents_router

app = FastAPI(
    title="Industrial Knowledge Intelligence API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(chat_router)
app.include_router(documents_router)


@app.get("/")
def home():

    return {
        "message": "Industrial Knowledge Intelligence API Running"
    }