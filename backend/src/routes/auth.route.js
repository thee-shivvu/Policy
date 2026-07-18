const express = require('express')
const { login, register } = require('../controllers/auth.controller')
const router = express.Router()

//Auth Routes
router.post('/api/login',login)

router.post('/api/register',register)

module.exports = router