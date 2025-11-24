const express = require ("express");
const app = express();

app.get("/", function(req, res){
    res.send("Hello World");
});
app.get("/sobre", function(req, res){
    res.send("Pagina sobre");
}); 
app.get("/blog", function(req, res){
    res.send("Bem vindo ao meu blog");
});

app.listen(8081, function(){
    console.log("Server is running on url http://localhost:8081");
});


