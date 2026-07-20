import mongoose from "mongoose";

export const categorySchema = new mongoose.Schema({
    name : {
         type : String,
         required : true
    }
}) 

const Catagory = mongoose.model('Catagory' , categorySchema)

export default Catagory;