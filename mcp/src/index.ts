#!/usr/bin/env node
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createGwdMcpServer } from './server.js';

async function main() {
  const { server } = createGwdMcpServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error('GWD-Design MCP server fatal error:', err);
  process.exit(1);
});
