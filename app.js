var http = require("http");

http.createServer(function(req, res) {
    res.end('Olá Mundo\n');
}). listen(8081);
console.log("Servidor rodando na porta 8081");
