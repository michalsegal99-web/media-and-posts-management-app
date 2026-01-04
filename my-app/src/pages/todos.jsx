// src/pages/todos.jsx
import { useParams } from "react-router-dom";
import TodoList from "../components/todo/todos-list";
import SelectTodoContainer from "../components/todo/select-todo-container";
import SearchTodoContainer from "../components/todo/search-todo-container"; 
import AddTodo from "../components/todo/add-todo"; 

// הייבוא של ההוק החדש שלנו
import { useTodos } from "../hooks/useTodos";

function Todos() {
    const { userId } = useParams();
    
    // שימוש בהוק - מקבלים את כל המידע והפונקציות בשורה אחת
    const { 
        todos, 
        actions, 
        filterState 
    } = useTodos(userId);

    return (
        <div style={{ padding: "20px" }}>
            <h1>Todos Management (User {userId})</h1>
            
            <div className="controls" style={{ 
                marginBottom: "20px", display: "flex", gap: "20px", 
                alignItems: "center", flexWrap: "wrap", borderBottom: "1px solid #eee", paddingBottom: "20px"
            }}>
                <SearchTodoContainer 
                    search={filterState.search} 
                    setSearch={filterState.setSearch}
                    searchCriterion={filterState.searchCriterion}
                    setSearchCriterion={filterState.setSearchCriterion}
                />

                <SelectTodoContainer setSelectCriterion={filterState.setSelectCriterion} />

                {/* כאן משתמשים בפונקציה שהגיעה מתוך actions */}
                <AddTodo onAdd={actions.add} />
            </div>

            <TodoList 
                todos={todos} 
                deleteTodo={actions.remove}
                updateTodo={actions.update}
            />
        </div>
    );
}

export default Todos;