const express = require("express")
const app = express()
const bodyP = require("body-parser")
const compiler = require("compilex")
const options = {stats:true}
compiler.init(options)
app.use(bodyP.json())
app.use("/codemirror-5.65.13", express.static("C:/Users/arsal/Desktop/CodeCompiler/codemirror-5.65.13"))
app.get("/" , function(req,res){
    res.sendFile("C:/Users/arsal/Desktop/CodeCompiler/index.html")
})
app.post("/compile", function (req,res){
    var code = req.body.input
    var input = req.body.input
    var lang = req.body.lang

    var envData = { OS : "windows"}; 
    compiler.compilePython( envData , code , function(data){
        res.send(data);
    });   
})
app.listen(4000)