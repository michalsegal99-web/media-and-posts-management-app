import SearchContainer from "../shared/search/search-general-container";
import SelectContainer from "../shared/select/select-general-container";
import AddPost from "./add-post";
import '../../styles/posts/posts-actions.css';

function PostsActions({search, setSearch, searchCriterion, setSearchCriterion, selectCriterion, setSelectCriterion, handleAdd}) {
    return (
        <div className="posts-actions">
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

            <AddPost onAdd={handleAdd} />
        </div>
    )
}

export default PostsActions;
