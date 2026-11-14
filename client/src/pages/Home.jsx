//import { useState } from 'react'
import AppLayout from '../layouts/AppLayout'
import './Home.css'
import Feed from '../components/Feed'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
    const [posts, setPosts] = useState([]);
    const navigate = useNavigate();
    
    useEffect(()=>{
        async function getPosts() {
            try {
                const response = await fetch('/api/home/posts', {
                    credentials: 'include'
                });
                
                if (response.status === 401) {
                    navigate('/');
                    return null;
                }

                const data = await response.json();

                if (!response.ok){
                    throw new Error('Failed to fetch posts');
                }
                setPosts(data);
            } catch(err) {
                console.log(err);
            }
        }
        getPosts();
        console.log(posts);
    },[]);
    

    return (
        <AppLayout>
            <Feed posts={posts}/>
        </AppLayout>
    )
}

