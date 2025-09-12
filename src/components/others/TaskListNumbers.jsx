import React from "react";

const TaskListNumbers = ({ tasks }) => {
  
  const newTasks = tasks.filter(task => task.status === "new").length;
  const completedTasks = tasks.filter(task => task.status === "completed").length;
  const acceptedTasks = tasks.filter(task => task.status === "accepted").length;
  const failedTasks = tasks.filter(task => task.status === "failed").length;

  return (
    <div className="flex mt-10 justify-between gap-5 flex-wrap">
      <div className="rounded-xl px-6 py-9 w-[22%] bg-red-400">
        <h2 className="text-3xl font-semibold">{newTasks}</h2>
        <h3 className="text-xl font-medium">New Task</h3>
      </div>
      <div className="rounded-xl px-6 py-9 w-[22%] bg-blue-400">
        <h2 className="text-3xl font-semibold">{completedTasks}</h2>
        <h3 className="text-xl font-medium">Completed Task</h3>
      </div>
      <div className="rounded-xl px-6 py-9 w-[22%] bg-green-400">
        <h2 className="text-3xl font-semibold">{acceptedTasks}</h2>
        <h3 className="text-xl font-medium">Accepted Task</h3>
      </div>
      <div className="rounded-xl px-6 py-9 w-[22%] bg-yellow-400">
        <h2 className="text-3xl font-semibold">{failedTasks}</h2>
        <h3 className="text-xl font-medium">Failed Task</h3>
      </div>
    </div>
  );
};

export default TaskListNumbers;
