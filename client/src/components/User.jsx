import './User.css'

export default function User({ user }) {
    console.log(user);
    return (
        <div className='user'>
            <div className='user-avatar'>
                <img className="post-avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeovjod_04Sdg1IteBevxVDjznQFdFP8YlU8znE2wjDQ&s=10" alt="PFP"></img>
            </div>
            <p>{user.name}</p>
            <p>Followers : {user.followers}</p>
        </div>
    )
}