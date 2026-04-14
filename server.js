const express=require('express');
const app=express();
const DB=require('./db');
require('dotenv').config();
const bodyparser = require('body-parser');
app.use(bodyparser.json()); //req.body

const PORT=process.env.PORT || 3001;


const userRouter=require('./Routes/userRoute');
app.use('/user',userRouter)

app.listen(PORT,()=>{
    console.log("listening on port 3001")
})