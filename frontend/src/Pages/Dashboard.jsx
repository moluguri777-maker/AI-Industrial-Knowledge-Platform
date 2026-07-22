import { useState, useRef, useEffect } from "react";
import { getDocuments } from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import UploadBox from "../components/UploadBox";
import ChatWindow from "../components/ChatWindow";
import DocumentLibrary from "../components/DocumentLibrary";

function Dashboard() {
  const [stats, setStats] = useState({
    documents: 0,
    chunks: 0,
    questions: 0,
    status: "AI Ready",
  });

  const [documents, setDocuments] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Load all uploaded PDFs from backend
  const fetchDocuments = async () => {
    try {
      const response = await getDocuments();

      const docs = response.data;

      setDocuments(docs);

      // Calculate total chunks
      const totalChunks = docs.reduce(
        (sum, doc) => sum + (doc.chunks || 0),
        0
      );

      // Update dashboard stats
      setStats((prev) => ({
        ...prev,
        documents: docs.length,
        chunks: totalChunks,
      }));

    } catch (error) {
      console.error("Failed to load documents:", error);
    }
  };

  useEffect(() => {
    fetchDocuments();
  }, []);

  // Section refs
  const dashboardRef = useRef(null);
  const uploadRef = useRef(null);
  const chatRef = useRef(null);
  const repoRef = useRef(null);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="flex">
        <Sidebar
          dashboardRef={dashboardRef}
          uploadRef={uploadRef}
          chatRef={chatRef}
          repoRef={repoRef}
        />

        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Industrial Knowledge Intelligence Platform
          </h1>

          <p className="text-slate-500 mt-2">
            AI-powered industrial knowledge assistant
          </p>

          {/* Dashboard Section */}
          <div ref={dashboardRef}>
            <DashboardCards stats={stats} />
          </div>

          {/* Upload Section */}
          <div ref={uploadRef}>
            <UploadBox
              fetchDocuments={fetchDocuments}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">
            {/* AI Copilot Section */}
            <div
              className="xl:col-span-2"
              ref={chatRef}
            >
              <ChatWindow
                stats={stats}
                setStats={setStats}
              />
            </div>

            {/* Knowledge Repository Section */}
            <div ref={repoRef}>
              <DocumentLibrary
                documents={documents}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;