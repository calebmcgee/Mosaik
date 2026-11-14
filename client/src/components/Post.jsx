import './Post.css'

export default function Post({ post }){
    console.log(post);
    return (
            <div className="post">
                <div>
                    <img className="post-avatar" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeovjod_04Sdg1IteBevxVDjznQFdFP8YlU8znE2wjDQ&s=10" alt="PFP"></img>
                </div>
                <div>
                    <div className="post-header">
                        <p>{post.author_name}</p>
                        <p>-</p>
                        <p>{new Date(post.created_at).toLocaleDateString()}</p>
                    </div>
                    <div className="post-content">
                        <p>{post.content}</p>
                    </div>
                    <div className="post-footer">
                        <p>{"Likes: " + post.like_count}</p>
                        <p>{"Comments: " + post.comment_count}</p>
                    </div>
                </div>
            </div>
    )
}
