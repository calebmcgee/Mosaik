import './CommentForm.css';
import { useState } from 'react';
import useApi from '../hooks/useApi';

export default function CommentForm({ postId, onComment }) {
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const apiFetch = useApi();

    async function handleSubmit(event) {
        event.preventDefault();
        setError('');

        try {
            const response = await apiFetch(`/api/posts/${postId}/comments`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ content })
            });

            if (!response) return;

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }
            setContent('');
            onComment();
        } catch {
            setError('Connection failed, try again.');
        }
    }

    return (
        <form className="comment-form" onSubmit={handleSubmit}>
            <textarea
                onChange={(event) => setContent(event.target.value)}
                value={content}
                name="content"
                aria-label="Comment"
                placeholder="Write a comment"
                maxLength="500"
            />

            <div>
                <p>{content.length}/500</p>
                <button type="submit">Comment</button>
            </div>

            {error && <p className="error-message">{error}</p>}
        </form>
    );
}
