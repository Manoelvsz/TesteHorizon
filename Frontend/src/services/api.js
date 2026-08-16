import axios from "axios";

//* Instância axios já configurada com a URL base do backend se o endereço do
 backend mudar um dia, só precisa alterar aqui.*//

const api = axios.create({
  baseURL: "http://localhost:3001/api",
});

// Cada função representa uma ação possível sobre o recurso "tasks".
// Os componentes não sabem que existe axios por trás — eles só chamam
// essas funções e recebem os dados prontos (ou um erro).

export function getTasks() {
  return api.get("/tasks").then((response) => response.data);
}

export function getTaskById(id) {
  return api.get(`/tasks/${id}`).then((response) => response.data);
}

export function createTask(data) {
  return api.post("/tasks", data).then((response) => response.data);
}

export function updateTask(id, data) {
  return api.put(`/tasks/${id}`, data).then((response) => response.data);
}

export function deleteTask(id) {
  return api.delete(`/tasks/${id}`);
}