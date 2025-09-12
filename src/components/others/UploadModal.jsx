import React, { useState } from "react";

const UploadModal = ({ taskId, onClose, fetchTasks }) => {
  const [file, setFile] = useState(null);
  const [comment, setComment] = useState("");

  const handleSubmit = async () => {
    if (!file) return alert("Please select a file.");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("taskId", taskId);
    formData.append("comment", comment);
    formData.append("status", "completed");

    try {
      const res = await fetch("http://localhost:3001/tasks/complete-with-file", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Upload successful and task marked as completed.");
        fetchTasks();
        onClose();
      } else {
        alert("Upload failed.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("Server error.");
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-gray-700 p-6 rounded-xl w-[500px] text-gray-800 shadow-2xl">
        <h2 className="text-xl font-bold mb-4">Submit Completion File</h2>

        <label
          htmlFor="file-upload"
          className="flex flex-col items-center justify-center border-2 border-dashed border-gray-400 rounded-lg p-6 hover:bg-gray-200 cursor-pointer transition mb-4"
        >
          <svg className="w-10 h-10 text-gray-400 mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4 4 4-4m0-8l-4-4-4 4m16 4h-4m4 4h-4m4-8h-4" />
          </svg>
          <p className="text-sm text-gray-600">Drag & drop or <span className="text-blue-600 underline">browse</span></p>
          <input id="file-upload" type="file" onChange={(e) => setFile(e.target.files[0])} className="hidden" />
        </label>

        {file && <p className="text-sm text-gray-700 mb-3"><strong>Selected File:</strong> {file.name}</p>}

        <textarea
          rows={3}
          className="w-full p-2 border border-gray-300 rounded mb-3"
          placeholder="Comments (optional)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="bg-red-400 px-4 py-2 rounded hover:bg-red-500">Cancel</button>
          <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Submit</button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
