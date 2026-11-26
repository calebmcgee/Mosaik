import './PostCard.css'
import { Link } from 'react-router-dom'

export default function PostCard({ post }){
    return (
            <div className="post-card">
                <div>
                    <img className="post-card-avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeovjod_04Sdg1IteBevxVDjznQFdFP8YlU8znE2wjDQ&s=10" alt="PFP"></img>
                </div>
                <div>
                    <div className="post-card-header">
                        <Link to={`/users/${post.author_id}`}>{post.author_name}</Link>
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
