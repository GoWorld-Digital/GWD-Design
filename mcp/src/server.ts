import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { CatalogRegistry, resolveDefaultCatalogPath } from './registry.js';

function jsonText(data: unknown, isError = false) {
  return {
    content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }],
    ...(isError ? { isError: true } : {}),
  };
}

export function createGwdMcpServer(catalogPath = resolveDefaultCatalogPath()): {
  server: McpServer;
  registry: CatalogRegistry;
} {
  const registry = new CatalogRegistry(catalogPath);
  const server = new McpServer({
    name: 'gwd-design-mcp',
    version: '1.0.0',
  });

  server.tool(
    'search_components',
    'Search GWD-Design components, blocks, backgrounds, and references by query, section, category, framework, status, or commercial clearance.',
    {
      query: z.string().optional().describe('Free-text search across names, tags, descriptions, and IDs.'),
      section: z
        .enum(['components', 'backgrounds', 'blocks', 'design-systems', 'ai-design', 'originals', 'all'])
        .optional(),
      category: z.string().optional().describe('Category name (e.g. Backgrounds, Text Animations, Pricing).'),
      framework: z.string().optional().describe('Framework filter (e.g. react, typescript, tailwind, html).'),
      status: z
        .enum([
          'REFERENCE',
          'EVALUATED',
          'APPROVED',
          'ADAPTED',
          'GWD_ORIGINAL',
          'PRODUCTION_READY',
          'DEPRECATED',
          'REQUIRES_REVIEW',
        ])
        .optional(),
      commercialUse: z
        .enum([
          'cleared',
          'attribution-required',
          'restricted-no-redistribution',
          'pending-owner-decision',
        ])
        .optional(),
      liveOnly: z.boolean().optional().describe('Return only entries with interactive live previews.'),
      limit: z.number().int().min(1).max(100).optional(),
    },
    async (args) => jsonText(registry.searchComponents(args)),
  );

  server.tool(
    'get_component',
    'Fetch structured metadata, controls, props schema, accessibility info, and license clearance for a component by ID, slug, or alias.',
    {
      id: z.string().min(1).describe('Component ID, slug, or alias (e.g. gwd-ascii-stream, split-text, AD-0001).'),
    },
    async ({ id }) => {
      const result = registry.getComponent(id);
      return jsonText(result, !result.found);
    },
  );

  server.tool(
    'get_component_code',
    'Retrieve verified redistributable code variants for a cleared GWD component. Refuses code emission and returns a license notice for restricted-no-redistribution or unverified entries.',
    {
      id: z.string().min(1).describe('Component ID, slug, or alias.'),
      language: z.string().optional().describe('Optional language filter (e.g. tsx, ts, css, tailwind).'),
    },
    async ({ id, language }) => {
      const result = registry.getComponentCode(id, language);
      return jsonText(result, !result.allowed && !result.blocked);
    },
  );

  server.tool(
    'get_component_prompt',
    'Retrieve the structured AI implementation prompt and machine-readable aiContext for clean-room component generation.',
    {
      id: z.string().min(1).describe('Component ID, slug, or alias.'),
    },
    async ({ id }) => {
      const result = registry.getComponentPrompt(id);
      return jsonText(result, !result.found);
    },
  );

  server.tool(
    'get_installation_instructions',
    'Get installation commands, imports, configuration notes, usage snippet, and dependencies for a resource.',
    {
      id: z.string().min(1).describe('Component ID, slug, or alias.'),
    },
    async ({ id }) => {
      const result = registry.getInstallationInstructions(id);
      return jsonText(result, !result.found);
    },
  );

  server.tool(
    'search_design_patterns',
    'Search AI recipes, OpenDesign Apache-2.0 craft rulebooks, CC0 page-type blueprints, and CC0 design-prompts patterns.',
    {
      query: z.string().optional().describe('Search terms (e.g. anti-ai-slop, landing, dashboard, vue).'),
      category: z.string().optional().describe('Optional category filter.'),
      framework: z.string().optional().describe('Optional framework filter.'),
      includeReferences: z.boolean().optional().describe('Include craft rulebooks, page-types, and design-prompts.'),
      limit: z.number().int().min(1).max(50).optional(),
    },
    async (args) => jsonText(registry.searchDesignPatterns(args)),
  );

  server.tool(
    'get_design_system',
    'Fetch a complete tokenized DesignSystemEntry (colors, typography, spacing, radii, shadows, borders, motion, breakpoints, WCAG accessibility rules), or omit id to list available systems.',
    {
      id: z.string().optional().describe('Design system ID (e.g. gwd-core-dark, gwd-operating-console). Omit to list all.'),
    },
    async ({ id }) => {
      const result = registry.getDesignSystem(id);
      return jsonText(result, !result.found);
    },
  );

  server.tool(
    'get_related_components',
    'Resolve complementary components, blocks, effects, or references related to a given resource.',
    {
      id: z.string().min(1).describe('Component ID, slug, or alias.'),
      limit: z.number().int().min(1).max(20).optional(),
    },
    async ({ id, limit }) => {
      const result = registry.getRelatedComponents(id, limit);
      return jsonText(result, !result.found);
    },
  );

  return { server, registry };
}
