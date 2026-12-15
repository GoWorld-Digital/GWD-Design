import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createGwdMcpServer } from './server.js';

function parseToolJson(result: Awaited<ReturnType<Client['callTool']>>): any {
  const content = (result as { content?: Array<{ type: string; text?: string }> }).content ?? [];
  assert.ok(content.length > 0, 'Tool result must include content');
  assert.equal(content[0].type, 'text');
  return JSON.parse(content[0].text ?? '{}');
}

describe('GWD-Design MCP Server (8 Tools & License Firewall)', () => {
  let client: Client;
  let closeAll: () => Promise<void>;

  before(async () => {
    const { server } = createGwdMcpServer();
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    client = new Client({ name: 'gwd-mcp-test-client', version: '1.0.0' });
    await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
    closeAll = async () => {
      await client.close();
      await server.close();
    };
  });

  after(async () => {
    if (closeAll) await closeAll();
  });

  it('registers all 8 required MCP tools', async () => {
    const listed = await client.listTools();
    const names = listed.tools.map((t) => t.name).sort();
    assert.deepEqual(names, [
      'get_component',
      'get_component_code',
      'get_component_prompt',
      'get_design_system',
      'get_installation_instructions',
      'get_related_components',
      'search_components',
      'search_design_patterns',
    ]);
  });

  it('1. search_components filters by section, status, and query', async () => {
    const res = await client.callTool({
      name: 'search_components',
      arguments: { status: 'GWD_ORIGINAL', liveOnly: true },
    });
    const data = parseToolJson(res);
    assert.ok(data.totalMatches >= 6, 'Expected at least 6 GWD_ORIGINAL flagships');
    assert.ok(data.items.every((i: any) => i.status === 'GWD_ORIGINAL' && i.hasLivePreview));
    assert.ok(data.items.some((i: any) => i.id === 'gwd-ascii-stream'));
  });

  it('2. get_component resolves by id, slug, and alias (split-text -> gwd-split-text)', async () => {
    const res = await client.callTool({
      name: 'get_component',
      arguments: { id: 'split-text' },
    });
    const data = parseToolJson(res);
    assert.equal(data.found, true);
    assert.equal(data.component.id, 'gwd-split-text');
    assert.equal(data.component.commercialUse, 'cleared');
    assert.ok(data.component.controls.length > 0);
  });

  it('3a. get_component_code returns verified code for cleared GWD Originals', async () => {
    const res = await client.callTool({
      name: 'get_component_code',
      arguments: { id: 'gwd-ascii-stream', language: 'tsx' },
    });
    const data = parseToolJson(res);
    assert.equal(data.allowed, true);
    assert.equal(data.blocked, false);
    assert.equal(data.commercialUse, 'cleared');
    assert.ok(data.codeVariants.length >= 1);
    assert.equal(data.codeVariants[0].verified, true);
    assert.ok(data.codeVariants[0].code.includes('GwdAsciiStream'));
  });

  it('3b. get_component_code ENFORCES LICENSE FIREWALL on restricted-no-redistribution references', async () => {
    for (const restrictedId of [
      'ref-react-bits',
      'ref-canvas-ui',
      'ref-solid-bits',
      'ref-vue-bits',
      'ref-openshaders',
    ]) {
      const res = await client.callTool({
        name: 'get_component_code',
        arguments: { id: restrictedId },
      });
      const data = parseToolJson(res);
      assert.equal(data.allowed, false, `${restrictedId} must not allow code emission`);
      assert.equal(data.blocked, true, `${restrictedId} must report blocked=true`);
      assert.equal(data.reason, 'LICENSE_FIREWALL_RESTRICTED_NO_REDISTRIBUTION');
      assert.equal(data.commercialUse, 'restricted-no-redistribution');
      assert.deepEqual(data.codeVariants, []);
      assert.ok(data.message.includes('restricted-no-redistribution'));
    }
  });

  it('3c. get_component_code refuses code when codeVariants is empty (e.g. AD-0001 / design-prompts)', async () => {
    const res = await client.callTool({
      name: 'get_component_code',
      arguments: { id: 'AD-0001' },
    });
    const data = parseToolJson(res);
    assert.equal(data.allowed, false);
    assert.equal(data.blocked, true);
    assert.equal(data.reason, 'NO_VERIFIED_CODE_VARIANTS');
    assert.deepEqual(data.codeVariants, []);
  });

  it('4. get_component_prompt returns AI prompt and structured aiContext', async () => {
    const res = await client.callTool({
      name: 'get_component_prompt',
      arguments: { id: 'gwd-neural-field' },
    });
    const data = parseToolJson(res);
    assert.equal(data.found, true);
    assert.equal(data.id, 'gwd-neural-field');
    assert.ok(typeof data.aiPrompt === 'string' && data.aiPrompt.length > 40);
    assert.ok(data.aiContext && data.aiContext.id === 'gwd-neural-field');
  });

  it('5. get_installation_instructions returns install command, imports, and usage', async () => {
    const res = await client.callTool({
      name: 'get_installation_instructions',
      arguments: { id: 'gwd-portal' },
    });
    const data = parseToolJson(res);
    assert.equal(data.found, true);
    assert.ok(data.install.command.length > 0);
    assert.ok(data.install.imports.includes('GwdPortal'));
    assert.ok(Array.isArray(data.install.requirements));
  });

  it('6. search_design_patterns returns AI recipes, craft rulebooks, and CC0 blueprints', async () => {
    const res = await client.callTool({
      name: 'search_design_patterns',
      arguments: { query: 'anti-ai-slop' },
    });
    const data = parseToolJson(res);
    assert.ok(data.totalMatches >= 2);
    assert.ok(data.patterns.some((p: any) => p.kind === 'ai-recipe'));
    assert.ok(data.patterns.some((p: any) => p.id === 'craft-anti-ai-slop'));
  });

  it('7. get_design_system lists systems and returns full token spec for gwd-core-dark', async () => {
    const listRes = await client.callTool({
      name: 'get_design_system',
      arguments: {},
    });
    const listData = parseToolJson(listRes);
    assert.equal(listData.found, true);
    assert.ok(listData.availableDesignSystems.length >= 10);

    const dsRes = await client.callTool({
      name: 'get_design_system',
      arguments: { id: 'gwd-core-dark' },
    });
    const dsData = parseToolJson(dsRes);
    assert.equal(dsData.found, true);
    assert.equal(dsData.designSystem.id, 'gwd-core-dark');
    assert.ok(dsData.designSystem.tokens.colors);
    assert.ok(dsData.designSystem.tokens.accessibility.length > 0);
  });

  it('8. get_related_components resolves complementary resources', async () => {
    const res = await client.callTool({
      name: 'get_related_components',
      arguments: { id: 'gwd-ascii-stream', limit: 4 },
    });
    const data = parseToolJson(res);
    assert.equal(data.found, true);
    assert.equal(data.sourceId, 'gwd-ascii-stream');
    assert.ok(data.related.length >= 1 && data.related.length <= 4);
    assert.ok(data.related.every((r: any) => r.id !== 'gwd-ascii-stream'));
  });
});
