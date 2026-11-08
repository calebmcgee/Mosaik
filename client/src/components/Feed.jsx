import './Feed.css'
import Post from './Post.jsx'
export default function Feed({ posts }){
    const postList = posts.map(post => <li key={post.id}><Post post={post}/></li>)
    return (
        <ul className='feed'>
            {postList}
            <li className='feed-bottom'>No Remaining Posts</li>
        </ul>
    )
}
