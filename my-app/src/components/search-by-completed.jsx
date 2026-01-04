// components/SearchByCompleted.jsx
function SearchByCompleted({ setSearch }) {
    return (
        <div className="search-box">
             <span>Status: </span>
            <select onChange={(e) => setSearch(e.target.value)}>
                <option value="">All</option>
                <option value="true">Completed</option>
                <option value="false">Not Completed</option>
            </select>
        </div>
    );
}
export default SearchByCompleted;