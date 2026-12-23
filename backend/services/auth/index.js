import dotenv from "dotenv";
dotenv.config();
import express from "express"
import connectDb from "./config/db.js"

dotenv.config()

const port = process.env.PORT


const app= express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.send({message:"hello from auth"})
})

app.listen(port,()=>{
    console.log(`auth started on port ${port}`)
    connectDb()
})

