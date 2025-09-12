import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../others/Header";
import TasklistNumbers from "../others/TaskListNumbers";
import TaskList from "../TaskList/TaskList";
import WorkLogModal from "../others/WorkLogModal";

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [showLog, setShowLog] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchTasks = async () => {
    try {
      const response = await fetch(`http://localhost:3001/tasks/user/${user._id}`);
      const data = await response.json();

      const statusList = ['new', 'accepted', 'completed', 'failed'];
      let dummyData = [];
      statusList.forEach((eachStatus) => {
        let tasksByStatus = data.filter(task => task.status === eachStatus);
        dummyData = dummyData.concat(tasksByStatus);     
      });

      setTasks(dummyData);
    } catch (err) {
      console.error("Failed to load tasks", err);
    }
  };

  useEffect(() => {
    if (!user) navigate("/login");
    fetchTasks();
  }, []);

  return (
    <div className="p-10 bg-[#1C1C1C] h-screen relative">
      <Header />
      <TasklistNumbers tasks={tasks} />
      <TaskList tasks={tasks} fetchTasks={fetchTasks} />

      {/* 📅 Floating Button for Work Log */}
      <button
        onClick={() => setShowLog(true)}
        className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-xl text-xl"
      >
        📅
      </button>

      {/* Work Log Modal */}
      {showLog && (
        <WorkLogModal
          onClose={() => setShowLog(false)}
          userId={user._id}
        />
      )}
    </div>
  );
};

export default EmployeeDashboard;
