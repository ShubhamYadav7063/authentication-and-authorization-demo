const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');

// Path to users.json
const usersFilePath = path.join(__dirname, '../data/users.json');

/**
 * Load all users from JSON file
 */
function loadUsers() {
  try {
    if (!fs.existsSync(usersFilePath)) {
      console.log('[v0] users.json not found, creating...');
      return [];
    }
    const data = fs.readFileSync(usersFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('[v0] Error loading users:', error.message);
    return [];
  }
}

/**
 * Save all users to JSON file
 */
function saveUsers(users) {
  try {
    // Ensure data directory exists
    const dataDir = path.dirname(usersFilePath);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
  } catch (error) {
    console.error('[v0] Error saving users:', error.message);
    throw error;
  }
}

/**
 * Initialize users.json with sample users if it doesn't exist
 */
async function initializeUsers() {
  try {
    const users = loadUsers();
    
    // If users already exist, don't reinitialize
    if (users.length > 0) {
      console.log('[v0] Users already initialized');
      return;
    }

    // Create sample users with bcrypt hashed passwords
    const sampleUsers = [
      {
        id: 1,
        email: 'admin@example.com',
        name: 'Admin User',
        password: await bcrypt.hash('admin123', 10),
        role: 'Admin'
      },
      {
        id: 2,
        email: 'manager@example.com',
        name: 'Manager User',
        password: await bcrypt.hash('manager123', 10),
        role: 'Manager'
      },
      {
        id: 3,
        email: 'employee@example.com',
        name: 'Employee User',
        password: await bcrypt.hash('employee123', 10),
        role: 'Employee'
      }
    ];

    saveUsers(sampleUsers);
    console.log('[v0] Sample users initialized');
  } catch (error) {
    console.error('[v0] Error initializing users:', error.message);
  }
}

/**
 * Find user by email
 */
function findByEmail(email) {
  const users = loadUsers();
  return users.find(u => u.email === email);
}

/**
 * Find user by id
 */
function findById(id) {
  const users = loadUsers();
  return users.find(u => u.id === id);
}

/**
 * Get user without password
 */
function getUserWithoutPassword(user) {
  if (!user) return null;
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

module.exports = {
  loadUsers,
  saveUsers,
  initializeUsers,
  findByEmail,
  findById,
  getUserWithoutPassword
};
