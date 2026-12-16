import './LoginPage.css';
import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignUpForm';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [message, setMessage] = useState('');

    function toggleForm() {
        setIsLogin(!isLogin);
        setMessage('');
    }

    function handleSignUp() {
        setIsLogin(true);
        setMessage('Account created, you can now login.');
    }

    return (
        <div className="login-page-container">
            <div className="login-page-form-container">
                {message && <p className="login-page-message">{message}</p>}
                {isLogin ? <LoginForm /> : <SignUpForm onSignUp={handleSignUp} />}

                <span>
                    {isLogin ? 'Dont have an account? ' : 'Already have an account? '}
                    <button onClick={toggleForm}>{isLogin ? 'Sign Up' : 'Login'}</button>
                </span>
            </div>
            <div className="login-page-title">
                <img src="/logo.svg" alt="" />
                <h1>Mosaik</h1>
                <h2>A World Pieced by Perspectives</h2>
            </div>
        </div>
    );
}
