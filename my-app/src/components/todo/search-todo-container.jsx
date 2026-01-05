// components/SearchTodoContainer.jsx
import { useState } from "react";
import SearchByTitle from "../shared/search/search-by-title";
import SearchById from "../shared/search/search-by-id";
import SearchByCompleted from "../shared/search/search-by-completed";

function SearchTodoContainer({ setSearch, search, searchCriterion, setSearchCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    // פונקציה לבחירת סוג החיפוש
    const handleSelectCriterion = (criterion) => {
        setSearchCriterion(criterion);
        setSearch(""); // מאפסים את החיפוש כשמחליפים סוג
        setIsOpen(false); // סוגרים את התפריט
    };

    return (
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            
            {/* אזור התפריט לבחירת סוג החיפוש */}
            <div style={{ position: "relative" }}>
                <button onClick={() => setIsOpen(!isOpen)}>
                    Search By: {searchCriterion} ▼
                </button>

                {isOpen && (
                    <div style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        backgroundColor: "white",
                        border: "1px solid #ccc",
                        zIndex: 10,
                        display: "flex",
                        flexDirection: "column",
                        width: "120px"
                    }}>
                        <button onClick={() => handleSelectCriterion('title')}>Title</button>
                        <button onClick={() => handleSelectCriterion('id')}>ID</button>
                        <button onClick={() => handleSelectCriterion('completed')}>Completed</button>
                    </div>
                )}
            </div>

            {/* כאן מוצגת הקומפוננטה המתאימה לפי מה שנבחר */}
            {searchCriterion === 'title' && <SearchByTitle search={search} setSearch={setSearch} />}
            {searchCriterion === 'id' && <SearchById search={search} setSearch={setSearch} />}
            {searchCriterion === 'completed' && <SearchByCompleted setSearch={setSearch} />}
        </div>
    );
}

export default SearchTodoContainer;