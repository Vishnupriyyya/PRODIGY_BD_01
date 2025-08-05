const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// In-memory storage for users
const users = {};

// Validation helper functions
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUserData = (data, isUpdate = false) => {
  const errors = [];
  
  if (!isUpdate) {
    // For creation, all fields are required
    if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
      errors.push('Name is required and must be a non-empty string');
    }
    
    if (!data.email || typeof data.email !== 'string' || data.email.trim() === '') {
      errors.push('Email is required and must be a non-empty string');
    } else if (!validateEmail(data.email)) {
      errors.push('Email format is invalid');
    }
    
    if (!data.age || typeof data.age !== 'number' || data.age < 0 || data.age > 150) {
      errors.push('Age is required and must be a valid number between 0 and 150');
    }
  } else {
    // For updates, at least one field must be provided
    const hasValidField = (data.name && typeof data.name === 'string' && data.name.trim() !== '') ||
                         (data.email && typeof data.email === 'string' && data.email.trim() !== '') ||
                         (data.age && typeof data.age === 'number' && data.age >= 0 && data.age <= 150);
    
    if (!hasValidField) {
      errors.push('At least one valid field (name, email, or age) must be provided');
    }
    
    // Validate email if provided
    if (data.email && (!validateEmail(data.email))) {
      errors.push('Email format is invalid');
    }
  }
  
  return errors;
};

// CREATE - POST /users
router.post('/', (req, res) => {
  try {
    const { name, email, age } = req.body;
    
    // Validate input data
    const validationErrors = validateUserData({ name, email, age });
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: validationErrors 
      });
    }
    
    // Generate unique ID
    const id = uuidv4();
    
    // Create user object
    const user = {
      id,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      age: parseInt(age),
      createdAt: new Date().toISOString()
    };
    
    // Store in memory
    users[id] = user;
    
    res.status(201).json({
      message: 'User created successfully',
      user
    });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// READ ALL - GET /users
router.get('/', (req, res) => {
  try {
    const userList = Object.values(users);
    res.status(200).json({
      count: userList.length,
      users: userList
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// READ ONE - GET /users/:id
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!users[id]) {
      return res.status(404).json({ 
        error: 'User not found',
        message: `No user found with ID: ${id}`
      });
    }
    
    res.status(200).json({
      user: users[id]
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// UPDATE - PUT /users/:id
router.put('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;
    
    // Check if user exists
    if (!users[id]) {
      return res.status(404).json({ 
        error: 'User not found',
        message: `No user found with ID: ${id}`
      });
    }
    
    // Validate input data
    const validationErrors = validateUserData({ name, email, age }, true);
    if (validationErrors.length > 0) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: validationErrors 
      });
    }
    
    // Update user fields
    const updatedUser = { ...users[id] };
    
    if (name !== undefined && typeof name === 'string' && name.trim() !== '') {
      updatedUser.name = name.trim();
    }
    
    if (email !== undefined && typeof email === 'string' && email.trim() !== '') {
      updatedUser.email = email.trim().toLowerCase();
    }
    
    if (age !== undefined && typeof age === 'number' && age >= 0 && age <= 150) {
      updatedUser.age = parseInt(age);
    }
    
    updatedUser.updatedAt = new Date().toISOString();
    
    // Update in memory
    users[id] = updatedUser;
    
    res.status(200).json({
      message: 'User updated successfully',
      user: updatedUser
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE - DELETE /users/:id
router.delete('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user exists
    if (!users[id]) {
      return res.status(404).json({ 
        error: 'User not found',
        message: `No user found with ID: ${id}`
      });
    }
    
    // Delete user
    const deletedUser = users[id];
    delete users[id];
    
    res.status(200).json({
      message: 'User deleted successfully',
      deletedUser
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router; 