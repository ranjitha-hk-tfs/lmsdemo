import { config } from 'dotenv';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createMcpServer } from './mcp.js';
import { fileURLToPath } from 'node:url';

config({ path: fileURLToPath(new URL('../.env', import.meta.url)), quiet: true });
const port = Number(process.env.API_PORT || 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid API_PORT');
const server = createMcpServer({ fetchDashboard: async () => {
  const response = await fetch(`http://127.0.0.1:${port}/api/dashboard`, { signal: AbortSignal.timeout(5000) });
  if (!response.ok) throw new Error('Dashboard request failed');
  return response.json();
} });
await server.connect(new StdioServerTransport());
