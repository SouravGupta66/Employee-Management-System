import React, { useState } from "react";

const FailedTask = ({ task, fetchTasks }) => {
  const [isFailed, setIsFailed] = useState(false);

  // const handleFail = async () => {
  //   try {
  //     const res = await fetch(`http://localhost:3001/tasks/${task._id}/status`, {
  //       method: "PATCH",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ status: "failed" }),
  //     });

  //     if (res.ok) {
  //       setIsFailed(true);
  //       fetchTasks(); // Refresh the task list after marking as failed   
  //     }
  //   } catch (err) {
  //     console.error("Error marking task as failed:", err);
  //   }
  // };

  return (
    <div className="flex-shrink-0 h-full w-[300px] bg-purple-500 rounded-xl p-5 text-white">
      <div className="flex justify-between items-center">
        <h3 className="bg-black text-sm px-3 py-1 rounded">{task.category}</h3>
        <h4 className="text-sm">{task.dueDate?.slice(0, 10)}</h4>
      </div>
      <h2 className="mt-5 text-2xl font-semibold">{task.title}</h2>
      <p className="text-sm mt-2">{task.description}</p>

      <button
        
        className="w-full py-2 text-sm rounded mt-16 
        bg-red-500 hover:bg-red-600"
        
      >
        Failed Task
      </button>
    </div>
  );
};

export default FailedTask;
