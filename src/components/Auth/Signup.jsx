import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('employee'); 
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3001/signup', {
        username,
        email,
        password,
        role,
      });
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-900">
      <div className="border-2 border-emerald-600 rounded-xl bg-gray-800 shadow-lg">
        <form onSubmit={submitHandler} className="flex flex-col items-center justify-center p-12">
          <h2 className="text-3xl font-bold text-white mb-6">Sign Up</h2>

          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="text-black border-2 px-5 py-4 border-emerald-600 rounded-full w-72"
            type="text"
            placeholder="Enter your username"
          />

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="text-black border-2 px-5 py-4 border-emerald-600 rounded-full w-72 mt-3"
            type="email"
            placeholder="Enter your email"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="text-black border-2 px-5 py-4 border-emerald-600 rounded-full w-72 mt-3"
            type="password"
            placeholder="Enter your password"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="text-black border-2 px-5 py-3 bg-[#1C1C1C] border-emerald-600 rounded-full w-72 mt-3"
          >
            <option value="employee">employee</option>
            {/* <option value="admin">admin</option> */}
          </select>

          {error && <p className="text-red-500 mt-2">{error}</p>}

          <button
            type="submit"
            className="text-white font-semibold mt-6 px-10 py-3 bg-emerald-600 hover:bg-emerald-500 rounded-3xl"
          >
            Sign up
          </button>

          <p className="mt-4 text-white">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 underline hover:text-emerald-300">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
