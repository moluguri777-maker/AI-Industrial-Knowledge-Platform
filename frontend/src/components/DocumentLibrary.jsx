import { useState } from "react";
import {
  FaFilePdf,
  FaEye,
  FaSearch,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

function DocumentLibrary({
  documents,
  searchQuery,
  setSearchQuery,
}) {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);

  const filteredDocuments = documents.filter((doc) =>
    (doc?.filename ?? "")
      .toLowerCase()
      .includes((searchQuery ?? "").toLowerCase())
  );

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 h-[550px] flex flex-col">

        {/* Header */}
        <div className="border-b p-5">
          <h2 className="text-xl font-semibold">
            📚 Knowledge Repository
          </h2>

          <div className="mt-4 relative">
            <FaSearch className="absolute left-3 top-3 text-slate-400" />

            <input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>
        </div>

        {/* Documents */}
        <div className="p-5 space-y-3 overflow-y-auto flex-1">

          {documents.length === 0 ? (

            <div className="text-slate-500 text-center mt-20">
              No documents uploaded yet.
            </div>

          ) : filteredDocuments.length === 0 ? (

            <div className="text-slate-500 text-center mt-20">
              No matching documents found.
            </div>

          ) : (

            filteredDocuments.map((doc, index) => (

              <div
                key={index}
                className="border rounded-xl shadow-sm hover:shadow-md transition"
              >

                {/* Collapsed Header */}
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3">

                    <FaFilePdf className="text-red-500 text-2xl" />

                    <div>
                      <h3 className="font-semibold text-slate-800 break-all">
                        {doc.filename}
                      </h3>

                      <p className="text-xs text-green-600 mt-1">
                        ✔ {doc.status}
                      </p>
                    </div>

                  </div>

                  {expandedIndex === index ? (
                    <FaChevronDown className="text-slate-500" />
                  ) : (
                    <FaChevronRight className="text-slate-500" />
                  )}
                </button>

                {/* Expanded Content */}
                {expandedIndex === index && (

                  <div className="px-5 pb-5 border-t">
                
                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                
                      <div>
                        <span className="font-semibold">📂 Type:</span>{" "}
                        {doc.type || "General Document"}
                      </div>
                
                      <div>
                        <span className="font-semibold">📄 Chunks:</span>{" "}
                        {doc.chunks}
                      </div>
                
                      <div>
                        <span className="font-semibold">✅ Status:</span>{" "}
                        {doc.status}
                      </div>
                
                      <div>
                        <span className="font-semibold">🏭 Equipment:</span>{" "}
                        {doc.entities?.equipment?.length
                          ? doc.entities.equipment.join(", ")
                          : "Not Detected"}
                      </div>
                
                      <div>
                        <span className="font-semibold">🏢 Department:</span>{" "}
                        {doc.entities?.departments?.length
                          ? doc.entities.departments.join(", ")
                          : "Not Detected"}
                      </div>
                
                      <div>
                        <span className="font-semibold">📅 Dates:</span>{" "}
                        {doc.entities?.dates?.length
                          ? doc.entities.dates.join(", ")
                          : "Not Detected"}
                      </div>
                
                      <div className="col-span-2">
                        <span className="font-semibold">📜 Standards:</span>{" "}
                        {doc.entities?.standards?.length
                          ? doc.entities.standards.join(", ")
                          : "Not Detected"}
                      </div>
                
                    </div>
                
                    {doc.summary && (
                      <>
                        <h4 className="font-medium text-slate-700 mt-6">
                          AI Summary
                        </h4>
                
                        <p className="text-sm text-slate-600 mt-2 line-clamp-3 whitespace-pre-wrap">
                          {doc.summary}
                        </p>
                
                        <button
                          onClick={() => setSelectedDoc(doc)}
                          className="mt-4 flex items-center gap-2 text-cyan-600 hover:text-cyan-700 font-medium"
                        >
                          <FaEye />
                          View Full Summary
                        </button>
                      </>
                    )}
                
                  </div>
                
                )}

              </div>

            ))

          )}

        </div>
      </div>

      {/* Summary Modal */}
      {selectedDoc && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white rounded-xl shadow-xl w-[700px] max-w-[95%] max-h-[80vh] flex flex-col">

            <div className="border-b p-5 flex justify-between items-center">

              <h2 className="text-xl font-semibold break-all">
                {selectedDoc.filename}
              </h2>

              <button
                onClick={() => setSelectedDoc(null)}
                className="text-slate-500 hover:text-red-500 text-xl"
              >
                ✕
              </button>

            </div>

            <div className="p-6 overflow-y-auto whitespace-pre-wrap leading-7 text-slate-700">
              {selectedDoc.summary}
            </div>

          </div>

        </div>

      )}
    </>
  );
}

export default DocumentLibrary;