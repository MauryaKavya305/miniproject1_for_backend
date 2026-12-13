import React, {useState, useEffect} from "react";
import axios from "axios";

const Feed = () => {
    const [posts, setPosts] = useState([
        {
            id: "1",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6FFG69-Pz66ohucMJigCn81YSY3XdRv_u-VntAGXejQ&s=10",
            caption: "Caption for the post"
        }
    ]);

    useEffect(() => {
        // Fetch posts from the backend API and update the state
        // Example:
        // fetch('/api/posts')
        //   .then(response => response.json())
        //   .then(data => setPosts(data));
        axios.get("http://localhost:3000/posts")
        .then((response) => {
            //console.log(response.data);
            setPosts(response.data.posts);
        })
    }
, []);

  return (
    <section className="feed-section">
        {
            posts.length > 0 ? ( posts.map((post) => (
                <div key={post.id} className="post">
                    <img src={post.image} />
                    <p>{post.caption}</p>
                </div>
            ))
        ) : (
            <p>No posts available.</p>
        )
        }
        
    </section>
  );
}

export default Feed;