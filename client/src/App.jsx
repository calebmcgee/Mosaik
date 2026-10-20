import { useState } from 'react';
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import LoginPage from './pages/LoginPage.jsx'
import UserProfile from './pages/UserProfile.jsx';

function App() {

    return (
        <Routes>
            <Route path='/' element={<LoginPage />} />
            <Route path='/home' element={<Home />} />
            <Route path='/userProfile' element={<UserProfile />} />
        </Routes>
    )
}

export default App;