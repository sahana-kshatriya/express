const server=require('http')
const Server=server.createServer((req,res)=>{
    if(req.url=='/about'){
        res.end("This is about page")
    }
    if(req.url=='/profile'){
        res.end("This is profile page")
    }
    if(req.url=='/contact-us'){
        res.end("This is contact page")
    }
})
Server.listen(4000)