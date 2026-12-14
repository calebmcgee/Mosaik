import './Home.css';
import { useState, useEffect } from 'react';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';
import Feed from '../components/Feed';

export default function Home() {
    const [posts, setPosts] = useState([]);
    const apiFetch = useApi();

    useEffect(() => {
        async function getPosts() {
            try {
                const response = await apiFetch('/api/posts');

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
        getPosts();
    }, [apiFetch]);

    function handleDelete(postId) {
        setPosts(posts.filter((post) => post.id !== postId));
    }

    return (
        <AppLayout>
            <Feed posts={posts} onDelete={handleDelete} />
        </AppLayout>
    );
}
