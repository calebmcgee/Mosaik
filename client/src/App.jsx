import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import LoginPage from './pages/LoginPage.jsx'
import UserProfile from './pages/UserProfile.jsx'
import Users from './pages/Users.jsx'
import CreatePost from './pages/CreatePost.jsx'
import User from './pages/User.jsx'
import Post from './pages/Post.jsx'



export default function App() {

    return (
        <Routes>
            <Route path='/' element={<LoginPage />} />
            <Route path='/home' element={<Home />} />
            <Route path='/users' element={<Users />} />
            <Route path='/profile' element={<UserProfile />} />
            <Route path='/create' element={<CreatePost />} />
            <Route path='/users/:userId' element={<User />} />
            <Route path='/posts/:postId' element={<Post />} />
        </Routes>
    )
}
