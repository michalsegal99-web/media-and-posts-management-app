import { useState, useEffect } from "react";
import { useUser } from "../context/user-context";
import { getAlbumsByUser, addAlbum, updateAlbum } from "../api/albums";

import AlbumsActions from "../components/album/albums-actions";
import AlbumsList from "../components/album/albums-list";
import '../styles/albums/albums.css';

function Albums() {
    const { user } = useUser();
    const [albums, setAlbums] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');

    useEffect(() => {
        if (!user) return;

        getAlbumsByUser(user.id)
            .then(data => setAlbums(data))
            .catch(err => console.error("Failed to load albums", err));
    }, [user]);

    const handleAdd = async (title) => {
        if (!user) return;
        
        const newAlbumData = {
            userId: user.id,
            title: title
        };

        try {
            const createdAlbum = await addAlbum(newAlbumData);
            setAlbums(prev => [createdAlbum, ...prev]);
        } catch (err) {
            alert("Error creating album");
            console.error(err);
        }
    };

    const handleUpdateAlbum = async (id, newTitle) => {
        try {
            const oldAlbum = albums.find(a => a.id === id);
            if (!oldAlbum) return;
            
            const updatedAlbum = { ...oldAlbum, title: newTitle };

            await updateAlbum(id, updatedAlbum);

            setAlbums(prev => prev.map(a => a.id === id ? updatedAlbum : a));
        } catch (err) {
            console.error(err);
            alert("Failed to update album name");
        }
    };

    const processedAlbums = [...albums]
        .filter(album => {
            if (!search) return true;
            const val = search.toLowerCase();
            if (searchCriterion === 'title') return album.title.toLowerCase().includes(val);
            if (searchCriterion === 'id') return album.id.toString().includes(val);
            return true;
        })
        .sort((a, b) => {
            if (selectCriterion === 'id') return a.id - b.id;
            if (selectCriterion === 'title') return a.title.localeCompare(b.title);
            return 0;
        });

    return (
        <div className="albums-container">
            <h1 className="albums-header">My Albums</h1>

            <AlbumsActions 
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
                selectCriterion={selectCriterion}
                setSelectCriterion={setSelectCriterion} 
                onAdd={handleAdd}   
            />

            <AlbumsList
                albums={processedAlbums}
                onUpdateAlbum={handleUpdateAlbum}
            />
        </div>
    );
}

export default Albums;