// components/SearchTodoContainer.jsx
import { useState } from "react";
import SearchByTitle from "../shared/search/search-by-title";
import SearchById from "../shared/search/search-by-id";
import SearchByCompleted from "../shared/search/search-by-completed";
import '../../styles/todos/search-todo.css';

function SearchTodoContainer({ setSearch, search, searchCriterion, setSearchCriterion }) {
    const [isOpen, setIsOpen] = useState(false);

    // פונקציה לבחירת סוג החיפוש
    const handleSelectCriterion = (criterion) => {
        setSearchCriterion(criterion);
        setSearch(""); // מאפסים את החיפוש כשמחליפים סוג
        setIsOpen(false); // סוגרים את התפריט
    };

    return (
        <div className="search-todo-container">

            {/* אזור התפריט לבחירת סוג החיפוש */}
            <div className="search-todo-dropdown">
                <button onClick={() => setIsOpen(!isOpen)}>
                    Search By: {searchCriterion} ▼
                </button>

                {isOpen && (
                    <div className="search-todo-menu">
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