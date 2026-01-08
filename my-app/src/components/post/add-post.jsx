import { useState } from "react";
import '../../styles/posts/add-post.css';

function AddPost({ onAdd }) {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) {
            alert("Please fill in both title and body.");
            return;
        }
        onAdd(title, body);
        setTitle("");
        setBody("");
        setIsFormOpen(false);
    };

    const handleCancel = () => {
        setTitle("");
        setBody("");
        setIsFormOpen(false);
    };

    if (!isFormOpen) {
        return (
            <button 
                onClick={() => setIsFormOpen(true)}
                className="add-post-button"
            >
                + Add New Post
            </button>
        );
    }

    return (
        <div className="add-post-container">
            <h3 className="add-post-title">Create New Post</h3>
            <form onSubmit={handleSubmit} className="add-post-form">
                <input 
                    type="text" placeholder="Post Title..." value={title} onChange={(e) => setTitle(e.target.value)}
                    className="add-post-input" autoFocus
                />
                <textarea 
                    placeholder="What's on your mind?" value={body} onChange={(e) => setBody(e.target.value)} rows={4}
                    className="add-post-textarea"
                />
                <div className="add-post-buttons">
                    <button type="submit" className="add-post-submit">Publish</button>
                    <button type="button" onClick={handleCancel} className="add-post-cancel">Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default AddPost;