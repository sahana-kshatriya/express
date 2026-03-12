const express=require('express')
//const morgan=require('morgan')
const app=express()

const PORT=3000

app.set('view engine','ejs')
app.use(express.static('public'));
//app.use(morgan('dev'))
// app.use((req,res,next)=>{
//     console.log("This is middleware")
//     return next()
//})
// app.get('/',(req,res,next)=>{
//     console.log("Route levelling")
//     next();
// },(req,res)=>{
//     res.send("Hello world")
// });
app.get('/',(req,res)=>{
    res.render('index')
})
// app.get('/',(req,res)=>{
//     res.send("This is home page")
// })
// app.get('/about',(req,res)=>{
//     res.send("This is about page")
// })

app.listen(3000,()=>{
    console.log(`The port is running on http://localhost:${PORT}`)
})

