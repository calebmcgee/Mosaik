import './UserCard.css'
import { Link } from 'react-router-dom';
export default function UserCard({ user }) {
    return (
        <div className='user-card'>
            <img className="user-card-avatar" src={user.avatar} alt="PFP"></img>
            <Link to={`/users/${user.id}`}>{user.username}</Link>
            <p>Followers : {user.follower_count}</p>
        </div>
    )
}