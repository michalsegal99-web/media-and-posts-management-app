import EditableField from "../../shared/editable-field";
import '../../../styles/albums/photo.css'; 

function Photo({ photo, onUpdate, onDelete }) {
    
    const handleFieldUpdate = (field, value) => {
        onUpdate(photo.id, { [field]: value });
    };

    return (
        <div className="photo">
            
            {/* תמונה */}
            <div className="photo-image-container">
                <img 
                    src={photo.thumbnailUrl} 
                    alt={photo.title} 
                    className="photo-image"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150?text=No+Image"; }} 
                />
            </div>

            <div className="photo-content">
                
                {/* עריכת כותרת */}
                <div className="photo-field">
                    <span className="photo-field-label">Title:</span>
                    <EditableField 
                        value={photo.title} 
                        onSave={(val) => handleFieldUpdate('title', val)} 
                    />
                </div>

                {/* עריכת URL */}
                <div className="photo-url-field">
                    <span className="photo-field-label">Image URL:</span>
                    <EditableField 
                        value={photo.thumbnailUrl} 
                        onSave={(val) => handleFieldUpdate('thumbnailUrl', val)} 
                    />
                </div>

                <button 
                    onClick={() => onDelete(photo.id)}
                    className="photo-delete-btn"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default Photo;