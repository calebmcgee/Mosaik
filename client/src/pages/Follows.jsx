import './Follows.css';
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';
import UserFeed from '../components/UserFeed';

// type is either 'followers' or 'following'
export default function Follows({ type }) {
    const [users, setUsers] = useState([]);

    const apiFetch = useApi();
    const { userId } = useParams();

    useEffect(() => {
        async function getFollows() {
            try {
                const response = await apiFetch(`/api/users/${userId}/${type}`);

                if (!response) return;

                if (!response.ok) {
                    throw new Error('Failed to fetch ' + type);
                }

                const data = await response.json();

                setUsers(data);
            } catch (err) {
                console.log(err);
            }
        }
        getFollows();
    }, [apiFetch, userId, type]);

    return (
        <AppLayout>
            <div className="follows-navbar">
                <Link to={`/users/${userId}`}>Back</Link>
                <p>{type === 'followers' ? 'Followers' : 'Following'}</p>
            </div>
            <UserFeed users={users} />
        </AppLayout>
    );
}
