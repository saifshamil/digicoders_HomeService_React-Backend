const mongoose = require('mongoose')
const dotenv = require('dotenv').config()

const coonectDB = async ()=>{
    try{
         await mongoose.connect( process.env.MONGODB_URI )
         console.log('MongoDb connected Successfully...')
    }catch(error) {
        console.log(error.message)
    }
}

module.exports = coonectDB