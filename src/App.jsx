import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./components/Auth/login";
import Signup from "./components/Auth/Signup";
import EmployeeDashboard from "./components/dashboard/EmployeeDashboard";
import AdminDashboard from "./components/dashboard/AdminDashboard";

const App = () => {
  const [user, setUser] = React.useState(() => {
 
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  return (
    <Routes>
      <Route path="/" element={<Login setUser={setUser} />} />
      <Route path="/login" element={<Login setUser={setUser} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/employee-dashboard" element={<EmployeeDashboard user={user} />} />
      <Route path="/admin-dashboard" element={<AdminDashboard user={user} />} />
    
    </Routes>
  );
};

export default App;
