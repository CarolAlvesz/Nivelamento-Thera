
const express = require('express');
const app = express();
app.use(express.json());

const receivedData = [{
    "id": 281,
    "nome" : "Carol",
    "idade": 17
},
{
    "id": 182,
    "nome" : "Bruna",
    "idade": 20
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
    const {nome, idade } = req.body;
   
    if(nome == "" || idade == "" || isNaN(idade)){
       return res.status(404).json({error: "o preenchimento é obrigatório" });
    }

    receivedData.push(req.body);
    res.json({message: "Data received successfully", data: req.body});

});

app.put("/data/:atualizar", function(req, res){
    const atualizar = req.params.atualizar;
    const receivedData = req.body;
    
    if(!id) {
        return res.status(400).json({error: "ID is required"});
    }

    if(!receivedData || Object.keys(receivedData).length === 0) {
        return res.status(400).json({error: "No data provided for update"});
    }

    return res.status(200).json({
        message: "data updated successfully",
        id: atualizar,
        updatedData: receivedData
    })
});    


app.use(404, function(req, res){
    res.status(404).send("Error 404: Resource not found");
});        

app.listen(3000, ()=>{
    console.log('API is running on http://localhost:3000');
});

