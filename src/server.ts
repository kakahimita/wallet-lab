import { createServer } from 'node:http';
import { handleRequest } from './router';

export type RunningServer = {
    port: number;
    close(): Promise<void>;
};

export async function startServer(opts: { port?: number } = {}): Promise<RunningServer> {
    const server = createServer((req, res) => void handleRequest(req, res));

    await new Promise<void>((resolve) => {
        server.listen(opts.port ?? Number(process.env.PORT ?? 3000), () => resolve());
    });

    const address = server.address();
    const port = typeof address === 'object' && address ? address.port : 0;

    return {
        port,
        close: () =>
            new Promise<void>((resolve,reject) => {
                server.close((error) => (error ? reject(error) : resolve()));
            }),
    };
}
