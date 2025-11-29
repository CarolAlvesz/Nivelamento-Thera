const http = require("http");
const server = http.createServer(function(req, res) {
   
    if (req.url === "/json") {
        res.writeHead(200, { 'Content-Type': 'aplication/json' });
        const dados = {
            message: "Hello, this is a JSON response",
            status: "success"
        };
        res.end(JSON.stringify(dados, null, 2));

    } else if (req.url === "/") {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end("Olá Mundo\n");  

    } else {
        res.writeHead(404, {'Content-Type': 'text/plain' });
        res.end("404 Not Found\n");
    }   


}). listen(8080);
console.log("Server is running on url http://localhost:8080");

