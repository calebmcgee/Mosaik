import './CommentCard.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useApi from '../hooks/useApi';

export default function CommentCard({ comment, onDelete }) {
    const [liked, setLiked] = useState(comment.liked);
    const [likeCount, setLikeCount] = useState(comment.like_count);
    const [error, setError] = useState('');

    const apiFetch = useApi();

    async function handleLike() {
        setError('');

        try {
            const response = await apiFetch(`/api/relations/comments/${comment.id}/toggleLike`, {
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

    async function handleDelete() {
        setError('');

        if (!window.confirm('Delete this comment?')) return;

        try {
            const response = await apiFetch(`/api/comments/${comment.id}`, {
                method: 'DELETE'
            });

            if (!response) return;

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            onDelete();
        } catch {
            setError('Connection failed, try again.');
        }
    }

    return (
        <div className="comment-card">
            <div>
                <img className="comment-card-avatar" src={comment.author_avatar} alt="PFP" />
            </div>

            <div>
                <div className="comment-card-header">
                    <Link to={`/users/${comment.author_id}`}>{comment.author_name}</Link>
                    <p>-</p>
                    <p>{new Date(comment.created_at).toLocaleDateString()}</p>
                </div>

                <div className="comment-card-content">
                    <p>{comment.content}</p>
                </div>

                <div className="comment-card-footer">
                    <button
                        className={liked ? 'card-button liked' : 'card-button'}
                        aria-label="Like"
                        aria-pressed={liked}
                        onClick={handleLike}
                    >
                        <i className={liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i> {likeCount}
                    </button>
                    {comment.is_author && (
                        <button className="card-button comment-card-delete" onClick={handleDelete}>
                            <i className="fa-solid fa-trash"></i> Delete
                        </button>
                    )}
                </div>
                {error && <p className="error-message">{error}</p>}
            </div>
        </div>
    );
}
