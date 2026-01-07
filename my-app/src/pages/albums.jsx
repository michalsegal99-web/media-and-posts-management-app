import { useState, useEffect } from "react";
import { useUser } from "../context/user-context";
// הוספנו את updateAlbum לייבוא
import { getAlbumsByUser, addAlbum, updateAlbum } from "../api/albums";

import SearchContainer from "../components/shared/search/search-general-container";
import SelectContainer from "../components/shared/select/select-general-container";

import AlbumsList from "../components/album/albums-list";
import AddAlbum from "../components/album/add-album";

function Albums() {
    const { user } = useUser();
    const [albums, setAlbums] = useState([]);

    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');

    // 1. טעינת נתונים
    useEffect(() => {
        if (!user) return;

        getAlbumsByUser(user.id)
            .then(data => setAlbums(data))
            .catch(err => console.error("Failed to load albums", err));
    }, [user]);

    // 2. הוספת אלבום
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

    // 3. עדכון שם אלבום (הפונקציה החדשה)
    const handleUpdateAlbum = async (id, newTitle) => {
        try {
            const oldAlbum = albums.find(a => a.id === id);
            if (!oldAlbum) return;
            
            const updatedAlbum = { ...oldAlbum, title: newTitle };
            
            // שליחה לשרת
            await updateAlbum(id, updatedAlbum);

            // עדכון הסטייט
            setAlbums(prev => prev.map(a => a.id === id ? updatedAlbum : a));
        } catch (err) {
            console.error(err);
            alert("Failed to update album name");
        }
    };

    // 4. סינון ומיון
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
        <div style={{ padding: "20px" }}>
            <h1>My Albums</h1>

            <div style={{ display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap", alignItems: "center" }}>
                <SearchContainer 
                    search={search} setSearch={setSearch}
                    searchCriterion={searchCriterion} setSearchCriterion={setSearchCriterion}
                />
                <SelectContainer setSelectCriterion={setSelectCriterion} />
            </div>

            <AddAlbum onAdd={handleAdd} />

            <AlbumsList 
                albums={processedAlbums} 
                onUpdateAlbum={handleUpdateAlbum} // העברת הפונקציה החדשה למטה
            />
        </div>
    );
}

export default Albums;