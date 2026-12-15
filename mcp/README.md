# GWD-Design MCP Server (`mcp/`)

Local Model Context Protocol (MCP) server exposing GoWorld.Digital's unified visual design catalog (`web/public/data/catalog.json`) to AI coding agents (Antigravity, Claude Desktop, Cursor, VS Code) with strict **Commons Clause license-gate enforcement**.

## Quick Start

```bash
# 1. Build the unified catalog from the repository root
python scripts/build_catalog.py

# 2. Install dependencies, compile TypeScript, and run tests
cd mcp
npm install
npm test
```

## Available Tools (8)

| Tool | Purpose |
|---|---|
| `search_components` | Search catalog resources by free-text query, section, category, framework, status, `commercialUse`, or `liveOnly`. |
| `get_component` | Fetch structured metadata, controls, props schema, accessibility notes, and license clearance by `id`, `slug`, or `alias`. |
| `get_component_code` | Return verified code variants for cleared GWD components. **License-gated:** refuses code emission and returns a structured license notice whenever `commercialUse === "restricted-no-redistribution"` or `codeVariants` has zero verified entries. |
| `get_component_prompt` | Return the structured AI implementation prompt and machine-readable `aiContext` for clean-room authoring. |
| `get_installation_instructions` | Return install command, imports, configuration, usage snippet, dependencies, and requirements. |
| `search_design_patterns` | Search AI design recipes, Apache-2.0 OpenDesign craft rulebooks, CC0 page-type blueprints, and CC0 design-prompts references. |
| `get_design_system` | Retrieve complete design system tokens (`colors`, `typography`, `spacing`, `radii`, `shadows`, `borders`, `motion`, `breakpoints`, `accessibility`), or omit `id` to list all systems. |
| `get_related_components` | Resolve complementary components, blocks, effects, and reference studies around a target resource. |

## License Firewall Policy

- **Cleared GWD Originals (`commercialUse: "cleared"`, `verified: true`):** Full code retrieval via `get_component_code`.
- **Restricted Link-Only References (`react-bits`, `canvas-ui`, `solid-bits`, `vue-bits`, `openshaders`):** `get_component_code` always returns `allowed: false`, `blocked: true`, `reason: "LICENSE_FIREWALL_RESTRICTED_NO_REDISTRIBUTION"`, and `codeVariants: []`.
- **Prompt Specs & Pending Pilots (`design-prompts`, `AD-0001`, `AD-0002`, `factory/example-industrial`):** Returns `NO_VERIFIED_CODE_VARIANTS` and directs agents to `get_component_prompt`.

## Client Configuration Example (Stdio)

```json
{
  "mcpServers": {
    "gwd-design": {
      "command": "node",
      "args": ["C:/Users/conta/Documents/AntiGravity-Data/GWD-Design/mcp/dist/index.js"],
      "env": {
        "GWD_CATALOG_PATH": "C:/Users/conta/Documents/AntiGravity-Data/GWD-Design/web/public/data/catalog.json"
      }
    }
  }
}
```
