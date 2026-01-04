// src/components/todos-list.jsx
import Todo from "./todo";
function TodoList({ todos, deleteTodo, updateTodo }) {
  // אם הרשימה ריקה
  if (!todos || todos.length === 0) {
      return <p style={{ color: "#888", textAlign: "center" }}>No todos found.</p>;
  }

  return (
    <div>
      {todos.map((todo) => (
        <Todo 
            key={todo.id} 
            todo={todo} 
            deleteTodo={deleteTodo} // מעבירים הלאה
            updateTodo={updateTodo} // מעבירים הלאה
        />
      ))}
    </div>
  );
}

export default TodoList;