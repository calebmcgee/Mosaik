import './LoginPage.css';
import { useState } from 'react';
import LoginForm from '../components/LoginForm';
import SignUpForm from '../components/SignUpForm';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);

    function toggleForm() {
        setIsLogin(!isLogin);
    }
    return (
        <div className="login-page-container">
            <div className="login-page-form-container">
                {isLogin ? <LoginForm /> : <SignUpForm />}

                <span>
                    {isLogin ? 'Dont have an account? ' : 'Already have an account? '}
                    <button onClick={toggleForm}>{isLogin ? 'Sign Up' : 'Login'}</button>
                </span>
            </div>
            <div>
                <h1>Mosaik</h1>
                <h2>A World Pieced by Perspectives</h2>
            </div>
        </div>
    );
}
