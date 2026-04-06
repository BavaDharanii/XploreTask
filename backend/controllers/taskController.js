const Task = require('../models/Task');

const createTask = async (req, res) => {
  const { title, description, assignedTo, priority, deadline } = req.body;
  const task = await Task.create({
    title,
    description,
    assignedTo,
    priority,
    deadline,
    createdBy: req.user._id
  });

  if (task) {
    res.status(201).json(task);
  } else {
    res.status(400).json({ message: 'Invalid task data' });
  }
};

const getTasksAdmin = async (req, res) => {
  const tasks = await Task.find({}).populate('assignedTo', 'name email');
  res.json(tasks);
};

const getMyTasks = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user._id }).populate('createdBy', 'name');
  res.json(tasks);
};

const updateTaskStatus = async (req, res) => {
  const { status } = req.body;
  const task = await Task.findById(req.params.id);

  if (task) {
    if (task.assignedTo.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized to update this task' });
    }
    task.status = status;
    await task.save();
    res.json(task);
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (task) {
    await task.deleteOne();
    res.json({ message: 'Task deleted successfully' });
  } else {
    res.status(404).json({ message: 'Task not found' });
  }
};

module.exports = { createTask, getTasksAdmin, getMyTasks, updateTaskStatus, deleteTask };
