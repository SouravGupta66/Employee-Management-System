import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';

const WorkLogModal = ({ onClose, userId }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [note, setNote] = useState("");
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    try {
      const res = await fetch(`http://localhost:3001/worklogs/user/${userId}`);
      const data = await res.json();
      setLogs(data);
    } catch (err) {
      console.error("Failed to fetch logs", err);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:3001/worklogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          date: selectedDate.toISOString().split("T")[0],
          note,
        }),
      });

      if (response.ok) {
        alert("Work log saved successfully!");
        setNote("");
        fetchLogs();
      } else {
        alert("Error saving log.");
      }
    } catch (err) {
      console.error(err);
      alert("Server error.");
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-[#1E1E2F] p-6 rounded-xl w-[500px] text-white max-h-[90vh] overflow-y-auto shadow-lg border border-gray-700">
        <h2 className="text-xl font-semibold mb-4">Log Your Work</h2>

        {/* Calendar Section */}
        <div className="flex rounded overflow-hidden border-gray-600 mb-4 shadow-md">
          <Calendar onChange={setSelectedDate} value={selectedDate} />
          <div className=" bg-gray-800 p-2 rounded border-white mx-2 max-h-150">
        <hr className="my-2 border-gray-600" />

        {/* Work Log List Section */}
        <h3 className="text-lg font-semibold mb-2">Your Work Logs</h3>
        <div className="overflow-y-auto h-[200px] space-y-2 pr-2">
          {logs.length === 0 ? (
            <p className="text-gray-400">No logs yet.</p>
          ) : (
            logs.map((log, index) => (
              <div
                key={index}
                className="bg-[#2A2A3D] p-3 rounded border border-gray-600"
              >
                <p className="text-sm text-gray-400 mb-1">{log.date}</p>
                <p>{log.note}</p>
              </div>
            ))
          )}
        </div>
        </div>
        </div>

        {/* Input Note Section */}
        <textarea
          className="w-full p-3 rounded bg-[#2A2A3D] text-white border border-gray-600 focus:outline-none"
          placeholder="What did you do?"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {/* Action Buttons */}
        <div className="mt-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-green-500 px-4 py-2 rounded hover:bg-green-600"
          >
            Save
          </button>
        </div>

        
      </div>


    
        </div>
  );
};

export default WorkLogModal;