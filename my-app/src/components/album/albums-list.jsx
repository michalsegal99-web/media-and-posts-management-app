import Album from "./album";

function AlbumsList({ albums, onUpdateAlbum }) { // הוספנו prop
    if (!albums || albums.length === 0) return <p>No albums.</p>;

    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px" }}>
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