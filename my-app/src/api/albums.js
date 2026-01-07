import { get, post, put, del } from "./http";

// --- ALBUMS ---
export function getAlbumsByUser(userId) {
    return get(`/albums?userId=${userId}`);
}

export function addAlbum(albumData) {
    return post('/albums', albumData);
}

export function updateAlbum(id, data) {
    return put(`/albums/${id}`, data);
}

// --- PHOTOS (נשתמש בזה בהמשך) ---
export function getPhotosByAlbum(albumId, start = 0, limit = 10) {
    // שליפה בחלקים (Lazy Loading) לפי דרישת התרגיל
    return get(`/photos?albumId=${albumId}&_start=${start}&_limit=${limit}`);
}

export function addPhoto(photoData) {
    return post('/photos', photoData);
}

export function updatePhoto(id, data) {
    return put(`/photos/${id}`, data);
}

export function deletePhoto(id) {
    return del(`/photos/${id}`);
}