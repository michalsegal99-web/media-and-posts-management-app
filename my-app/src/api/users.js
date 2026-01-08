import { post, get } from "./http";

export async function getUserByName(username) {
  const users = await get(`/users?username=${username}`);
  return users;
}

export async function registerUser(userData) {
  return post("/users", userData);
}

export async function getUserById(userId) {
  return get(`/users/${userId}`);
}
