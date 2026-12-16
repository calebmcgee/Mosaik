import './PostCard.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useApi from '../hooks/useApi';

export default function PostCard({ post, onDelete }) {
    const [liked, setLiked] = useState(post.liked);
    const [likeCount, setLikeCount] = useState(post.like_count);
    const [error, setError] = useState('');

    const navigate = useNavigate();
    const apiFetch = useApi();

    function handleClick() {
        navigate(`/posts/${post.id}`);
    }

    async function handleLike(event) {
        event.stopPropagation();
        setError('');

        try {
            const response = await apiFetch(`/api/relations/posts/${post.id}/toggleLike`, {
                method: 'POST'
            });

            if (!response) return;

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            setLiked(data.liked);
            setLikeCount((count) => (data.liked ? count + 1 : count - 1));
        } catch {
            setError('Connection failed, try again.');
        }
    }

    async function handleDelete(event) {
        event.stopPropagation();
        setError('');

        if (!window.confirm('Delete this post?')) return;

        try {
            const response = await apiFetch(`/api/posts/${post.id}`, {
                method: 'DELETE'
            });

            if (!response) return;

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            onDelete(post.id);
        } catch {
            setError('Connection failed, try again.');
        }
    }

    return (
        <div className="post-card" onClick={handleClick}>
            <div>
                <img className="post-card-avatar" src={post.author_avatar} alt="PFP" />
            </div>
            <div>
                <div className="post-card-header">
                    <Link to={`/users/${post.author_id}`} onClick={(event) => event.stopPropagation()}>
                        {post.author_name}
                    </Link>
                    <p>-</p>
                    <p>{new Date(post.created_at).toLocaleDateString()}</p>
                </div>
                <div className="post-card-content">
                    <p>{post.content}</p>
                </div>
                <div className="post-card-footer">
                    <button
                        className={liked ? 'card-button liked' : 'card-button'}
                        aria-label="Like"
                        aria-pressed={liked}
                        onClick={handleLike}
                    >
                        <i className={liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i> {likeCount}
                    </button>
                    <p aria-label={post.comment_count + ' comments'}>
                        <i className="fa-regular fa-comment"></i> {post.comment_count}
                    </p>
                    {post.is_author && (
                        <button className="card-button post-card-delete" onClick={handleDelete}>
                            <i className="fa-solid fa-trash"></i> Delete
                        </button>
                    )}
                </div>
                {error && <p className="error-message">{error}</p>}
            </div>
        </div>
    );
}
