import type { IncomingMessage, ServerResponse } from 'node:http';

function sendJson(res: ServerResponse, status: number, body: unknown): void {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(body));
}

async function readBody(req: IncomingMessage): Promise<string> {
    let body = '';
    for await (const chunk of req) {
        body += chunk;
    }
    return body;
}

export async function handleRequest(req: IncomingMessage, res: ServerResponse): Promise<void> {
    if (req.method === 'GET' && req.url === '/health') {
        sendJson(res, 200, { status: 'ok' });
        return;
    }

    if (req.method === 'POST' && req.url === '/echo') {
        const raw = await readBody(req);

        try {
            const parsed = JSON.parse(raw) as unknown;
            sendJson(res, 201, parsed);
            return;
        } catch {
            sendJson(res, 400, { error: { code: 'invalid_json', message: 'Invalid JSON' } });
            return;
        }
    }

    sendJson(res, 404, { error: { code: 'not_found', message: 'Not found'}});
}

