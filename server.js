const express = require('express')




const app = express()


app.get('/',(req,res)=>{
    res.send('Hello world......')
})


app.get('/about',(req,res)=>{
    res.send('<h1>This is about us page<h1>')
})


app.get('/contact',(req,res)=>{
    res.send('This is Contact us page')
})

app.listen(5000,()=>console.log('server started'))




// http://localhost:5000/
// http://localhost:5000/about
// http://localhost:5000/contact