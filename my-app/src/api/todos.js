// הוספנו את post לרשימת הייבוא
import { get, del, put, post } from "./http";

export function getTodosByUser(userId) {
  return get(`/todos?userId=${userId}`);
}

// --- הפונקציה החדשה להוספה ---
export function addTodo(todoData) {
  // אין צורך לשלוח ID, השרת ייצר אותו
  return post('/todos', todoData);
}

export function deleteTodo(id) {
  return del(`/todos/${id}`);
}

export function updateTodo(id, data) {
  return put(`/todos/${id}`, data);
}