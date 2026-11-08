import './Users.css'
import AppLayout from '../layouts/AppLayout'
import UserFeed from '../components/UserFeed'

export default function Users() {
    const users = [
        {id:1, name: 'Max', followers: 230},
        {id:2, name: 'Reggie', followers: 4309},
        {id:3,name: 'Ray', followers: 400}
    ];
    return (
        <AppLayout>
            <form className='user-search-form'>
                <label htmlFor="userSearch">Search User</label>
                <input type="text" name="user-search" id="user-search"/>
            
                <button type="submit">Search</button>
            </form>
            <UserFeed users={users}/>
        </AppLayout>
    )
}