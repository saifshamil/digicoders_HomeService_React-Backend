const Users = require('../models/userModel')
const jwt = require('jsonwebtoken')

const createUser = async (req,res)=>{
    try{
         const {name,email,password,role,gender,phone} = req.body
         if(!name || !password || !email ) {
             res.status(400).json({ msg : 'Please Enter Name , Email, Password'})
         }
         const user = await Users.create({
            name,
            email,
            password,
            gender,
            role,
            phone
         })
         res.status(201).json({ msg : 'Account Create Successfuly'})
    }catch(error){
        res.status(500).json({ msg : 'Server Error',error})
    }
}

const getAllUser = async (req,res)=>{
    try{
        const users = await Users.find()
        res.status(200).json({ msg : 'User found', users})
    }catch(error){
        res.status(500).json({ msg : 'Server Error',error})
    }
}

const getSingleUser = async (req,res)=>{
    try{
        const { id } = req.params
         const users = await Users.findById()
        res.status(200).json({ msg : 'User found', })
    }catch(error){
        res.status(500).json({ msg : 'Server Error',error})
    }
}

const deleteUser = async (req,res)=>{
    try{
           const { id } = req.params
           const users = await Users.findById()
        res.status(200).json({ msg : 'User deleted', })
    }catch(error){
        res.status(500).json({ msg : 'Server Error',error})
    }
}

const updateUser = async (req,res)=>{
    try{
           const { id } = req.params
           const { name , phone, gender } = req.body
           const users = await Users.findById()
       if(!users) { 
           res.status(400).json({ msg : 'User Not Found', })
       }
     
        users.name = name || users.name
        users.phone = phone || users.phone
        users.gender = gender || users.gender
        await users.save()
          res.status(200).json({ msg : 'User Updated Successfuly...', })

    }catch(error){
        res.status(500).json({ msg : 'Server Error',error})
    }
}

const loginUser = async (req, res) =>{
    try{
       const {email, password} = req.body
       if(!email || !password) {
        res.status(400).json({ msg : 'Please Enter Email & password' })
       }
       const user = await Users.findOne({ email })
       if(!email) {
        res.status(404).json({ msg : "User not Found..." })
       }
       if(user.password === password) {
        const token = jwt.sign({ id : user._id , role : user.role}, process.env.JWT_SECRET, { expiresIn : '1d' })
        res.status(200).json({ msg : 'Login Successfully...' , token })
       }
    }catch(error) {
      res.status(500).json({ msg : 'Server Error' , error })
        
    }

}

   

module.exports = {createUser,getAllUser,getSingleUser,deleteUser,updateUser, loginUser}