import './SignUpForm.css';
import { useState } from 'react';

export default function SignUpForm({ onSignUp }) {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            const response = await fetch('/api/signUp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ firstName, lastName, username, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            onSignUp();
        } catch {
            setError('Connection failed, try again.');
        }
    }

    return (
        <form className="signup-form" onSubmit={handleSubmit}>
            <h2>Sign Up</h2>

            <label htmlFor="first-name">
                First Name
                <input
                    onChange={(event) => setFirstName(event.target.value)}
                    type="text"
                    name="first-name"
                    id="first-name"
                />
            </label>

            <label htmlFor="last-name">
                Last Name
                <input
                    onChange={(event) => setLastName(event.target.value)}
                    type="text"
                    name="last-name"
                    id="last-name"
                />
            </label>

            <label htmlFor="username">
                Username
                <input
                    onChange={(event) => setUsername(event.target.value)}
                    type="text"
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

            <label htmlFor="confirm-password">
                Confirm Password
                <input
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    type="password"
                    name="confirm-password"
                    id="confirm-password"
                />
            </label>

            {error && <p className="signup-error-message">{error}</p>}

            <button type="submit">Sign Up</button>
        </form>
    );
}
