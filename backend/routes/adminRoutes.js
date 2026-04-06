const express = require('express');
const router = express.Router();
const { getEmployees, approveEmployee, rejectEmployee, getDashboardStats } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/auth');

router.get('/employees', protect, admin, getEmployees);
router.put('/employees/:id/approve', protect, admin, approveEmployee);
router.delete('/employees/:id', protect, admin, rejectEmployee);
router.get('/stats', protect, admin, getDashboardStats);

module.exports = router;
