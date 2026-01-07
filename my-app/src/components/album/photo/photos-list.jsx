import Photo from "./photo";

function PhotosList({ photos, onUpdate, onDelete }) {
    if (!photos || photos.length === 0) {
        return <p style={{ textAlign: "center", color: "gray", marginTop: "20px" }}>No photos in this album yet.</p>;
    }

    return (
        <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", // רספונסיבי
            gap: "15px",
            marginBottom: "20px"
        }}>
            {photos.map(photo => (
                <Photo
                    key={photo.id} 
                    photo={photo} 
                    onUpdate={onUpdate} 
                    onDelete={onDelete} 
                />
            ))}
        </div>
    );
}

export default PhotosList;