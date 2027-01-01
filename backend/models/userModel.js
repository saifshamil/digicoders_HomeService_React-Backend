const mongoose = require('mongoose')
const userSchema = mongoose.Schema({
    name : String,
    email : String,
    password : String,
    gender : String,
    phone : String,
    role : {
        type : String,
        enum : ['admin' , 'user', 'worker'],
        default : "user"
    }
})

module.exports = mongoose.model('User',userSchema)