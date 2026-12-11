import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { courses } from '../src/courseData.js';
import { tracks } from '../src/trackData.js';
import { searchPrd } from './prd.js';

const result = data => ({ content: [{ type: 'text', text: JSON.stringify(data) }] });

export function createMcpServer({ fetchDashboard } = {}) {
  const server = new McpServer({ name: 'lms-portal', version: '1.0.0' });
  server.registerTool('list_courses', {
    description: 'List illustrative LMS courses and learning tracks. Prices and course details require business approval.',
    inputSchema: { search: z.string().max(100).optional().describe('Optional case-insensitive course title search') },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ search }) => result({ illustrative: true, courses: courses.filter(course => course.title.toLowerCase().includes((search || '').toLowerCase())), tracks }));

  server.registerTool('registration_dashboard', {
    description: 'Get aggregate registration counts by course and location from the running LMS API.',
    inputSchema: {},
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async () => {
    try {
      const data = await fetchDashboard();
      return result(data);
    } catch {
      return { isError: true, content: [{ type: 'text', text: 'Dashboard unavailable. Check that the LMS API and database are running.' }] };
    }
  });
  server.registerTool('search_prd', {
    description: 'Search the draft LMSPRD.pdf for relevant passages with page numbers.',
    inputSchema: { query: z.string().trim().min(1).max(1000) },
    annotations: { readOnlyHint: true, openWorldHint: false },
  }, async ({ query }) => {
    try { return result(await searchPrd(query)); }
    catch { return { isError: true, content: [{ type: 'text', text: 'PRD unavailable or unreadable.' }] }; }
  });
  return server;
}
