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

                if(!response.ok){
                    throw new Error('Failed to fetch posts');
                }

                const data = await response.json();

                setPosts(data);
            } catch(err) {
                console.log(err);
            }
        }
        getPosts();
    },[apiFetch]);
    

    return (
        <AppLayout>
            <Feed posts={posts}/>
        </AppLayout>
    )
}

