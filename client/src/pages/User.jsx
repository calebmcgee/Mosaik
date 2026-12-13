import './User.css';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';
import Feed from '../components/Feed';

export default function User() {
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState([]);

    const apiFetch = useApi();
    const { userId } = useParams();

    useEffect(() => {
        async function getUser() {
            try {
                const response = await apiFetch(`/api/users/${userId}`);

                if (!response) return;

                if (!response.ok) {
                    throw new Error('Failed to fetch user');
                }

                const data = await response.json();

                setUser(data);
            } catch (err) {
                console.log(err);
            }
        }

        async function getUserPosts() {
            try {
                const response = await apiFetch(`/api/users/${userId}/posts`);

                if (!response) return;

                if (!response.ok) {
                    throw new Error('Failed to fetch posts');
                }

                const data = await response.json();

                setPosts(data);
            } catch (err) {
                console.log(err);
            }
        }
        getUser();
        getUserPosts();
    }, [apiFetch, userId]);

    return (
        <AppLayout>
            <div className="user">
                <div>
                    <img className="user-avatar" src={user.avatar} alt="PFP" />
                </div>
                <div>
                    <p>{user.first_name + 1}</p>
                    <p>{user.username}</p>
                    <div className="user-footer">
                        <p>{user.following_count} Following</p>
                        <p>{user.follower_count} Followers</p>
                    </div>
                </div>
            </div>
            <div className="user-navbar">Posts</div>
            <Feed posts={posts} />
        </AppLayout>
    );
}
