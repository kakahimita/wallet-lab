import { afterAll, beforeAll, expect, test } from 'vitest';
import { startServer } from './server';

type RunningServer = { port: number; close(): Promise<void> };

let server: RunningServer;
let baseUrl: string;

beforeAll(async () => {
    server = await startServer({ port: 0 });
    baseUrl = `http://localhost:${server.port}`;
});

afterAll(async () => {

    if (server) {
        await server.close();
    }
});

test('startServer picks a free port and close stops it', async () => {
    const temp = await startServer({ port: 0 });

    expect(temp.port).toBeGreaterThan(0);
    
    await temp.close();

    await expect(fetch(`http://localhost:${temp.port}/health`)).rejects.toThrow();
})

test('GET /health returns 200 with status ok', async () => {
    const response = await fetch(`${baseUrl}/health`);

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(await response.json()).toEqual({ status: 'ok'});
});

test('GET /nope returns 404 with not_found', async () => {
    const response = await fetch(`${baseUrl}/nope`);

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: {code: 'not_found', message: 'Not found'}});
});

test('POST /echo return 201 with the same body', async () => {
    const payload = { hello: 'world' };

    const response = await fetch(`${baseUrl}/echo`, {
        method: 'POST',
        headers: { 'content-type': 'application/json'},
        body: JSON.stringify(payload),
    })

    expect(response.status).toBe(201);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(await response.json()).toEqual(payload);
});

test('POST /echo with invalid JSON return 400', async () => {
    const response = await fetch(`${baseUrl}/echo`, {
        method: 'POST',
        headers: { 'content-type': 'application/json'},
        body: '{"a":',
    });

    expect(response.status).toBe(400);
    expect(response.headers.get('content-type')).toContain('application/json');
    expect(await response.json()).toEqual({
        error: { code: 'invalid_json', message: 'Invalid JSON' },
    });
})