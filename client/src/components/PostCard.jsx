import './PostCard.css'
import { Link, useNavigate } from 'react-router-dom'

export default function PostCard({ post }){
    const navigate = useNavigate();

    function handleClick() {
        navigate(`/posts/${post.id}`)
    }
    return (
            <div className="post-card" onClick={handleClick}>
                <div>
                    <img className="post-card-avatar" src={post.author_avatar} alt="PFP"></img>
                </div>
                <div>
                    <div className="post-card-header">
                        <Link to={`/users/${post.author_id}`} onClick={(e) => e.stopPropagation()}>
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
    )
}
