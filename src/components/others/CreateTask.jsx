import React, { useState, useEffect } from "react";
import axios from 'axios';    

const CreateTask = ({fetchTaskSummary}) => {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {
      try {
        const response = await axios.get('http://localhost:3001/auth/users/employees');
        setEmployees(response.data);
      } catch (err) {
        console.error("Failed to fetch employees:", err);
      }
    };
  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const taskData = {
      title,
      dueDate,
      assignTo, 
      category,
      description
      
    };

    try {
      const res = await fetch("http://localhost:3001/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskData),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Task created successfully!");
        setTitle("");
        setDueDate("");
        setAssignTo("");
        setCategory("");
        setDescription("");
        fetchTaskSummary(); // Refresh the task summary

      } else {
        alert("Error: " + data.error);
      }
    } catch (err) {
      alert("Server error: " + err.message);
    }
  };

  return (
    <div className="p-5 bg-[#1C1C1C] mt-7 rounded">
      <form onSubmit={handleSubmit} className="flex flex-wrap items-start justify-between w-full">
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Task Title</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px]"
              type="text"
              placeholder="Make a UI design"
              required
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 outline-none bg-transparent border-[1px]"
              type="date"
              required
            />
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Assign to</h3>
            <select
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 outline-none bg-[#1C1C1C] border-[1px]"
              required
            >
              <option value="">Select employee</option>
              {employees.map((emp) => (
                <option key={emp._id} value={emp._id}>
                  {emp.username}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="text-sm py-1 px-2 w-4/5 outline-none bg-transparent border-[1px]"
              type="text"
              placeholder="design, dev, etc"
            />
          </div>
        </div>

        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400"
            placeholder="Enter task details..."
            required
          ></textarea>
          <button
            type="submit"
            className="bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full"
          >
            Create task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
