import express from "express"
import dotenv from "dotenv"
import proxy from "express-http-proxy";
dotenv.config()

const port = process.env.PORT || 8000


const app= express()

app.use("/auth",proxy(process.env.AUTH_SERVICE))

app.get("/",(req,res)=>{
    res.send("gateway is running")
})

app.listen(port,()=>{
    console.log(`gateway started on port ${port}`)
})

