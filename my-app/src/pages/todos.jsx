import { useState, useEffect } from "react";
import { useUser } from "../context/user-context"; // 1. ייבוא הקונטקסט

// ייבוא קומפוננטות UI
import TodoList from "../components/todo/todos-list";
import AddTodo from "../components/todo/add-todo"; // הקומפוננטה ששלחת
import SearchTodoContainer from "../components/todo/search-todo-container";
import SelectTodoContainer from "../components/todo/select-todo-container";

// ייבוא פונקציות ה-API
import { getTodosByUser, addTodo, deleteTodo, updateTodo } from "../api/todos";

function Todos() {
    // 2. שליפת המשתמש מהקונטקסט
    const { user } = useUser();
    const userId = user ? user.id : null;

    // --- State ---
    const [todos, setTodos] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- 1. Load Data ---
    useEffect(() => {
        async function loadData() {
            if (!userId) return;

            setLoading(true);
            try {
                const data = await getTodosByUser(userId);
                setTodos(data);
                setError(null);
            } catch (err) {
                console.error("Error loading todos:", err);
                setError("Failed to load todos");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [userId]);

    // --- 2. Add Todo ---
    const handleAdd = async (newTitle) => {
        if (!userId) {
            alert("You must be logged in.");
            return;
        }

        const newTodoData = {
            userId: userId,
            title: newTitle,
            completed: false
        };

        try {
            const createdTodo = await addTodo(newTodoData);
            setTodos(prev => [createdTodo, ...prev]);
        } catch (err) {
            console.error("Error adding todo:", err);
            alert("Error adding todo");
        }
    };

    // --- 3. Remove Todo ---
    const handleRemove = async (id) => {
        try {
            await deleteTodo(id);
            setTodos(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error("Error deleting todo:", err);
            alert("Failed to delete todo");
        }
    };

    // --- 4. Update Todo ---
    const handleUpdate = async (id, updatedFields) => {
        try {
            const oldTodo = todos.find(t => t.id === id);
            if (!oldTodo) return;

            const newTodoData = { ...oldTodo, ...updatedFields };

            await updateTodo(id, newTodoData);
            setTodos(prev => prev.map(t => t.id === id ? newTodoData : t));
        } catch (err) {
            console.error("Error updating todo:", err);
            alert("Failed to update todo");
        }
    };

    // --- 5. Filter & Sort Logic ---
    const processedTodos = [...todos]
        .filter(todo => {
            if (!search) return true;
            const searchValue = search.toLowerCase();

            if (searchCriterion === 'title') {
                return todo.title.toLowerCase().includes(searchValue);
            }
            if (searchCriterion === 'id') {
                return todo.id.toString().includes(searchValue);
            }
            if (searchCriterion === 'completed') {
                return todo.completed.toString().toLowerCase().includes(searchValue);
            }
            return true;
        })
        .sort((a, b) => {
            if (selectCriterion === 'id') return a.id - b.id;
            if (selectCriterion === 'title') return a.title.localeCompare(b.title);
            if (selectCriterion === 'completed') return Number(a.completed) - Number(b.completed);
            return 0;
        });

    // --- Render ---
    return (
        <div style={{ padding: "20px" }}>
            <h1>Todos Management (User {userId})</h1>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* אזור הבקרה: חיפוש ומיון */}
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
            </div>

            {/* שימוש ישיר בקומפוננטה ששלחת */}
            <AddTodo onAdd={handleAdd} />

            {/* רשימת המשימות */}
            <TodoList
                todos={processedTodos}
                deleteTodo={handleRemove}
                updateTodo={handleUpdate}
            />
        </div>
    );
}

export default Todos;