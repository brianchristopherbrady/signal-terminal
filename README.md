# Signal Terminal

An embeddable AI-native terminal for web applications where command output can become structured text, charts, tables, file previews, graphs, and LLM-ready insight without leaving the shell flow.

The product plan lives in [docs/product-plan.md](docs/product-plan.md).

## Embedding

The terminal is now prepared as a React component under `apps/desktop`. It has no application window chrome, title bar, traffic-light buttons, side panels, or dashboard shell. Host web applications can place it inside any page or VM workspace container.

```tsx
import { TerminalApp, type SignalTerminalConfig } from '@signal-terminal/react';
import '@signal-terminal/react/styles.css';

const config: SignalTerminalConfig = {
	cwd: '~/workspace',
	prompt: 'analyst@vm:~/workspace$',
	theme: 'midnight',
	dataObjects: [
		{
			id: 'orders',
			label: 'Orders',
			description: 'Current filtered orders from the host application',
			mimeType: 'application/json',
			data: orders,
			schema: orderSchema,
		},
	],
	llmModels: [
		{ id: 'gpt-4.1', label: 'GPT-4.1', provider: 'openai', capabilities: ['analysis', 'charts'] },
		{ id: 'claude-3.7-sonnet', label: 'Claude 3.7 Sonnet', provider: 'anthropic', capabilities: ['analysis'] },
	],
	defaultModelId: 'gpt-4.1',
	llmBridge: {
		async chat(request) {
			return fetch('/api/terminal/llm', {
				method: 'POST',
				headers: { 'content-type': 'application/json' },
				body: JSON.stringify(request),
			}).then((response) => response.json());
		},
	},
};

export function EmbeddedTerminal() {
	return <TerminalApp config={config} />;
}
```

Host applications can wire data in two ways:

- `dataObjects`: simple in-memory objects from the current page/session.
- `dataBridge`: an adapter for remote objects, VM files, database-backed objects, or app-specific resources.

LLM integration is also host-owned. Provide `llmModels` for selectable models and an `llmBridge` that accepts natural-language requests and returns typed terminal outputs. Users can type normal requests such as “build me a graph detailing latency by region” and the host LLM bridge can decide which data objects, tools, commands, or visualization specs to use. The bridge may also return `createdCommands`; those commands are registered for the current terminal session and future invocations are routed back through the LLM planner.

## Terminal Behavior

The component implements a terminal-like transcript renderer backed by typed output events. Commands appear in scrollback, streamed status lines render inline, visual blocks stay inside the terminal output stream, and the active prompt resumes immediately beneath charts/tables/graphs.

Production boundaries:

- The app does not ship with bundled sample datasets or auto-running commands.
- Local file access is routed through host-provided bridge interfaces and fails closed when not configured.
- AI/natural-language requests are routed to the host `llmBridge` rather than returning generated placeholder analysis.
- Visualization renderers still validate structured output specs and fail safely inline.

Useful shell commands:

```text
ai help
data list
data inspect <id>
model list
model set <id>
theme list
theme set midnight
theme set matrix
theme set ember
theme set high-contrast
clear
```

Implemented output block types include text, markdown, code, table, Vega-Lite-shaped charts, ECharts-shaped graphs, file previews, JSON inspectors, status lines, and errors.

## Development

For local web development:

- Node.js 20 or newer
- npm 10 or newer

```powershell
npm install
npm run dev
```

```powershell
npm run build
```

## Publishing

The embeddable package is published from `apps/desktop` as `@signal-terminal/react`.

```powershell
npm run build --workspace apps/desktop
npm pack --workspace apps/desktop
npm publish --workspace apps/desktop --access public
```

The publish build emits:

- `dist/index.js`
- `dist/index.cjs`
- `dist/index.d.ts`
- `dist/styles.css`

React and React DOM are peer dependencies. Host applications import the component and stylesheet from the package and provide data/LLM bridge configuration.

## GitHub

This repository is intended to be pushed as the source for the package and playground app. The package artifact itself is built during `prepublishOnly`; checked-in source should include the package configuration, source files, README documentation, and build scripts, but not `node_modules`.

The current priority is web-app embedding on VM-backed applications. PTY execution, VM file access, and privileged tools should be supplied by the host app through bridge interfaces rather than being assumed by the terminal component.
