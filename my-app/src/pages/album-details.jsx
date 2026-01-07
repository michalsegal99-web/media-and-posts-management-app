import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getPhotosByAlbum, addPhoto, deletePhoto, updatePhoto } from "../api/albums";

// ודאי שהנתיבים תואמים לתיקיות שלך
import PhotosList from "../components/album/photo/photos-list";
import AddPhoto from "../components/album/photo/add-photo";

function AlbumDetails() {
    const { albumId } = useParams();
    
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Pagination
    const [page, setPage] = useState(0); 
    const LIMIT = 10; 
    const [hasMore, setHasMore] = useState(true);

    // 1. טעינת תמונות
    useEffect(() => {
        async function loadPhotos() {
            setLoading(true);
            try {
                const start = page * LIMIT;
                const newPhotos = await getPhotosByAlbum(albumId, start, LIMIT);

                if (newPhotos.length < LIMIT) {
                    setHasMore(false);
                }

                if (page === 0) {
                    setPhotos(newPhotos);
                } else {
                    setPhotos(prev => [...prev, ...newPhotos]);
                }
            } catch (err) {
                console.error("Error loading photos:", err);
            } finally {
                setLoading(false);
            }
        }

        loadPhotos();
    }, [albumId, page]);

    // 2. הוספה
    const handleAdd = async ({ title, url, thumbnailUrl }) => {
        const newPhotoData = {
            albumId: Number(albumId),
            title,
            url,
            thumbnailUrl
        };

        try {
            const createdPhoto = await addPhoto(newPhotoData);
            setPhotos(prev => [createdPhoto, ...prev]);
        } catch (err) {
            alert("Error adding photo");
            console.error(err);
        }
    };

    // 3. מחיקה
    const handleDelete = async (photoId) => {
        if (!window.confirm("Are you sure you want to delete this photo?")) return;

        try {
            await deletePhoto(photoId);
            setPhotos(prev => prev.filter(p => p.id !== photoId));
        } catch (err) {
            alert("Error deleting photo");
        }
    };

    // 4. עדכון (כעת תומך בשינוי כל שדה)
    const handleUpdate = async (photoId, updatedFields) => {
        // updatedFields מגיע בתור: { title: "..." } או { thumbnailUrl: "..." }
        
        const oldPhoto = photos.find(p => p.id === photoId);
        if (!oldPhoto) return;

        // יצירת אובייקט מעודכן
        const updatedData = { ...oldPhoto, ...updatedFields };

        // אם עדכנו את ה-Thumbnail, נעדכן גם את ה-URL הראשי (לצורך העקביות)
        if (updatedFields.thumbnailUrl) {
            updatedData.url = updatedFields.thumbnailUrl;
        }

        try {
            await updatePhoto(photoId, updatedData);
            setPhotos(prev => prev.map(p => p.id === photoId ? updatedData : p));
        } catch (err) {
            console.error(err);
            alert("Error updating photo");
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <div style={{ marginBottom: "20px" }}>
                <Link 
                    to=".." 
                    relative="path"
                    style={{ textDecoration: "none", color: "#3b82f6", fontWeight: "bold" }}
                >
                    ← Back to Albums
                </Link>
            </div>

            <h2>Album #{albumId} - Photos</h2>

            <AddPhoto onAdd={handleAdd} />

            <PhotosList 
                photos={photos} 
                onDelete={handleDelete} 
                onUpdate={handleUpdate} // הפונקציה המעודכנת
            />

            <div style={{ textAlign: "center", marginTop: "30px", marginBottom: "50px" }}>
                {loading && <p>Loading photos...</p>}
                
                {!loading && hasMore && (
                    <button 
                        onClick={() => setPage(prev => prev + 1)}
                        style={{ 
                            padding: "10px 30px", fontSize: "1rem", 
                            backgroundColor: "#f3f4f6", border: "1px solid #ccc", 
                            borderRadius: "5px", cursor: "pointer" 
                        }}
                    >
                        Load More Photos...
                    </button>
                )}

                {!loading && !hasMore && photos.length > 0 && (
                    <p style={{ color: "gray" }}>You have reached the end of the album.</p>
                )}
            </div>
        </div>
    );
}

export default AlbumDetails;