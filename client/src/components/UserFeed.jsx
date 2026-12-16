import './UserFeed.css';
import UserCard from './UserCard';

export default function UserFeed({ users }) {
    const userList = users.map((user) => (
        <li key={user.id}>
            <UserCard user={user} />
        </li>
    ));
    return (
        <ul className="user-feed">
            {userList}
            <li className="user-feed-bottom">No Remaining Users</li>
        </ul>
    );
}
