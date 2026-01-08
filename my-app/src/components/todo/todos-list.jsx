// src/components/todos-list.jsx
import Todo from "./todo";
import '../../styles/todos/todos-list.css';

function TodoList({ todos, deleteTodo, updateTodo }) {
  // אם הרשימה ריקה
  if (!todos || todos.length === 0) {
      return <p className="todos-list-empty">No todos found.</p>;
  }

  return (
    <div className="todos-list">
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