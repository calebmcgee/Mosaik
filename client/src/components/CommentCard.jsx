import './CommentCard.css';
import { Link } from 'react-router-dom';

export default function CommentCard({ comment }) {
    return (
        <div className="comment-card">
            <div>
                <img className="comment-avatar" src={comment.author_avatar}/>
            </div>

            <div>
                <div className="comment-card-header">
                    <Link to={`/users/${comment.author_id}`}>
                        {comment.author_name}
                    </Link>
                    <p>-</p>
                    <p>{new Date(comment.created_at).toLocaleDateString()}</p>
                </div>

                <div className="comment-card-content">
                    <p>{comment.content}</p>
                </div>

                <div className="comment-card-footer">
                    <p>Likes: {comment.like_count}</p>
                </div>
            </div>
        </div>
    );
}