import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import LoginPage from './pages/LoginPage';
import UserProfile from './pages/UserProfile';
import Users from './pages/Users';
import CreatePost from './pages/CreatePost';
import User from './pages/User';
import Post from './pages/Post';
import Follows from './pages/Follows';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/create" element={<CreatePost />} />
            <Route path="/users/:userId" element={<User />} />
            <Route path="/users/:userId/followers" element={<Follows type="followers" />} />
            <Route path="/users/:userId/following" element={<Follows type="following" />} />
            <Route path="/posts/:postId" element={<Post />} />
        </Routes>
    );
}
