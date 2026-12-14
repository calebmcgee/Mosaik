import './Post.css';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useApi from '../hooks/useApi';
import AppLayout from '../layouts/AppLayout';
import PostCard from '../components/PostCard';
import CommentForm from '../components/CommentForm';
import CommentFeed from '../components/CommentFeed';

export default function Post() {
    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [error, setError] = useState('');
    // Changing this number runs the useEffect again, which reloads the post and comments
    const [refresh, setRefresh] = useState(0);

    const navigate = useNavigate();
    const apiFetch = useApi();
    const { postId } = useParams();

    useEffect(() => {
        async function getPost() {
            try {
                const response = await apiFetch(`/api/posts/${postId}`);

                if (!response) return;

                const data = await response.json();

                if (!response.ok) {
                    setError(data.message);
                    return;
                }

                setPost(data);
            } catch (err) {
                console.log(err);
            }
        }

        async function getComments() {
            try {
                const response = await apiFetch(`/api/posts/${postId}/comments`);

                if (!response) return;

                if (!response.ok) {
                    throw new Error('Failed to fetch comments');
                }

                const data = await response.json();

                setComments(data);
            } catch (err) {
                console.log(err);
            }
        }

        getPost();
        getComments();
    }, [apiFetch, postId, refresh]);

    function handleRefresh() {
        setRefresh((count) => count + 1);
    }

    return (
        <AppLayout>
            {error && <p className="error-message">{error}</p>}

            {post && (
                <>
                    <PostCard key={post.id} post={post} onDelete={() => navigate('/home')} />

                    <div className="post-comments">
                        <div className="post-comments-navbar">Comments</div>

                        <CommentForm postId={postId} onComment={handleRefresh} />
                        <CommentFeed comments={comments} onDelete={handleRefresh} />
                    </div>
                </>
            )}
        </AppLayout>
    );
}
