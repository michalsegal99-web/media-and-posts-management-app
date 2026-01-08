import SearchTodoContainer from "./search-todo-container";
import SelectTodoContainer from "./select-todo-container";
import AddTodo from "./add-todo";
import '../../styles/todos/todos-actions.css';



function TodosActions({search, setSearch, searchCriterion, setSearchCriterion, setSelectCriterion, handleAdd}) {
    return (
        <div className="todos-actions">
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
