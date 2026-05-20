# @signal-terminal/react

Embeddable AI-native React terminal for structured inline output, host data objects, configurable LLM models, and natural-language workflows.

## Install

```bash
npm install @signal-terminal/react
```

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
      description: 'Current filtered orders from the host app',
      mimeType: 'application/json',
      data: orders,
    },
  ],
  llmModels: [
    { id: 'gpt-4.1', label: 'GPT-4.1', provider: 'openai', capabilities: ['analysis', 'charts'] },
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

## Configuration

`SignalTerminalConfig` supports:

- `cwd`, `prompt`, `theme`, `storageKey`, `welcomeMessage`
- `dataObjects` for simple in-memory host data
- `dataBridge` for remote/VM/app-backed objects
- `llmModels`, `defaultModelId`, `llmBridge`
- `commands` for host-defined terminal commands

Natural-language input is routed to `llmBridge.chat`. The bridge receives transcript context, available commands, selected model, and configured data object metadata. It returns typed terminal outputs such as text, markdown, code, table, Vega-Lite, ECharts, file preview, JSON inspector, status, and error blocks.

The bridge may also return `createdCommands`; those are registered for the current terminal session and future invocations route back through the LLM planner.

## Themes

Built-in themes:

- `midnight`
- `matrix`
- `ember`
- `high-contrast`

Users can run `theme list` and `theme set <name>` inside the terminal.

## Commands

Built-in commands include:

```text
help
theme list
theme set <name>
model list
model set <id>
data list
data inspect <id>
ls <path>
cat <path>
clear
```

Host apps can add commands through `config.commands`.
