import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 3000);

const server = createServer((req, res) => {

    console.log(req.method, req.url);

    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok' }));
});

server.listen(port, () => {
    console.log(`listening on http://localhost:${port}`);
});

