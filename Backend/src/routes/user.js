const express = require('express')
const {Register,Login,Logout} = require('../controllers/Auth')
const AuthMiddleware = require('../middleware/userMiddleware')

const UserRouter = express.Router()

UserRouter.post('/register',Register)
UserRouter.post('/login',Login)
UserRouter.post('/logout',AuthMiddleware,Logout)

module.exports = UserRouter