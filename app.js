import express from 'express';

const app =express();

app.get('/',(req,res)=>{
    res.send('Hello World!')
})

const Port=process.env.PORT
app.listen(Port,()=>{
    console.log("Server is running on port "+Port);
})