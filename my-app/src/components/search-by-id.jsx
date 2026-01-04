// components/SearchById.jsx
function SearchById({ setSearch, search }) {
    return (
        <div className="search-box">
             <span>ID: </span>
            <input 
                type="number" 
                placeholder="Type ID..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}
export default SearchById;