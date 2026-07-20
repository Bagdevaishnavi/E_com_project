import express from 'express';
import db from './configs/database.js'
import productRouter from './Routers/product.route.js';
import userRouter from './Routers/user.route.js';
import dotenv from "dotenv";

dotenv.config();


const port = process.env.PORT || 3000;
const app = express();

db();


app.use(express.json())
app.use("/api/products", productRouter);
app.use('/api/user' , userRouter)
app.get('/' , (req,res)=>{
    return res.status(400).json('hello developers...')
})

app.listen(port , (error)=> {
    if(error){
        console.log(error.message);
        
    }else{
        console.log("server is stared sucessfully...");
        console.log("http://localhost:"+port);
        
        
    }
})