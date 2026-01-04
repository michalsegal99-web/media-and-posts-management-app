import { get, post, put, del } from "./http"; // הקובץ הגנרי שלך

// --- POSTS ---
export function getAllPosts() {
    return get('/posts'); 
}

export function addPost(postData) {
    return post('/posts', postData);
}

export function updatePost(id, data) {
    return put(`/posts/${id}`, data);
}

export function deletePost(id) {
    return del(`/posts/${id}`);
}

// --- COMMENTS ---
// מקבלים תגובות לפי פוסט ספציפי
export function getCommentsByPost(postId) {
    return get(`/comments?postId=${postId}`);
}

export function addComment(commentData) {
    return post('/comments', commentData);
}

export function deleteComment(id) {
    return del(`/comments/${id}`);
}

export function updateComment(id, data) {
    return put(`/comments/${id}`, data);
}