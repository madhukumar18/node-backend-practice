const http = require('http');

const sever = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n my name is madhu kiumar a');
});

sever.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
});