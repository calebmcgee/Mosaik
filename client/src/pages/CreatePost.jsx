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
            const response = apiFetch('/api/profile/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ content })
            });

            if (!response) return;

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Failed to post');
                return;
            }
            navigate('/profile');
        } catch (err) {
            setError(err + 'Error, try again');
        }
    }
    return (
        <AppLayout>
            <form className="create-post-form" onSubmit={handleCreate}>
                <h1>Create Post</h1>

                <label htmlFor="content">
                    <input
                        onChange={(event) => setContent(event.target.value)}
                        type="text"
                        name="content"
                        id="content"
                    />
                </label>

                <div>
                    <p>{content.length}/1000</p>
                    <button type="submit">Post</button>
                </div>
            </form>
            {error ? error : null}
        </AppLayout>
    );
}
