import React, { useState } from "react";
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ setUser }) => {  
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate(); 

    const submitHandler = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.post('http://localhost:3001/login', {
                email,
                password
            });

            const user = response.data.user;

            // Save user data to localStorage
            localStorage.setItem('user', JSON.stringify(user));

            
            setUser(user);
            if (user.role === 'admin') {
                navigate('/admin-dashboard');
            } else {
                navigate('/employee-dashboard');
            }

        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
            console.error("Login error:", err);
        }
    };

    return (
        <div className="h-screen w-screen flex items-center justify-center bg-black">
            <div className="border-2 border-emerald-600 rounded-xl bg-gray-900 shadow-lg">
                <form onSubmit={submitHandler} className="flex flex-col items-center justify-center p-20 space-y-6">
                    <h2 className="text-3xl font-bold text-white mb-4">Login</h2>

                    <input 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required 
                        className="text-black outline-none border-2 px-5 py-4 border-emerald-600 rounded-full w-80"  
                        type="email" 
                        placeholder="Enter your email" 
                    />

                    <input 
                        value={password}    
                        onChange={(e) => setPassword(e.target.value)}
                        required 
                        className="text-black outline-none border-2 px-5 py-4 border-emerald-600 rounded-full w-80"
                        type="password" 
                        placeholder="Enter your password" 
                    />

                    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

                    <button 
                        type="submit"
                        className="text-white bg-emerald-600 hover:bg-emerald-500 transition duration-200 px-8 py-3 rounded-full font-semibold"
                    >
                        Log in
                    </button>

                    <p className="mt-4 text-white">
                        Don’t have an account?{' '}
                        <Link to="/signup" className="text-emerald-400 underline hover:text-emerald-300">
                            Sign up
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
