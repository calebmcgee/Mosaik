import './Navbar.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'

function Navbar() {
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
                <li><a href="#" onClick={()=> setActive(1)} className={active == 1 ? 'active-navbar-link' : null}>Home</a></li>
                <li><a href="#" onClick={()=> setActive(2)} className={active == 2 ? 'active-navbar-link' : null}>Users</a></li>
                <li><a href="#" onClick={()=> setActive(3)} className={active == 3 ? 'active-navbar-link' : null}>Profile</a></li>
                <li><a href="#" onClick={()=> setActive(4)} className={active == 4 ? 'active-navbar-link' : null}>Create</a></li>
                <li><button onClick={handleLogout} className={active == 5 ? 'active-navbar-link' : null}>Logout</button></li>
                {error && <p className="error-message">{error}</p>}
            </ul> 
        </nav>
    )
}

export default Navbar;
