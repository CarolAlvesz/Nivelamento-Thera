const express = require('express');
const app = express();
app.use(express.json());

const user = [
    {"id": 101, "nome": "Carol", "email": "carolalves@gmail.com", "tasks": [] },
    {"id": 102, "nome": "Bruna", "email": "brunadaniele@gmail.com", "tasks": [] }
];



// rota post - criar usuário
app.post("/users", function(req,res){
    const {nome, email} = req.body;
    if(!nome || !email) {
        return res.status(400).json({error: "O nome e o email são obrigatório"});
    }
    const newUser = { id: user[user.length - 1].id + 1,
    nome,
    email
    }

    user.push(newUser);

    return res.status(201).json({message: "Usuário criado com sucesso", data: newUser});
})

// rota post - criar tarefa
app.post("/users/:userId/tasks", function(req,res){
    const { userId } = req.params.userId;
    const { descrição } = req.body;

    if (!descrição) {
        return res.status(400).json({error: "A descrição é obrigatório"});
    }

    const user = user.find(u => u.id == Number(userId));

    if (!userExists) {
        return res.status(404).json({error: "Usuário não encontrado"});
    }

    const newTask = { id: task.id.length + 1,
    descrição,
    status: "pendente"
    };

    user.tasks.push(newTask);

    return res.status(201).json({message: "Tarefa criada com sucesso", data: newTask});

});    

//rota get - listar as tarefas 
app.get("user/:userId/tasks", function(req,res){
    const { userId } = req.params;
    const user = users.find(u => u.id === Number(userId));

    if (!user) {
        return res.status(404).json({ error: "Usuário não encontrado" });
    }

    return res.json(user.tasks);
});
    
// rota put - atualizar o status da tarefa

app.listen(8000, ()=>{
    console.log('to-do list is running on http://localhost:8000');
});

