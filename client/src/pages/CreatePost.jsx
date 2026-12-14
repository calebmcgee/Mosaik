import './CreatePost.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';

export default function CreatePost() {
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const apiFetch = useApi();

    async function handleCreate(event) {
        event.preventDefault();
        setError('');

        try {
            const response = await apiFetch('/api/posts', {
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
            navigate('/profile');
        } catch {
            setError('Connection failed, try again.');
        }
    }

    return (
        <AppLayout>
            <form className="create-post-form" onSubmit={handleCreate}>
                <h1>Create Post</h1>

                <textarea
                    onChange={(event) => setContent(event.target.value)}
                    value={content}
                    name="content"
                    aria-label="Content"
                    placeholder="What's going on?"
                    maxLength="1000"
                />

                <div>
                    <p>{content.length}/1000</p>
                    <button type="submit">Post</button>
                </div>

                {error && <p className="error-message">{error}</p>}
            </form>
        </AppLayout>
    );
}
