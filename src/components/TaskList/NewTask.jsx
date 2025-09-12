import React, { useState } from "react";
import AcceptTask from "./AcceptTask";

const NewTask = ({ task, fetchTasks }) => {
  const [accepted, setAccepted] = useState(task.status === "accepted");

  const handleAccept = async () => {
    try {
      
      const res = await fetch(`http://localhost:3001/tasks/${task._id}/accept`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "accepted" }),
      });

      if (res.ok) {
        setAccepted(true); // update local UI
        fetchTasks();
      }
    } catch (err) {
      console.error("Error accepting task:", err);
    }
  };

  
  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-green-500 rounded-xl p-5">
      <div className="flex justify-between items-center">
        <h3 className="bg-red-600 text-sm px-3 py-1 rounded">{task.category}</h3>
        <h4 className="text-sm">{task.dueDate?.slice(0, 10)}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
      <p className="text-sm mt-2">{task.description}</p>
      <button
        onClick={handleAccept}
        className="bg-blue-500 py-1 px-2 text-sm rounded mt-16"
      >
        Accept Task
      </button>
    </div>
  );
};

export default NewTask;
