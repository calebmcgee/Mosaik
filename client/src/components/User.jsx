import './User.css'

export default function User({ user }) {
    return (
        <div className='user'>
            <div className='user-avatar'>
                <img className="post-avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeovjod_04Sdg1IteBevxVDjznQFdFP8YlU8znE2wjDQ&s=10" alt="PFP"></img>
            </div>
            <p>{user.username}</p>
            <p>Followers : {user.follower_count}</p>
        </div>
    )
}