import bdd from "../config/bdd.js";

// Récupérer toutes les tâches
export const getAllTasks = async () => {
    const sql = "SELECT id, title, is_done, created_at FROM tasks ORDER BY id DESC";
    const [result] = await bdd.query(sql);
    return result;
};

// Créer une nouvelle tâche
export const createTask = async (title, is_done = false, created_at = new Date()) => {
    const sql = "INSERT INTO tasks (title, is_done, created_at) VALUES (?, ?, ?)";
    const [result] = await bdd.query(sql, [title, is_done, created_at]);
    return result;
};

// Récupérer une tâche par ID
export const getTaskById = async (id) => {
    const sql = "SELECT id, title, is_done, created_at FROM tasks WHERE id = ?";
    const [result] = await bdd.query(sql, [id]);
    return result[0];
};

// Mettre à jour le titre d'une tâche
export const updateTask = async (id, newTitle) => {
    const sql = "UPDATE tasks SET title = ? WHERE id = ?";
    const [result] = await bdd.query(sql, [newTitle, id]);
    return result;
};

// Marquer une tâche comme faite
export const markTaskDone = async (id, is_done) => {
    const sql = "UPDATE tasks SET is_done = ? WHERE id = ?";
    const [result] = await bdd.query(sql, [is_done, id]);
    return result;
};

// Supprimer une tâche
export const deleteTask = async (id) => {
    const sql = "DELETE FROM tasks WHERE id = ?";
    const [result] = await bdd.query(sql, [id]);
    return result;
};
