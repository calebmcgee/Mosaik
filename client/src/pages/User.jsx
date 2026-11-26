import './UserProfile.css'
import AppLayout from '../layouts/AppLayout';
import Feed from '../components/Feed';
import useApi from '../hooks/useApi';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function UserProfile() {
    const [posts, setPosts] = useState([]);
    const [user, setUser] = useState([]);

    const apiFetch = useApi();
    const { userId } = useParams();

    useEffect(()=>{
        async function getUser() {
            try {
                const response = await apiFetch(`/api/users/${userId}`);

                if(!response) return;

                if(!response.ok){
                    throw new Error('Failed to fetch user');
                }

                const data = await response.json();

                setUser(data);
            } catch(err) {
                console.log(err);
            }
        }
        
        async function getUserPosts() {
            try {
                const response = await apiFetch(`/api/users/${userId}/posts`);

                if(!response) return;

                if(!response.ok){
                    throw new Error('Failed to fetch posts');
                }

                const data = await response.json();

                setPosts(data);
            } catch(err) {
                console.log(err);
            }
        }
        getUser();
        getUserPosts();
    },[apiFetch, userId]);

    

    return (
        <AppLayout>
            <div className="user-profile">
                <div>
                    <img className="user-profile-avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeovjod_04Sdg1IteBevxVDjznQFdFP8YlU8znE2wjDQ&s=10" alt="PFP"></img>
                </div>
                <div>
                    <p>{user.first_name}</p>
                    <p>{user.username}</p>
                    <div className="user-profile-footer">
                        <p>{user.following_count} Following</p>
                        <p>{user.follower_count} Followers</p>
                    </div>
                </div>
            </div>
            <div className='user-profile-navbar'>
                Posts
            </div>
            <Feed posts={posts}/>
        </AppLayout>
    )
}
