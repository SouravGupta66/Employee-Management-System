import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            setUsername(user.username);  
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user'); 
        navigate('/login');
    };

    return (
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl text-white font-bold'>
                Hello <br /><span className='text-3xl font-bold'>{username || 'User'}</span> 
            </h1>
            <button 
                className='bg-red-500 hover:bg-red-700 text-white px-5 py-2 rounded text-lg font-medium' 
                onClick={handleLogout}
            >
                Log out
            </button>
        </div>
    );
};

export default Header;
