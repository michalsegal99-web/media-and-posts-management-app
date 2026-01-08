import { useState } from "react";
import '../../styles/albums/add-album.css';

function AddAlbum({ onAdd }) {
    const [title, setTitle] = useState("");
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd(title);
        setTitle("");
        setIsOpen(false);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="add-album-button"
            >
                + Create New Album
            </button>
        );
    }

    return (
        <div className="add-album-form-container">
            <h3>New Album</h3>
            <form onSubmit={handleSubmit} className="add-album-form">
                <input
                    type="text"
                    placeholder="Album Title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="add-album-input"
                    autoFocus
                />
                <button type="submit" className="add-album-create-btn">Create</button>
                <button type="button" onClick={() => setIsOpen(false)} className="add-album-cancel-btn">Cancel</button>
            </form>
        </div>
    );
}

export default AddAlbum;