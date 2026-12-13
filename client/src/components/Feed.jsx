import './Feed.css';
import PostCard from './PostCard';

export default function Feed({ posts }) {
    const postList = posts.map((post) => (
        <li key={post.id}>
            <PostCard post={post} />
        </li>
    ));
    return (
        <ul className="feed">
            {postList}
            <li className="feed-bottom">No Remaining Posts</li>
        </ul>
    );
}
