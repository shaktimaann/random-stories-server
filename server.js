import express from "express";
import sendData from "./sendData.js";
import cors from 'cors'

const PORT = 8000


const app = express()
app.use(cors())
app.listen(PORT,()=>{
    console.log(`listening ON PORT ${PORT}`)
})

app.get('/api/stories/random',(req,res)=>{

    sendData(req,res)


})