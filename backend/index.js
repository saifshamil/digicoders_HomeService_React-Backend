const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const path = require('path')
require('dotenv').config()
const authRoutes = require('./routes/auth')
const connectDB = require('./Config/db')

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/auth', authRoutes)


 
const mongoUri = process.env.MONGODB_URI || 3000

mongoose
  .connect(mongoUri)
  .then(() => console.log('MongoDB Connected'))
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  })

  app.get('/health',(req,res)=>{
    console.log('health...')
    res.send('Hello')
  })

const port = process.env.PORT || 3000
app.listen(port,()=>{
    console.log(`Server Is Running on Port ${port}`)
})