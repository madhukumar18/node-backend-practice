const http = require('http');
const servver = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World\n');
});
servver.listen(3000, () =>{
    console.log('Server running at http://localhost:3000/');
})