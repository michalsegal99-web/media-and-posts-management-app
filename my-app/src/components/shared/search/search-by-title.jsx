// components/SearchByTitle.jsx
function SearchByTitle({ setSearch, search }) {
    return (
        <div className="search-box">
            <span>Title: </span>
            <input 
                type="text" 
                placeholder="Type title..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
}
export default SearchByTitle;