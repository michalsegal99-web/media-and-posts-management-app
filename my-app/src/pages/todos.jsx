// src/pages/todos.jsx
import { useState, useEffect } from "react"; // הוספנו את ה-hooks של ריאקט ישירות
import { useParams } from "react-router-dom";

// ייבוא הקומפוננטות
import TodoList from "../components/todo/todos-list";
import SelectTodoContainer from "../components/todo/select-todo-container";
import SearchTodoContainer from "../components/todo/search-todo-container";
import AddTodo from "../components/todo/add-todo";
import Header from '../components/shared/header';
import TodosActions from "../components/todo/todos-actions";

// מייבאים את פונקציות ה-API ישירות לכאן במקום להוק
import { getTodosByUser, addTodo, deleteTodo, updateTodo } from "../api/todos";

function Todos() {
    const { userId } = useParams();

    // --- State Variables (הועתק מההוק) ---
    const [todos, setTodos] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // --- 1. Load Data (GET) ---
    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                if (userId) {
                    const data = await getTodosByUser(userId);
                    setTodos(data);
                    setError(null);
                }
            } catch (err) {
                console.error("Error loading todos:", err);
                setError("Failed to load todos");
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, [userId]);

    // --- 2. Add Todo (POST) ---
    const handleAdd = async (newTitle) => {
        const newTodoData = {
            userId: Number(userId),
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

    // --- 3. Remove Todo (DELETE) ---
    const handleRemove = async (id) => {
        try {
            await deleteTodo(id);
            setTodos(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error("Error deleting todo:", err);
            alert("Failed to delete todo");
        }
    };

    // --- 4. Update Todo (PUT) ---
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

    // --- Render (JSX) ---
    return (
        <div style={{ padding: "20px" }}>
            <Header />
            <h1>Todos Management (User {userId})</h1>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            <TodosActions
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
                setSelectCriterion={setSelectCriterion}
                handleAdd={handleAdd}
            />

            <TodoList
                todos={processedTodos}
                deleteTodo={handleRemove}
                updateTodo={handleUpdate}
            />
        </div>
    );
}

export default Todos;
