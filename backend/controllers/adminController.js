const User = require('../models/User');
const Task = require('../models/Task');

const getEmployees = async (req, res) => {
  const employees = await User.find({ role: 'employee' }).select('-password');
  res.json(employees);
};

const approveEmployee = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.isApproved = true;
    await user.save();
    res.json({ message: 'Employee approved successfully' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

const rejectEmployee = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    await user.deleteOne();
    res.json({ message: 'Employee removed from system' });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

const getDashboardStats = async (req, res) => {
  const totalTasks = await Task.countDocuments();
  const completedTasks = await Task.countDocuments({ status: 'Completed' });
  const pendingTasks = await Task.countDocuments({ status: { $ne: 'Completed' } });
  
  const employees = await User.countDocuments({ role: 'employee' });
  const pendingApprovals = await User.countDocuments({ isApproved: false, role: 'employee' });

  res.json({
    totalTasks,
    completedTasks,
    pendingTasks,
    employees,
    pendingApprovals
  });
};

module.exports = { getEmployees, approveEmployee, rejectEmployee, getDashboardStats };
