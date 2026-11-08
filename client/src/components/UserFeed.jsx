import './UserFeed.css'
import User from './User'

export default function UserFeed({ users }){
    const userList = users.map((user)=> <li key={user.id}><User user={user}/></li>)
    return (
        <ul className='user-feed'>
            { userList }
        </ul>
    )
}

