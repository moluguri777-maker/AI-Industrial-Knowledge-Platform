import { useState } from "react";
import { FaCloudUploadAlt, FaRobot } from "react-icons/fa";
import { uploadDocument } from "../services/api";

function UploadBox({
  fetchDocuments,
}) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadMessage, setUploadMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState("");

  const handleUpload = async () => {
    console.log("Button clicked");

    if (!selectedFile) {
      setUploadMessage("Please select a PDF first.");
      return;
    }

    console.log("Selected file:", selectedFile.name);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      // Clear previous summary and message
      setSummary("");
      setUploadMessage("");

      const response = await uploadDocument(formData);

      console.log("SUCCESS:", response);
      console.log("Response data:", response.data);

      // Refresh repository and dashboard stats from backend
      await fetchDocuments();

      // Success message
      setUploadMessage(
        `✅ ${response.data.filename} uploaded successfully (${response.data.chunks} chunks indexed)`
      );

      // Display AI Summary
      setSummary(response.data.summary || "");

      // Clear selected file
      setSelectedFile(null);

    } catch (error) {
      console.error("UPLOAD ERROR:", error);
      console.error("Response:", error.response);
      console.error("Data:", error.response?.data);

      setUploadMessage("❌ Upload failed. Please try again.");
      setSummary("");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
      <h2 className="text-xl font-semibold text-slate-800 mb-4">
        Asset Documents
      </h2>

      <div className="border-2 border-dashed border-slate-300 rounded-xl p-10 flex flex-col items-center justify-center hover:border-cyan-500 transition">

        <FaCloudUploadAlt className="text-5xl text-cyan-500 mb-4" />

        <h3 className="text-lg font-semibold">
          Drag & Drop PDF Files
        </h3>

        <p className="text-slate-500 mt-2">
          or click below to browse your industrial documents
        </p>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setSelectedFile(e.target.files[0])}
          className="mt-6"
        />

        {selectedFile && (
          <p className="mt-3 text-sm text-slate-600">
            Selected: <strong>{selectedFile.name}</strong>
          </p>
        )}

        <button
          onClick={handleUpload}
          disabled={loading}
          className="mt-6 bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-2 rounded-lg disabled:bg-gray-400"
        >
          {loading ? "Uploading..." : "Upload PDF"}
        </button>

        {uploadMessage && (
          <p className="mt-4 text-sm font-medium text-slate-700">
            {uploadMessage}
          </p>
        )}
      </div>

      {/* AI Summary Card */}
      {summary && (
        <div className="mt-6 bg-slate-50 rounded-xl border border-slate-200 shadow-sm p-6">

          <div className="flex items-center gap-3 mb-4">
            <FaRobot className="text-cyan-600 text-xl" />
            <h3 className="text-lg font-semibold text-slate-800">
              AI Document Summary
            </h3>
          </div>

          <div className="max-h-80 overflow-y-auto whitespace-pre-wrap text-slate-700 leading-7">
            {summary.split("\n").map((line, index) => {
              const text = line.trim();

              const headings = [
                "Summary",
                "Key Topics",
                "Important Entities",
                "Key Takeaways",
              ];

              if (headings.includes(text)) {
                return (
                  <h4
                    key={index}
                    className="font-semibold text-slate-900 mt-5 mb-2"
                  >
                    {text}
                  </h4>
                );
              }

              if (text.startsWith("-") || text.startsWith("•")) {
                return (
                  <li key={index} className="ml-6 list-disc">
                    {text.replace(/^[-•]\s*/, "")}
                  </li>
                );
              }

              if (!text) return <br key={index} />;

              return (
                <p key={index} className="mb-2">
                  {text}
                </p>
              );
            })}
          </div>

        </div>
      )}
    </div>
  );
}

export default UploadBox;