const express = ("express");
const app = express();
app.use(express.json());

const user = [
    {"id": 101, "nome": Carol},
    {"id": 102, "nome": Bruna}
];

const task = [
    {"id": 110, "descrição": "estudar calculo", "status": "pendente"},
    {"id": 111, "descrição": "estudar javascript", "status": "pendente"}
];

// rota post - criar usuário
app.post("/users", function(req,res){
    const {nome, email} = req.body;
    if(!nome || !email) {
        return res.status(400).json({error: "O nome e o email são obrigatório"});
    }
    const newUser = { id: user.length + 1,
    nome,
    email
    }
})

app.listen(3000, ()=>{
    console.log('to-do list is running on http://localhost:8000');
});