import SearchTodoContainer from "./search-todo-container";
import SelectTodoContainer from "./select-todo-container";
import AddTodo from "./add-todo";
import '../../styles/todos/todos-actions.css';

function TodosActions({search, setSearch, searchCriterion, setSearchCriterion, selectCriterion, setSelectCriterion, handleAdd}) {
    return (
        <div className="todos-actions">
            <SearchTodoContainer
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
            />
            <SelectTodoContainer 
                selectCriterion={selectCriterion}
                setSelectCriterion={setSelectCriterion} 
            />
            <AddTodo onAdd={handleAdd} />
        </div>
    )
}

export default TodosActions;
