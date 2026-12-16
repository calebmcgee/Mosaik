import './User.css';
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';
import Feed from '../components/Feed';

export default function User() {
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState(null);
    const [error, setError] = useState('');

    const apiFetch = useApi();
    const { userId } = useParams();

    useEffect(() => {
        async function getUser() {
            try {
                const response = await apiFetch(`/api/users/${userId}`);

                if (!response) return;

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message);
                    return;
                }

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

    async function handleFollow() {
        setError('');

        try {
            const response = await apiFetch(`/api/relations/users/${userId}/toggleFollow`, {
                method: 'POST'
            });

            if (!response) return;

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            setUser({
                ...user,
                is_following: data.following,
                follower_count: data.following ? user.follower_count + 1 : user.follower_count - 1
            });
        } catch {
            setError('Connection failed, try again.');
        }
    }

    function handleDelete(postId) {
        setPosts(posts.filter((post) => post.id !== postId));
    }

    return (
        <AppLayout>
            {error && <p className="error-message">{error}</p>}
            {user && (
                <div className="user">
                    <div>
                        <img className="user-avatar" src={user.avatar} alt="PFP" />
                    </div>
                    <div>
                        <h2>
                            {user.first_name} {user.last_name}
                        </h2>
                        <p className="user-username">@{user.username}</p>
                        <div className="user-footer">
                            <Link to={`/users/${user.id}/following`}>{user.following_count} Following</Link>
                            <Link to={`/users/${user.id}/followers`}>{user.follower_count} Followers</Link>
                        </div>
                    </div>
                    {!user.is_me && (
                        <button
                            className={user.is_following ? 'user-follow following' : 'user-follow'}
                            onClick={handleFollow}
                        >
                            {user.is_following ? 'Unfollow' : 'Follow'}
                        </button>
                    )}
                </div>
            )}
            <div className="user-navbar">Posts</div>
            <Feed posts={posts} onDelete={handleDelete} />
        </AppLayout>
    );
}
