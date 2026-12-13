import React, {useState} from "react";


const Feed = () => {
    const [posts, setPosts] = useState([
        {
            id: "1",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6FFG69-Pz66ohucMJigCn81YSY3XdRv_u-VntAGXejQ&s=10",
            caption: "Caption for the post"
        }
    ]);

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