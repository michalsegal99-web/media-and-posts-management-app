// src/components/search/search-container.jsx
import { useState } from "react";
// וודאי שהנתיבים לקבצים הקטנים נכונים
import SearchByTitle from "./search-by-title";
import SearchById from "./search-by-id";

function SearchGeneralContainer({ search, setSearch, searchCriterion, setSearchCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelectCriterion = (criterion) => {
        setSearchCriterion(criterion);
        setSearch(""); // איפוס שדה החיפוש בעת מעבר
        setIsOpen(false);
    };

    return (
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            
            {/* כפתור הבחירה (Dropdown) */}
            <div style={{ position: "relative" }}>
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ 
                        padding: "5px 10px", 
                        cursor: "pointer",
                        backgroundColor: "#f3f4f6",
                        border: "1px solid #ccc",
                        borderRadius: "4px"
                    }}
                >
                    Search By: {searchCriterion.charAt(0).toUpperCase() + searchCriterion.slice(1)} ▼
                </button>

                {isOpen && (
                    <div style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        backgroundColor: "white",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                        zIndex: 10,
                        display: "flex",
                        flexDirection: "column",
                        width: "120px",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                    }}>
                        <button 
                            onClick={() => handleSelectCriterion('title')}
                            style={{ padding: "8px", border: "none", background: "white", cursor: "pointer", textAlign: "left" }}
                        >
                            Title
                        </button>
                        <button 
                            onClick={() => handleSelectCriterion('id')}
                            style={{ padding: "8px", border: "none", background: "white", cursor: "pointer", textAlign: "left", borderTop: "1px solid #eee" }}
                        >
                            ID
                        </button>
                        {/* הסרנו את Completed כי הוא לא רלוונטי לפוסטים ואלבומים */}
                    </div>
                )}
            </div>

            {/* הצגת שדה הקלט המתאים */}
            {searchCriterion === 'title' && <SearchByTitle search={search} setSearch={setSearch} />}
            {searchCriterion === 'id' && <SearchById search={search} setSearch={setSearch} />}
        </div>
    );
}

export default SearchGeneralContainer;