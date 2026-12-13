import './Navbar.css';
import { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';

export default function Navbar() {
    const [error, setError] = useState('');

    const navigate = useNavigate();

    async function handleLogout() {
        setError('');

        try {
            const response = await fetch('/api/logout', {
                method: 'POST',
                credentials: 'include'
            });
            if (!response.ok) {
                setError('Logout Failed');
                return;
            }
            navigate('/');
        } catch {
            setError('Connection Failed');
        }
    }

    return (
        <nav className="navbar">
            <ul>
                <li>
                    <NavLink to="/home" className={({ isActive }) => (isActive ? 'active-navbar-link' : '')}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/users" className={({ isActive }) => (isActive ? 'active-navbar-link' : '')}>
                        Users
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active-navbar-link' : '')}>
                        Profile
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/create" className={({ isActive }) => (isActive ? 'active-navbar-link' : '')}>
                        Create
                    </NavLink>
                </li>
                <li>
                    <button onClick={handleLogout}>Logout</button>
                </li>
                {error && <p className="error-message">{error}</p>}
            </ul>
        </nav>
    );
}
