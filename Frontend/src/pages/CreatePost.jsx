import React from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

const CreatePost = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);
        axios.post("http://localhost:3000/create-post", formData)
        .then((response) => {
            console.log(response.data);
            navigate("/feed");
        })
        .catch((error) => {
            console.error(error);
        })
    }

  return (
    <section className="create-post-section">
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" placeholder="Title" name="image" accept="image/*" />
        <input type="text" placeholder="Caption" name="caption" required />
        <button type="submit">Create Post</button>
      </form>
    </section>
  );
};

export default CreatePost;