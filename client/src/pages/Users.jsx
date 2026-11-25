import './Users.css'
import AppLayout from '../layouts/AppLayout'
import UserFeed from '../components/UserFeed'
import useApi from '../hooks/useApi';
import { useState, useEffect } from 'react';

export default function Users() {
    const [users, setUsers] = useState([]);
    const apiFetch = useApi();

    useEffect(()=>{
        async function getUsers() {
            try {
                const response = await apiFetch('/api/users');

                if(!response) return;

                if(!response.ok){
                    throw new Error('Failed to fetch users');
                }

                const data = await response.json();

                setUsers(data);
            } catch(err) {
                console.log(err);
            }
        }
        getUsers();
    },[apiFetch]);
    
    return (
        <AppLayout>
            <form className='user-search-form'>
                <label htmlFor="user-search">Search User</label>
                <input type="text" name="user-search" id="user-search"/>
            
                <button type="submit">Search</button>
            </form>
            <UserFeed users={users}/>
        </AppLayout>
    )
}