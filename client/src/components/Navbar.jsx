import './Navbar.css'
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'

export default function Navbar() {
    const [active, setActive] = useState(1);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    async function handleLogout(){
        setActive(5);
        setError('');

        try {
            const response = await fetch('/api/logout', {
                method: 'POST',
                credentials : 'include',
            })
            if(!response.ok){
                setError('Logout Failed');
                return;
            }
            navigate('/');
        } catch { 
            setError('Connection Failed')
        }
    }

    return (
        <nav className="navbar">
            <ul>
                <li><Link to='/home' onClick={()=> setActive(1)} className={active == 1 ? 'active-navbar-link' : null}>Home</Link></li>
                <li><Link to='/users' onClick={()=> setActive(2)} className={active == 2 ? 'active-navbar-link' : null}>Users</Link></li>
                <li><Link to='/profile' onClick={()=> setActive(3)} className={active == 3 ? 'active-navbar-link' : null}>Profile</Link></li>
                <li><Link to='/create' onClick={()=> setActive(4)} className={active == 4 ? 'active-navbar-link' : null}>Create</Link></li>
                <li><button onClick={handleLogout} className={active == 5 ? 'active-navbar-link' : null}>Logout</button></li>
                {error && <p className="error-message">{error}</p>}
            </ul> 
        </nav>
    )
}

