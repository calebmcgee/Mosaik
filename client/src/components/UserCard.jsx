import './UserCard.css'
import { Link } from 'react-router-dom';
export default function UserCard({ user }) {
    return (
        <div className='user-card'>
            <img className="user-card-avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeovjod_04Sdg1IteBevxVDjznQFdFP8YlU8znE2wjDQ&s=10" alt="PFP"></img>
            <Link to={`/users/${user.id}`}>{user.username}</Link>
            <p>Followers : {user.follower_count}</p>
        </div>
    )
}