import EditableField from "../../shared/editable-field"; 

function Photo({ photo, onUpdate, onDelete }) {
    
    // פונקציית עזר לעדכון שדות שונים
    const handleFieldUpdate = (field, value) => {
        // אנחנו בונים אובייקט חדש ושולחים אותו לאבא
        // האבא (AlbumDetails) מצפה לקבל (id, updatedFields) או דומה
        // לפי הקוד הקודם: onUpdate(id, newTitle). נצטרך לשנות את זה קצת.
        
        // נניח ש-onUpdate מקבל (id, key, value) או (id, fullObject)
        // הדרך הכי פשוטה בלי לשנות את כל העולם:
        onUpdate(photo.id, { [field]: value });
    };

    return (
        <div style={{ border: "1px solid #e5e7eb", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", display: "flex", flexDirection: "column" }}>
            
            {/* תמונה */}
            <div style={{ height: "150px", overflow: "hidden", backgroundColor: "#eee" }}>
                <img 
                    src={photo.thumbnailUrl} 
                    alt={photo.title} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/150?text=No+Image"; }} 
                />
            </div>

            <div style={{ padding: "10px", flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
                
                {/* 1. עריכת כותרת */}
                <div style={{ fontSize: "0.9rem" }}>
                    <span style={{fontWeight: "bold", display:"block", fontSize:"0.7rem", color: "#888"}}>Title:</span>
                    <EditableField 
                        value={photo.title} 
                        onSave={(val) => handleFieldUpdate('title', val)} 
                    />
                </div>

                {/* 2. עריכת URL */}
                <div style={{ fontSize: "0.8rem", wordBreak: "break-all" }}>
                    <span style={{fontWeight: "bold", display:"block", fontSize:"0.7rem", color: "#888"}}>Image URL:</span>
                    <EditableField 
                        value={photo.thumbnailUrl} 
                        onSave={(val) => handleFieldUpdate('thumbnailUrl', val)} 
                    />
                </div>

                <button 
                    onClick={() => onDelete(photo.id)}
                    style={{ backgroundColor: "#fee2e2", color: "#ef4444", border: "none", padding: "5px", borderRadius: "4px", cursor: "pointer", marginTop: "auto" }}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default Photo;