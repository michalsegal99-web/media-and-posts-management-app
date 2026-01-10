import { get, del, put, post } from "./http";

export function getTodosByUser(userId) {
  return get(`/todos?userId=${userId}`);
}

export function addTodo(todoData) {
  return post('/todos', todoData);
}

export function deleteTodo(id) {
  return del(`/todos/${id}`);
}

export function updateTodo(id, data) {
  return put(`/todos/${id}`, data);
}