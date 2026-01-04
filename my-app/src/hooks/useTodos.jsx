// src/hooks/useTodos.js
import { useState, useEffect } from "react";
import { getTodosByUser, addTodo, deleteTodo, updateTodo } from "../api/todos";

export function useTodos(userId) {
    // --- State Variables ---
    const [todos, setTodos] = useState([]);
    const [search, setSearch] = useState("");
    const [searchCriterion, setSearchCriterion] = useState('title'); // ברירת מחדל: לפי כותרת
    const [selectCriterion, setSelectCriterion] = useState('id');    // ברירת מחדל: לפי ID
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
                    setError(null); // איפוס שגיאות אם הטעינה הצליחה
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
    const add = async (newTitle) => {
        const newTodoData = {
            userId: Number(userId),
            title: newTitle,
            completed: false
        };

        try {
            // שליחה לשרת וקבלת האובייקט החדש (כולל ID)
            const createdTodo = await addTodo(newTodoData);
            
            // עדכון ה-State המקומי (הוספה לראש הרשימה)
            setTodos(prev => [createdTodo, ...prev]);
        } catch (err) {
            console.error("Error adding todo:", err);
            alert("Error adding todo");
        }
    };

    // --- 3. Remove Todo (DELETE) ---
    const remove = async (id) => {
        try {
            // מחיקה מהשרת
            await deleteTodo(id);

            // עדכון ה-State המקומי רק אם השרת אישר
            setTodos(prev => prev.filter(t => t.id !== id));
        } catch (err) {
            console.error("Error deleting todo:", err);
            alert("Failed to delete todo");
        }
    };

    // --- 4. Update Todo (PUT) ---
    const update = async (id, updatedFields) => {
        try {
            // מציאת המטלה הנוכחית כדי למזג את המידע (כי PUT דורש אובייקט שלם)
            const oldTodo = todos.find(t => t.id === id);
            if (!oldTodo) return;

            const newTodoData = { ...oldTodo, ...updatedFields };

            // עדכון בשרת
            await updateTodo(id, newTodoData);

            // עדכון ב-State המקומי
            setTodos(prev => prev.map(t => t.id === id ? newTodoData : t));
        } catch (err) {
            console.error("Error updating todo:", err);
            alert("Failed to update todo");
        }
    };

    // --- 5. Filter & Sort Logic ---
    const processedTodos = [...todos]
        .filter(todo => {
            // אם אין חיפוש, מחזירים הכל
            if (!search) return true;

            const searchValue = search.toLowerCase();

            if (searchCriterion === 'title') {
                return todo.title.toLowerCase().includes(searchValue);
            }
            if (searchCriterion === 'id') {
                return todo.id.toString().includes(searchValue);
            }
            if (searchCriterion === 'completed') {
                // המרה למחרוזת כדי לאפשר חיפוש של "true" או "false"
                return todo.completed.toString().toLowerCase().includes(searchValue);
            }
            return true;
        })
        .sort((a, b) => {
            if (selectCriterion === 'id') {
                return a.id - b.id;
            }
            if (selectCriterion === 'title') {
                return a.title.localeCompare(b.title);
            }
            if (selectCriterion === 'completed') {
                // המרה למספר: true=1, false=0
                return Number(a.completed) - Number(b.completed);
            }
            return 0;
        });

    // --- Return Values ---
    return {
        todos: processedTodos, // הרשימה המעובדת
        loading,
        error,
        actions: {
            add,
            remove,
            update
        },
        filterState: {
            search,
            setSearch,
            searchCriterion,
            setSearchCriterion,
            selectCriterion,
            setSelectCriterion
        }
    };
}