const express = require('express');
const router = express.Router();
const loginHandler = require('./pages/login');
const signUpHandler = require('./pages/signUp'); // Add signup handler

// Login route
router.post('/login', loginHandler);

// Signup route
router.post('/signup', signUpHandler);

module.exports = router;
