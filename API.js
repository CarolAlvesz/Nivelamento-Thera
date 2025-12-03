
const express = require('express');
const app = express();
app.use(express.json());

const receivedData = [
 { "id": 281, "nome": "Carol", "idade": 17},
 { "id": 182, "nome": "Bruna", "idade": 20}
];

// rotas get - messages
app.get("/", function(req, res){
    res.send("API está ativa!");
});

app.get("/json", function(req, res){
    res.json({
        message: "Hello, this is a JSON response",
        status: "success"
    });
});

// rota post - envio de dados

app.post("/data", function(req, res){
    const {nome, idade } = req.body;
   
    if(nome == "" || idade =="" || isNaN(idade)) {
       return res.status(404).json({error: "o preenchimento é obrigatório" });
    }

    receivedData.push(req.body);
    res.json({message: "Dados recebidos com sucesso", data: req.body});


});

// rota put - atualização de dados
app.put("/data/:id", function(req, res){
    const id = req.params.id;

    const idExists = receivedData.find(item => item.id == id);
    if(!idExists) {
        return res.status(404).json({error: "ID não encontrado" });
    }

    return res.json({message: "ID encontrado com sucesso", data: idExists});

 
});

//rota delete - excluir dados
app.delete("/data/deleteUser/:id", function(req, res){
    res.status(200).json({message: "Rota de delete funcionando"});

});

app.use(function(req, res){
    res.status(404).send("Error 404: Resource not found");
});        

app.listen(3000, ()=>{
    console.log('API is running on http://localhost:3000');
});

