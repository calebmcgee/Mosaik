import './LoginForm.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(
                    Array.isArray(data.message)
                        ? data.message.map((error) => error.msg).join(' ')
                        : data.message || 'Login failed'
                );
                return;
            }
            navigate('/home');
        } catch (err) {
            setError(err + 'Error, try again.');
        }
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

            {error && <p className="login-error-message">{error}</p>}

            <button type="submit">Login</button>
        </form>
    );
}
