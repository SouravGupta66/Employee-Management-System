import React, { useState } from "react";
import UploadModal from "../others/UploadModal";


const AcceptTask = ({ task, fetchTasks }) => {
  const [showUpload, setShowUpload] = useState(false);

  const updateStatus = async (status) => {
    try {
      const res = await fetch(`http://localhost:3001/tasks/${task._id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) fetchTasks();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  return (
    <>
      <div className="flex-shrink-0 h-full w-[300px] bg-yellow-500 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 text-sm px-3 py-1 rounded">{task.category}</h3>
          <h4 className="text-sm">{task.dueDate?.slice(0, 10)}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
        <p className="text-sm mt-2">{task.description}</p>
        <div className="flex justify-between mt-16">
          <button
            className="bg-green-500 py-1 px-2 text-sm rounded"
            onClick={() => setShowUpload(true)}
          >
            Mark as Completed
          </button>
          <button
            className="bg-red-500 py-1 px-2 text-sm rounded"
            onClick={() => updateStatus("failed")}
          >
            Mark as Failed
          </button>
        </div>
      </div>

      {showUpload && (
        <UploadModal
          taskId={task._id}
          onClose={() => setShowUpload(false)}
          fetchTasks={fetchTasks}
        />
      )}
    </>
  );
};

export default AcceptTask;
