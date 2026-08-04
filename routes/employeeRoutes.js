const express = require('express');
const router = express.Router();
const {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  getDashboardStats,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

// All employee routes are protected by JWT authentication
router.use(protect);

router.get('/stats/dashboard', getDashboardStats);

router.route('/')
  .get(getEmployees)
  .post(createEmployee);

router.route('/:id')
  .get(getEmployeeById)
  .put(updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
