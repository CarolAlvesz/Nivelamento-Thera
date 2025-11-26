const express = require('express');
const app = express();
app.use(express.json());


app.get("/", function(req, res){
    res.send("API está ativa!");
});

app.get("/json", function(req, res){
    res.json({
        message: "Hello, this is a JSON response",
        status: "success"
    });
});

app.post("/dados", function(req, res) {
    const { name } = req.body;

    
    if (!name) {
        return res.status(400).json({
            error: "O campo 'name' é obrigatório."
        });
    }

   
    res.json({
        message: "Dados recebidos com sucesso!",
        recebido: req.body
    });
});

        


app.listen(3000, ()=>{
    console.log('API is running on http://localhost:3000');
})
