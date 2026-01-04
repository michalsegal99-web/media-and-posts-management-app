// src/pages/todos.jsx
import { useParams } from "react-router-dom";
import TodoList from "../components/todos-list";
import SelectContainer from "../components/select-container";
import SearchContainer from "../components/search-container"; 
import AddTodo from "../components/add-todo"; 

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
                <SearchContainer 
                    search={filterState.search} 
                    setSearch={filterState.setSearch}
                    searchCriterion={filterState.searchCriterion}
                    setSearchCriterion={filterState.setSearchCriterion}
                />

                <SelectContainer setSelectCriterion={filterState.setSelectCriterion} />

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