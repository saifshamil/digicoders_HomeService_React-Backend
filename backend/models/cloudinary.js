const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
    name: String,
    des : String,
    image : String,
    public_id:String
})

module.exports = mongoose.model('Category',categorySchema)