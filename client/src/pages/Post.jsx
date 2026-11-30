import './Post.css'
import AppLayout from '../layouts/AppLayout';
import useApi from '../hooks/useApi';
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import CommentFeed from '../components/CommentFeed';

export default function Post() {
    const [post, setPost] = useState([]);
    const [comments, setComments] = useState([]);

    const apiFetch = useApi();
    const { postId } = useParams();

    useEffect(() => {
        async function getPost() {
            try {
                const response = await apiFetch(`/api/posts/${postId}`);

                if (!response) return;

                if (!response.ok) {
                    throw new Error('Failed to fetch post');
                }

                const data = await response.json();
                console.log("POSTS:", data);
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
                console.log("COMMENTS:", data);
                setComments(data);
            } catch (err) {
                console.log(err);
            }
        }

        getPost();
        getComments();
    }, [apiFetch, postId]);

    return (
        <AppLayout>
            <div className="post">
                <div>
                    <img className="post-avatar" src={post.author_avatar} alt='PFP'/>
                </div>

                <div>
                    <div className="post-card-header">
                        <Link to={`/users/${post.author_id}`}>
                            {post.author_name}
                        </Link>
                        <p>-</p>
                        <p>{new Date(post.created_at).toLocaleDateString()}</p>
                    </div>

                    <div className="post-card-content">
                        <p>{post.content}</p>
                    </div>

                    <div className="post-card-footer">
                        <p>{"Likes: " + post.like_count}</p>
                        <p>{"Comments: " + post.comment_count}</p>
                    </div>
                </div>
            </div>

            <div className="post-comments">
                <div className="post-comments-navbar">
                    Comments
                </div>

                <CommentFeed comments={comments} />
            </div>
        </AppLayout>
    );
}