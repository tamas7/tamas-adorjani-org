/**
 * Tamás Adorjáni — MCP Server
 *
 * Exposes profile data as MCP tools so agents can query structured
 * information without scraping the human-facing website.
 *
 * Usage:
 *   npm install @modelcontextprotocol/sdk
 *   node mcp/index.js
 *
 * Then add to your MCP client config:
 *   { "name": "tamas", "command": "node", "args": ["/path/to/mcp/index.js"] }
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const profile = {
  name: 'Tamás Adorjáni',
  role: 'Consultant',
  location: 'Amsterdam, Netherlands',
  tagline: 'Cloud · Full Stack Engineering · Data & Analytics',
  experience_years: 10,
  focus: [
    'Product maturity',
    'Cloud architecture',
    'Full stack engineering',
    'Data & analytics',
    'High-performing team building',
  ],
  technologies: {
    languages: ['Python', 'TypeScript', 'Java', 'Go', 'Rust'],
    frontend: ['React.js'],
    backend: ['Spring Boot', 'Kafka'],
    cloud: ['AWS', 'Azure', 'GCP'],
    practices: ['Agentic Engineering', 'Data & Analytics', 'Full Stack Engineering'],
  },
  contact: {
    email: 'hello@tamas.adorjani.org',
    linkedin: 'https://www.linkedin.com/in/tamasadorjani',
    github: 'https://github.com/tamas7',
  },
  open_to: ['Consulting engagements', 'Advisory roles', 'Technical conversations'],
};

const server = new McpServer({
  name: 'tamas-adorjani',
  version: '1.0.0',
});

server.tool('get_profile', 'Get full profile of Tamás Adorjáni', {}, async () => ({
  content: [{ type: 'text', text: JSON.stringify(profile, null, 2) }],
}));

server.tool('get_contact', 'Get contact information for Tamás Adorjáni', {}, async () => ({
  content: [{ type: 'text', text: JSON.stringify(profile.contact, null, 2) }],
}));

server.tool(
  'get_technologies',
  'Get the full list of technologies Tamás has experience with',
  {},
  async () => ({
    content: [{ type: 'text', text: JSON.stringify(profile.technologies, null, 2) }],
  })
);

server.tool(
  'check_availability',
  'Check what kinds of work Tamás is currently open to',
  {},
  async () => ({
    content: [
      {
        type: 'text',
        text: `Tamás is currently open to: ${profile.open_to.join(', ')}. Contact: ${profile.contact.email}`,
      },
    ],
  })
);

const transport = new StdioServerTransport();
await server.connect(transport);
