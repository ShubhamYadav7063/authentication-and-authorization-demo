const express = require('express');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// PROTECTED ENDPOINT - demonstrates authorization
// Only users with 'Admin' or 'Manager' role can access this
router.get('/hello', authenticateToken, (req, res) => {
  try {
    const allowedRoles = ['Admin', 'Manager'];

    // Check if user's role is in the allowed roles
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Access denied',
        message: `Only ${allowedRoles.join(' and ')} users can access this resource`,
        userRole: req.user.role,
      });
    }

    // Authorization passed - return protected data
    res.json({
      message: 'Hello World',
      user: {
        id: req.user.id,
        name: req.user.name,
        role: req.user.role,
        email: req.user.email,
      },
      accessLevel: `${req.user.role} access granted`,
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
