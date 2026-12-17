import './LoginForm.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function login(loginUsername, loginPassword) {
        setError('');

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ username: loginUsername, password: loginPassword })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            navigate('/home');
        } catch {
            setError('Connection failed, try again.');
        }
    }

    function handleSubmit(event) {
        event.preventDefault();
        login(username, password);
    }

    function handleGuest() {
        login('guest', 'Password123!');
    }

    return (
        <form className="login-form" onSubmit={handleSubmit}>
            <h2>Login</h2>

            <label htmlFor="username">
                Username
                <input
                    onChange={(event) => setUsername(event.target.value)}
                    type="username"
                    name="username"
                    id="username"
                />
            </label>

            <label htmlFor="password">
                Password
                <input
                    onChange={(event) => setPassword(event.target.value)}
                    type="password"
                    name="password"
                    id="password"
                />
            </label>

            {error && <p className="error-message">{error}</p>}

            <button type="submit">Login</button>
            <button className="guest-button" type="button" onClick={handleGuest}>
                Continue as Guest
            </button>
        </form>
    );
}
