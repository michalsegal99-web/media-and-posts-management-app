// src/components/search/search-container.jsx
import { useState } from "react";
// וודאי שהנתיבים לקבצים הקטנים נכונים
import SearchByTitle from "./search-by-title";
import SearchById from "./search-by-id";
import '../../../styles/search-general-container.css';

function SearchGeneralContainer({ search, setSearch, searchCriterion, setSearchCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelectCriterion = (criterion) => {
        setSearchCriterion(criterion);
        setSearch(""); // איפוס שדה החיפוש בעת מעבר
        setIsOpen(false);
    };

    return (
        <div className="search-general-container">
            
            {/* כפתור הבחירה (Dropdown) */}
            <div className="search-general-dropdown-container">
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="search-general-dropdown-button"
                >
                    Search By: {searchCriterion.charAt(0).toUpperCase() + searchCriterion.slice(1)} ▼
                </button>

                {isOpen && (
                    <div className="search-general-dropdown-menu">
                        <button 
                            onClick={() => handleSelectCriterion('title')}
                            className="search-general-dropdown-option"
                        >
                            Title
                        </button>
                        <button 
                            onClick={() => handleSelectCriterion('id')}
                            className="search-general-dropdown-option"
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