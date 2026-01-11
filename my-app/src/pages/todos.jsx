import { useState, useEffect } from "react";
import { useUser } from "../context/user-context";

import TodoList from "../components/todo/todos-list";
import TodosActions from "../components/todo/todos-actions";

import { getTodosByUser, addTodo, deleteTodo, updateTodo } from "../api/todos";
import '../styles/todos/todos.css';

function Todos() {
    const { user } = useUser();
    const userId = user ? user.id : null;

    const [todos, setTodos] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title');
    const [selectCriterion, setSelectCriterion] = useState('id');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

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

    const handleRemove = async (id) => {
        if (!window.confirm("Are you sure you want to delete this todo?")) return;
        try {
            await deleteTodo(id);
            setTodos(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error("Error deleting todo:", err);
            alert("Failed to delete todo");
        }
    };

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

    return (
        <div className="todos-page">
            <h1>Todos Management (User {userId})</h1>

            {loading && <p className="todos-loading">Loading...</p>}
            {error && <p className="todos-error">{error}</p>}

            <TodosActions
                search={search}
                setSearch={setSearch}
                searchCriterion={searchCriterion}
                setSearchCriterion={setSearchCriterion}
                selectCriterion={selectCriterion}
                setSelectCriterion={setSelectCriterion} 
                onAdd={handleAdd}
            />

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