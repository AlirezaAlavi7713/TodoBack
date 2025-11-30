import * as tasksModel from '../model/tasksModel.js';

export const getAllTasks = async (req, res) => {
    try {
        const allTasks = await tasksModel.getAllTasks();
        res.status(200).json(allTasks);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur serveur", error });
    }
}

export const createTask = async (req, res) => {
    const { title, is_done = false, created_at = new Date() } = req.body || {};

    if (!title) return res.status(400).json({ message: "Title is required" });

    try {
        await tasksModel.createTask(title, is_done, created_at);
        res.status(201).json({ message: "Task created successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const updateTasks = async (req, res) => {
    const idTask = req.params.id;
    const { title } = req.body;
    try {
        const existant = await tasksModel.getTaskById(idTask);
        if (existant.length === 0) {
            return res.status(404).json({ message: "Task not found" });
        } else {
            const update = await tasksModel.updateTask(idTask, title);
            res.status(200).json({ message: "Task edited", update });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error" });
        console.error(error);
    }
}

export const markTaskDone = async (req, res) => {
    const { is_done } = req.body;
    const idTask = req.params.id;
    try {
        const existant = await tasksModel.getTaskById(idTask);
        if (existant.length === 0) {
            return res.status(404).json({ message: "Task not found " });
        } else {
            const mark = await tasksModel.markTaskDone(idTask, is_done);
            res.status(200).json({ message: "Task is done", mark });
        }
    } catch (error) {
        res.status(500).json({ message: "Server error" });
        console.error(error);
    }
}

export const deleteTasks = async (req, res) => {
    const idTask = req.params.id;
    try {
        const deleted = await tasksModel.deleteTask(idTask);
        res.status(200).json({ message: "Task is deleted", deleted });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
        console.error(error);
    }
}