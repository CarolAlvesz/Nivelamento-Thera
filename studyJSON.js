const http = require("http");
const server = http.createServer(function(req, res) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const dados = {
        message: "Hello, this is a JSON response",
        status: "success"
    };
    res.end(JSON.stringify(dados));


}). listen(8080);
console.log("Server is running on url http://localhost:8080");

