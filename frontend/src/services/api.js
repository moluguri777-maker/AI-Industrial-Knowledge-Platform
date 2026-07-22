import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export const uploadDocument = (formData) => {
  return api.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const askQuestion = (question) => {
  return api.post("/chat", { question });
};

// NEW
export const getDocuments = () => {
  return api.get("/documents");
};

export default api;