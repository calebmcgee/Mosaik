import './UserProfile.css';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';
import Feed from '../components/Feed';

export default function UserProfile() {
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState(null);

    const apiFetch = useApi();

    useEffect(() => {
        async function getMe() {
            try {
                const response = await apiFetch('/api/users/me');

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

        async function getMyPosts() {
            try {
                const response = await apiFetch('/api/users/me/posts');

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
        getMe();
        getMyPosts();
    }, [apiFetch]);

    function handleDelete(postId) {
        setPosts(posts.filter((post) => post.id !== postId));
    }

    return (
        <AppLayout>
            {user && (
                <div className="user-profile">
                    <div>
                        <img className="user-profile-avatar" src={user.avatar} alt="PFP" />
                    </div>
                    <div>
                        <h2>
                            {user.first_name} {user.last_name}
                        </h2>
                        <p className="user-profile-username">@{user.username}</p>
                        <div className="user-profile-footer">
                            <Link to={`/users/${user.id}/following`}>{user.following_count} Following</Link>
                            <Link to={`/users/${user.id}/followers`}>{user.follower_count} Followers</Link>
                        </div>
                    </div>
                </div>
            )}
            <div className="user-profile-navbar">Posts</div>
            <Feed posts={posts} onDelete={handleDelete} />
        </AppLayout>
    );
}
