import CommentCard from './CommentCard';

export default function CommentFeed({ comments }) {
    const commentList = comments.map(comment => (<CommentCard key={comment.id} comment={comment} />));
    return (
        <div className="comment-feed">
            {commentList}
        </div>
    );
}