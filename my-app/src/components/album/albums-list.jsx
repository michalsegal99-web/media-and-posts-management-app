import Album from "./album";
import '../../styles/albums/albums-list.css';

function AlbumsList({ albums, onUpdateAlbum }) { // הוספנו prop
    if (!albums || albums.length === 0) return <p className="albums-list-empty">No albums.</p>;

    return (
        <div className="albums-list">
            {albums.map((album) => (
                <Album 
                    key={album.id} 
                    album={album} 
                    onUpdate={onUpdateAlbum} // העברה לילד
                />
            ))}
        </div>
    );
}

export default AlbumsList;