import * as tasksController from '../controller/tasksController.js';
import express from 'express';

const router = express.Router();

router.get('/', tasksController.getAllTasks);
router.post('/', tasksController.createTask);
router.put('/:id', tasksController.updateTasks);
router.patch('/:id/done', tasksController.markTaskDone);
router.delete('/:id', tasksController.deleteTasks);


export default router;