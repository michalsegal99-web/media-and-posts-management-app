import Photo from "./photo";
import '../../../styles/albums/photos-list.css';

function PhotosList({ photos, onUpdate, onDelete }) {
    if (!photos || photos.length === 0) {
        return <p className="photos-list-empty">No photos in this album yet.</p>;
    }

    return (
        <div className="photos-list">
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