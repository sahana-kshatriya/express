const server=require('http')
const Server=server.createServer((req,res)=>{
    res.end("hello world")
})
Server.listen(3000)