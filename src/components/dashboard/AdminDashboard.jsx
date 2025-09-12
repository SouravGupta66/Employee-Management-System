import React from "react";
import Header from "../others/Header";
import CreteTask from "../others/CreateTask";
import AllTask from "../others/AllTask";
import { useEffect, useState } from "react";
const AdminDashboard = () => { 
      const [summary, setSummary] = useState([]);

      const fetchTaskSummary = () => {
        fetch("http://localhost:3001/tasks/users/summary")
            .then(res => res.json())
            .then(data => setSummary(data))
            .catch(err => console.error(err));
      }

  useEffect(() => {
    fetchTaskSummary();
  }, []);

    return (
        <div className="h-screen w-full p-7">
            <Header />
            <CreteTask fetchTaskSummary={fetchTaskSummary}/>
            <AllTask summary = {summary}/>
            
        </div>
    );
}
export default AdminDashboard;