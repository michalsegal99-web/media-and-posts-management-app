import SearchContainer from "../shared/search/search-general-container";
import SelectContainer from "../shared/select/select-general-container";
import AddAlbum from "./add-album";
import '../../styles/albums/albums-actions.css';

function AlbumsActions({search, setSearch, searchCriterion, setSearchCriterion, selectCriterion, setSelectCriterion, handleAdd}) {
    return (
        <div className="albums-actions">
            <SearchContainer
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
            />

            <SelectContainer 
                selectCriterion={selectCriterion}
                setSelectCriterion={setSelectCriterion} 
            />

            <AddAlbum onAdd={handleAdd} />
        </div>
    )
}

export default AlbumsActions;
