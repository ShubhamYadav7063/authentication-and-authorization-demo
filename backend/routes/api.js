const express = require('express');
const { authenticateToken, authorize } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /admin
 * Admin Dashboard endpoint - only accessible by Admin users
 */
router.get('/admin', authenticateToken, authorize(['Admin']), (req, res) => {
  try {
    res.json({
      message: 'Admin Dashboard',
      user: {
        id: req.user.id,
        name: req.user.name,
        role: req.user.role,
        email: req.user.email
      },
      data: 'Admin only data'
    });
  } catch (error) {
    console.error('[v0] Error:', error.message);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /manager
 * Manager Dashboard endpoint - accessible by Admin and Manager users
 */
router.get('/manager', authenticateToken, authorize(['Admin', 'Manager']), (req, res) => {
  try {
    res.json({
      message: 'Manager Dashboard',
      user: {
        id: req.user.id,
        name: req.user.name,
        role: req.user.role,
        email: req.user.email
      },
      data: 'Manager and Admin data'
    });
  } catch (error) {
    console.error('[v0] Error:', error.message);
    res.status(500).json({ error: 'Server error' });
  }
});

/**
 * GET /employee
 * Employee Dashboard endpoint - accessible by all roles (Admin, Manager, Employee)
 */
router.get('/employee', authenticateToken, authorize(['Admin', 'Manager', 'Employee']), (req, res) => {
  try {
    res.json({
      message: 'Employee Dashboard',
      user: {
        id: req.user.id,
        name: req.user.name,
        role: req.user.role,
        email: req.user.email
      },
      data: 'Employee, Manager, and Admin data'
    });
  } catch (error) {
    console.error('[v0] Error:', error.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
