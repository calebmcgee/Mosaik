//import { useState } from 'react'
import AppLayout from '../layouts/AppLayout'
import './Home.css'
import Feed from '../components/Feed'
import { useState, useEffect } from 'react';
import useApi from '../hooks/useApi';

export default function Home() {
    const [posts, setPosts] = useState([]);
    const apiFetch = useApi();

    useEffect(()=>{
        async function getPosts() {
            try {
                const response = await apiFetch('/api/home/posts');

                if(!response) return;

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
    },[]);
    

    return (
        <AppLayout>
            <Feed posts={posts}/>
        </AppLayout>
    )
}

