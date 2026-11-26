import { startServer } from './server';

const { port } = await startServer();
console.log(`listening on http://localhost:${port}`);