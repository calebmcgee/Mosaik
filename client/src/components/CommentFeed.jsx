import './CommentFeed.css';
import CommentCard from './CommentCard';

export default function CommentFeed({ comments, onDelete }) {
    const commentList = comments.map((comment) => (
        <li key={comment.id}>
            <CommentCard comment={comment} onDelete={onDelete} />
        </li>
    ));
    return (
        <ul className="comment-feed">
            {commentList}
            <li className="comment-feed-bottom">No Remaining Comments</li>
        </ul>
    );
}
