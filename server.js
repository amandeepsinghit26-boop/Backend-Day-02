const express=require('express')
const app=express() //server instance create krna 
app.get('/',(req,res)=>{
    res.send('Hello From Backend')
    
})
app.get('/about',(req,res)=>{
    res.send('Hello from about Page')
})
app.get('/products',(req,res)=>{
    res.send('RPoduct Page is Here')
})

app.listen(3000)  //server start krna 


//port to be use 3000,8080,5173
//npx nodemon <fileName>.js