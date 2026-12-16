import './SiteHeader.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function SiteHeader() {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    function toggleTheme() {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.dataset.theme = newTheme;
    }

    return (
        <header className="site-header">
            <Link to="/home" className="site-header-logo">
                <img src="/logo.svg" alt="" />
                <h1>Mosaik</h1>
            </Link>

            <button className="card-button" onClick={toggleTheme}>
                <i className={theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun'}></i>{' '}
                {theme === 'light' ? 'Dark' : 'Light'}
            </button>
        </header>
    );
}
