const express = require('express');
const router = express.Router();
const { createTask, getTasksAdmin, getMyTasks, updateTaskStatus, deleteTask } = require('../controllers/taskController');
const { protect, admin, isApproved } = require('../middleware/auth');

router.post('/admin', protect, admin, createTask);
router.get('/admin', protect, admin, getTasksAdmin);
router.get('/employee', protect, isApproved, getMyTasks);
router.put('/:id/status', protect, isApproved, updateTaskStatus);
router.delete('/:id', protect, admin, deleteTask);

module.exports = router;
