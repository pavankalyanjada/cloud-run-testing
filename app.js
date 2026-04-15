const http = require('http');

const server = http.createServer((req, res) => {
  res.end("hello venu ");
});

server.listen(4000);
