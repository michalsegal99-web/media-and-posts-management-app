import SearchTodoContainer from "./search-todo-container";
import SelectTodoContainer from "./select-todo-container";
import AddTodo from "./add-todo";



function TodosActions({search, setSearch, searchCriterion, setSearchCriterion, setSelectCriterion, handleAdd}) {
    return (
        <div className="controls" style={{
            marginBottom: "20px", display: "flex", gap: "20px",
            alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "20px"
        }}>
            <SearchTodoContainer
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
            />

            <SelectTodoContainer setSelectCriterion={setSelectCriterion} />

            {/* כאן אנחנו מעבירים את הפונקציה המקומית handleAdd */}
            <AddTodo onAdd={handleAdd} />
        </div>
    )
}

export default TodosActions;
