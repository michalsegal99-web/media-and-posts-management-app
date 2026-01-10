import { useState } from "react";
import '../../../styles/posts/add-comment.css';

function AddComment({ onAdd }) {
    const [title, setTitle] = useState(""); 
    const [body, setBody] = useState("");

    const handleClick = () => {
        if (!title.trim() || !body.trim()) return;
        
        onAdd(title, body);

        setTitle("");
        setBody("");
    };

    return (
        <div className="add-comment-container">
            <h4>Add a Comment</h4>
            
            <input 
                type="text" 
                placeholder="Subject / Title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="add-comment-input title-input"
            />

            <textarea 
                placeholder="Write your comment here..." 
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="add-comment-input body-input"
                rows="3"
            />

            <button 
                onClick={handleClick}
                disabled={!title.trim() || !body.trim()} 
                className="add-comment-button"
            >
                Post Comment
            </button>
        </div>
    );
}

export default AddComment;