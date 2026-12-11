import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createMcpServer } from '../server/mcp.js';

test('MCP client discovers and calls read-only LMS tools', async () => {
  const server = createMcpServer({ fetchDashboard: async () => ({ total: 2, courses: [], locations: [] }) });
  const client = new Client({ name: 'test-client', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);
  try {
    const tools = await client.listTools();
    assert.deepEqual(tools.tools.map(tool => tool.name).sort(), ['list_courses', 'registration_dashboard', 'search_prd']);
    const catalog = await client.callTool({ name: 'list_courses', arguments: { search: 'react' } });
    const data = JSON.parse(catalog.content[0].text);
    assert.equal(data.illustrative, true);
    assert.equal(data.courses[0].id, 'react-fundamentals');
    const dashboard = await client.callTool({ name: 'registration_dashboard', arguments: {} });
    assert.equal(JSON.parse(dashboard.content[0].text).total, 2);
  } finally { await client.close(); await server.close(); }
});

test('dashboard tool reports an API failure', async () => {
  const server = createMcpServer({ fetchDashboard: async () => { throw new Error('offline'); } });
  const client = new Client({ name: 'test-client', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);
  try {
    const response = await client.callTool({ name: 'registration_dashboard', arguments: {} });
    assert.equal(response.isError, true);
  } finally { await client.close(); await server.close(); }
});
