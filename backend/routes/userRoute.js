const express = require('express')
const router = express.Router()
const { createUser , getAllUser , getSingleUser , deleteUser , updateUser ,loginUser} = require('../controller/userController')

router.post('/create-user',createUser)
router.get('/get-all-user',getAllUser)
router.get('/get-single-user/:id',getSingleUser)
router.delete('/delete-user/:id',deleteUser)
router.put('/update-user/:id',updateUser)

router.post('/login',loginUser)           

module.exports = router