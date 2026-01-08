import { useState } from "react";
import '../../../styles/albums/add-photo.css';

function AddPhoto({ onAdd }) {
    const [title, setTitle] = useState("");
    const [url, setUrl] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !url.trim()) return;

        // בד"כ בשרת דמו משתמשים באותו URL גם לתמונה מלאה וגם ל-thumbnail
        onAdd({ title, url, thumbnailUrl: url });
        
        // איפוס
        setTitle("");
        setUrl("");
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button 
                onClick={() => setIsOpen(true)}
                className="add-photo-button"
            >
                + Add New Photo
            </button>
        );
    }

    return (
        <div className="add-photo-container">
            <h4 className="add-photo-title">Add Photo</h4>
            <form onSubmit={handleSubmit} className="add-photo-form">
                <input 
                    type="text" 
                    placeholder="Photo Title..." 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="add-photo-input"
                    autoFocus
                />
                <input 
                    type="url" 
                    placeholder="Image URL (http://...)" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="add-photo-input"
                />
                <div className="add-photo-buttons">
                    <button type="submit" className="add-photo-submit">Add</button>
                    <button type="button" onClick={() => setIsOpen(false)} className="add-photo-cancel">Cancel</button>
                </div>
            </form>
        </div>
    );
}

export default AddPhoto;