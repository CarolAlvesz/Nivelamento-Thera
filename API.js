
const express = require('express');
const app = express();
app.use(express.json());

const receivedData = [{
    "nome" : "Carol",
    "idade": 17
}];


app.get("/", function(req, res){
    res.send("API está ativa!");
});

app.get("/json", function(req, res){
    res.json({
        message: "Hello, this is a JSON response",
        status: "success"
    });
});

app.post("/data", function(req, res){
    receivedData.push(req.body);
    res.json({message: "Data received successfully", data: req.body});
    if(!req.body.nome || Object.keys(req.body).length === 0){
       return res.status(400).json({error: "Invalid data: 'nome' field is required" });
    }
});

app.use(404, function(req, res){
    res.status(404).send("Error 404: Resource not found");
});        

app.listen(3000, ()=>{
    console.log('API is running on http://localhost:3000');
});

