import SearchContainer from "../shared/search/search-general-container";
import SelectContainer from "../shared/select/select-general-container";
import AddPost from "./add-post";

function PostsActions({search, setSearch, searchCriterion, setSearchCriterion, setSelectCriterion, handleAdd}) {
    return (
        <div className="controls" style={{
            marginBottom: "20px", display: "flex", gap: "20px",
            alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "20px"
        }}>
            {/* שימוש בקומפוננטת החיפוש הגנרית (ID / Title) */}
            <SearchContainer
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
            />

            {/* שימוש בקומפוננטת המיון הגנרית (ID / Title) */}
            <SelectContainer setSelectCriterion={setSelectCriterion} />

            {/* כפתור הוספה - משתמש בפונקציה המקומית handleAdd */}
            <AddPost onAdd={handleAdd} />
        </div>
    )
}

export default PostsActions;
