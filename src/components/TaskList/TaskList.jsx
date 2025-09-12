import React from "react";
import NewTask from "./NewTask.jsx";
import AcceptTask from "./AcceptTask.jsx";
import CompleteTask from "./CompleteTask.jsx";
import FailedTask from "./FailedTask.jsx";

const TaskList = ({ tasks, fetchTasks }) => {
  return (
    <div
      id="tasklist"
      className="h-[55%] overflow-x-auto w-full mt-10 flex justify-start gap-5 flex-nowrap"
    >
      {tasks.length === 0 ? (
        <p className="text-white text-center">No tasks assigned.</p>
      ) : (
        tasks.map((task) => {
          switch (task.status) {
            case "new":
              return <NewTask key={task._id} task={task} fetchTasks={fetchTasks}/>;
            case "accepted":
              return <AcceptTask key={task._id} task={task} fetchTasks={fetchTasks}/>;
            case "completed":
              return <CompleteTask key={task._id} task={task} fetchTasks={fetchTasks}/>;
            case "failed":
              return <FailedTask key={task._id} task={task} fetchTasks={fetchTasks}/>;
            default:
              return null;
              //   <NewTask key={task._id} task={task} />;
              // <CompleteTask key={task._id} task={task} />;
              // <FailedTask key={task._id} task={task} />;
          }
        })
      )}
    </div>
  );
};

export default TaskList;
