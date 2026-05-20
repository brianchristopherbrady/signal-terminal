# Immersive Data Terminal Product Plan

## Working Name

**Signal Terminal**

Alternative names to revisit later: Atlas Terminal, Lens Terminal, Threadline, ConsoleLab, Vector Shell, CommandGraph.

## One-Line Pitch

A cinematic data terminal for builders who work with data and LLMs: command output becomes structured context, animated visualizations, layered dashboards, and agent-readable insight without leaving the shell.

## Product Thesis

Modern development work is no longer just command execution. It is a loop of commands, files, logs, APIs, cloud resources, datasets, charts, and LLM conversations. Existing terminals are excellent at streaming text, but weak at preserving meaning and almost entirely flat visually. AI coding agents are excellent at acting on code, but mostly treat terminal output as transient text. Data notebooks are excellent at analysis, but they are not terminal-native and rarely feel alive.

The opportunity is to build the missing surface:

> A real terminal where shell history, command outputs, animated data visualizations, and LLM agents share the same structured context and visual canvas.

This should not compete head-on with raw terminal emulators on speed or with BI tools on enterprise analytics. It should win the daily workflow for developers, data engineers, ML engineers, SREs, and AI builders who already live in shells but want data to become visible, dynamic, and explorable the moment it appears.

The product should feel less like a dashboard bolted beside a terminal and more like a visual instrument: terminal text, command blocks, charts, particle fields, maps, timelines, graphs, and LLM annotations can layer together with color, opacity, motion, and depth.

## Market Map

### Closest Terminal Competitors

- **Warp**: agentic development terminal with terminal/agent modes, blocks, code editing, cloud agents, MCP, model choice, team knowledge, and third-party CLI agent support.
- **Wave Terminal**: graphical terminal workspace with file previews, file editing, web browsing, widgets, layouts, SSH, remote files, and AI assistance.
- **WezTerm, Ghostty, iTerm2, Windows Terminal, Tabby, Hyper**: strong terminal emulators with panes, tabs, performance, configurability, and extensibility, but not deeply LLM-native or data-viz-first.

### Closest AI Agent Competitors

- **Claude Code**: terminal/IDE/Slack/web coding agent for repo analysis, edits, tests, PRs, and command-line workflows.
- **OpenAI Codex**: coding agent with CLI/cloud workflows, MCP, hooks, skills, subagents, approvals, and non-interactive operation.
- **Gemini CLI**: open-source terminal AI agent with file tools, shell tools, web tools, MCP, checkpoints, custom context, and structured output modes.
- **Aider**: mature CLI pair programmer with repo maps, git integration, testing, linting, and local/cloud model support.
- **Crush**: terminal-native multi-model agent with LSP context, MCP support, sessions, permissions, and cross-platform operation.

### Closest Data/Visualization Competitors

- **Hex**: strongest overlap on LLM + data visualization, with agentic notebooks, SQL/Python cells, semantic models, charts, dashboards, apps, and self-serve conversational analytics.
- **Observable, Jupyter, Deepnote, Databricks notebooks, VS Code notebooks**: strong interactive data environments, but not terminal-first.
- **Streamlit, Evidence, Superset, Metabase, DuckDB UI, MotherDuck**: strong data apps/query/viz surfaces, but not command-line-native.
- **VisiData, Textual, Rich, Bubble Tea, plotext**: proof that useful visual interfaces can live near terminal workflows, but these are tools/frameworks rather than an integrated terminal platform.

## Differentiation

The winning wedge is **command output to immersive insight**.

Signal Terminal should own the sentence:

> I ran a command, and the terminal turned the output into a living visualization I can inspect, remix, and ask an LLM about.

Examples:

- `gh pr list --json ...` becomes a sortable table, bottleneck chart, and LLM summary of stuck PRs.
- `kubectl get pods -A -o json` becomes a cluster health dashboard and anomaly report.
- `pytest --json-report` becomes a test failure map and repair plan.
- `python train.py` streams live metrics into animated loss landscapes, sparklines, and anomaly overlays while the LLM explains regressions.
- `duckdb -json` or SQL query output becomes an interactive chart without leaving the shell.
- `tail -f service.log` becomes a glowing event timeline where error clusters pulse under translucent terminal output.
- Embedding or vector-search results become an explorable 2D/3D projection with selected points linked back to source text.
- A user selects any block and asks, "What changed from the last run?"

The product is not just an AI terminal. It is a terminal that creates durable structured context and visual experiences for humans and agents.

## Target Users

### Primary

- Data engineers inspecting ETL outputs, data quality, query results, cloud jobs, and logs.
- ML engineers running experiments, training jobs, evaluation scripts, and notebooks-adjacent workflows.
- Full-stack/backend developers debugging APIs, tests, build output, JSON responses, and database data.
- SREs/devops engineers investigating logs, Kubernetes state, cloud resources, incidents, and metrics.

### Secondary

- AI app builders inspecting model outputs, traces, evals, embeddings, and prompts.
- Developer relations and technical educators creating reproducible terminal walkthroughs.
- Security engineers reviewing scan results, audit logs, SBOMs, and suspicious command output.

## Core Product Principles

1. **Terminal first**: It must run real shells and respect existing command-line workflows.
2. **Structured by default**: Text remains text, but recognized data becomes typed records.
3. **Visual as a first-class medium**: Visualizations are not secondary reports; they are part of the terminal surface.
4. **Motion with meaning**: Animation, opacity, glow, depth, and transitions must reveal state, change, density, uncertainty, or focus.
5. **Agent-readable history**: The LLM should inspect command blocks, structured data, files, charts, animation states, and user selections.
6. **Provenance everywhere**: Every insight should trace back to commands, files, timestamps, outputs, and visual transforms.
7. **Local-first trust**: User data and command history should remain local unless explicitly sent to a model/provider.
8. **Composable, not magical**: Users should be able to pipe, export, pin, rerun, diff, remix, and script behaviors.

## Core Concepts

### Command Block

A durable unit containing:

- command text
- shell and cwd
- start/end time
- stdout/stderr streams
- exit code
- environment summary
- detected output type
- parsed structured data
- generated views: table, chart, JSON tree, log viewer, markdown, image, diff
- linked LLM conversations
- user annotations and pins

### Structured Output

Any command output that can be parsed into typed records or semantic events:

- JSON / JSONL / NDJSON
- CSV / TSV
- Markdown tables
- common CLI tables
- test reports
- logs
- traces
- metrics streams
- SQL results
- git/gh output
- kubectl/docker/cloud CLI output

### Visual Block

A rendered view over structured output:

- table
- schema explorer
- JSON tree
- log timeline
- animated event stream
- histogram
- bar chart
- line chart
- scatter plot
- heatmap
- force-directed graph
- network topology
- embeddings map
- geospatial map
- flame/timeline view
- particle field
- radial cluster
- 3D point cloud
- animated metric surface
- diff view
- status board

### Immersive Canvas

A layered visual mode where terminal text and data visuals share the same surface:

- terminal text layer rendered with adjustable opacity, blur, glow, and depth
- data visualization layer rendered with SVG, Canvas, or WebGL depending on complexity
- annotation layer for LLM callouts, selections, thresholds, and provenance
- interaction layer for hover, brushing, zooming, filtering, and cross-highlighting
- timeline layer for animations, replay, and live-streaming data

The canvas should support "visual modes" that users can switch per block or session:

- **Focus Mode**: terminal text foreground, subtle visualization behind it.
- **Analysis Mode**: table/chart foreground, terminal text tucked but visible.
- **Ambient Mode**: animated visualization full-bleed with translucent command context.
- **Dashboard Mode**: pinned visual blocks arranged as a live workspace.
- **Replay Mode**: command output and visualization animate over time.

### Agent Context Pack

The minimal bundle sent to an LLM for a user request:

- selected command block(s)
- visible chart/table state
- relevant files or snippets
- cwd/repo metadata
- recent commands
- user prompt
- allowed tools and permission policy

## Main User Workflows

### 1. Inspect Command Output

1. User runs a command.
2. Terminal captures output into a command block.
3. Parser detects JSON/CSV/table/log/plain text.
4. UI renders terminal text plus richer views.
5. User toggles between raw, table, chart, and schema.
6. User asks the LLM a question about the block.

### 2. Visualize Data From the Shell

1. User runs a command that emits structured data.
2. App infers columns, types, cardinality, and time fields.
3. App suggests useful chart types and immersive visual modes.
4. User picks a chart, asks the agent to choose, or switches into canvas mode.
5. Chart is pinned to the session or dashboard.
6. User adjusts color, opacity, motion, field mappings, and layering without leaving the terminal.

### 3. Compare Runs

1. User selects two command blocks.
2. App detects compatible schemas or log types.
3. UI displays row deltas, metric changes, failures fixed/regressed.
4. LLM summarizes meaningful changes.

### 4. Agent-Assisted Debugging

1. User runs a failing command.
2. Terminal captures error output, exit code, cwd, and relevant files.
3. User asks the agent to explain or fix.
4. Agent proposes commands/edits with approval gates.
5. App records actions as part of the session.

### 5. Live Monitoring

1. User runs a long-running command or watch mode.
2. Output streams into charts, log views, and animated canvas layers in real time.
3. App highlights anomalies, threshold crossings, bursts, clusters, and state changes.
4. Agent can summarize changes over a time window.

### 6. Immersive Visual Exploration

1. User selects a structured command block.
2. App opens an immersive canvas with terminal text overlaid above the visualization.
3. User brushes points, filters series, changes opacity, or scrubs time.
4. Related terminal lines and source rows cross-highlight.
5. User asks the LLM to explain the visible pattern or generate a new visual mapping.

### 7. Terminal Notebook

1. User creates a session around a task.
2. Each command becomes a replayable block.
3. User annotates blocks, pins charts, and asks LLM questions.
4. Session can be exported as markdown, HTML, JSONL, or a shareable local bundle.

## MVP Scope

The MVP should prove the wedge without boiling the ocean.

### MVP Must Have

- Desktop app shell built with Tauri, React, TypeScript, and a real pseudo-terminal.
- Command block capture with command, stdout, stderr, exit code, cwd, and duration.
- Block-based history UI.
- Parsers for JSON, NDJSON, CSV, TSV, and simple markdown/CLI tables.
- Raw output, table view, JSON tree view.
- Chart generation for structured data: bar, line, scatter, histogram.
- Immersive canvas mode with terminal text overlay above at least one animated visualization type.
- Visual style controls for color scale, opacity, animation speed, and text overlay intensity.
- LLM side panel that can answer questions about selected blocks.
- Local session persistence.
- Export session to markdown and JSONL.
- Basic permission model for LLM-suggested shell commands.

### MVP Nice To Have

- DuckDB-backed querying over command outputs.
- Chart recommendation by heuristics plus LLM.
- LLM-generated visualization specs with editable field mappings.
- Diff two compatible blocks.
- Pin blocks/charts to a dashboard lane.
- WebGL-backed visualizations for large point clouds, network graphs, and embeddings.
- Built-in sample commands/datasets for demo mode.
- Model adapters for OpenAI-compatible APIs, Anthropic, and local Ollama.

### Explicit Non-Goals For MVP

- Full terminal emulator parity with WezTerm/Ghostty.
- Cloud agent orchestration.
- Team collaboration.
- Enterprise auth/admin.
- Full notebook replacement.
- Full BI semantic modeling.
- Arbitrary plugin marketplace.

## Recommended Technical Strategy

### Phase 0 Recommendation

Start with a **desktop-first Tauri app** using React + TypeScript for the UI and Rust/Tauri for native shell, storage, filesystem, and OS integration.

Reasoning:

- The product is a terminal, so the app should be desktop-native from day one.
- React still gives fast UI iteration inside the Tauri webview.
- xterm.js is mature and works well as the terminal rendering layer inside React.
- Tauri lets us introduce native capabilities incrementally without rewriting the UI.
- Mock command blocks can be used only as a short staging step while the Rust PTY bridge comes online.

### Product Direction

- Desktop shell: **Tauri + Rust PTY backend**.
- UI layer: **React + TypeScript** inside the Tauri webview.
- Terminal: **xterm.js**.
- Standard charts: **ECharts** for dashboard-quality charts, plus **Vega-Lite** for declarative chart specs.
- Immersive graphics: **Canvas/WebGL** through PixiJS, deck.gl, regl, or Three.js depending on the visualization.
- Animation: **Framer Motion** for UI transitions and a dedicated render loop for canvas/WebGL views.
- Tables: **TanStack Table**.
- Local data: **DuckDB WASM** or embedded DuckDB through backend.
- Persistence: **SQLite** for sessions and metadata, file-backed blobs for raw output.
- LLM providers: OpenAI-compatible, Anthropic, Azure OpenAI, Gemini, Ollama/LM Studio.
- Tool protocol: native tool registry plus MCP client support.

## Architecture

### High-Level Components

```text
UI Shell
  - Workspace layout
  - Terminal pane
  - Command block timeline
  - Visual block renderer
  - Immersive canvas renderer
  - Layer controls
  - Agent side panel
  - Dashboard/pinned views

Session Engine
  - Command lifecycle tracking
  - Stream capture
  - Block persistence
  - Replay/export

Parser Engine
  - Output detection
  - JSON/CSV/table/log parsers
  - Schema inference
  - Type coercion
  - Parser confidence scoring

Visualization Engine
  - Table rendering
  - Chart recommendation
  - Chart spec generation
  - Visual scene graph
  - Canvas/WebGL render adapters
  - Animation timeline
  - Cross-highlighting between terminal text and visuals
  - Dashboard layout

Agent Runtime
  - Context packing
  - Provider adapters
  - Tool registry
  - Permissions/approvals
  - Conversation persistence

Shell Backend
  - PTY process management
  - Shell integration hooks
  - cwd/env detection
  - Stream multiplexing

Storage Layer
  - SQLite metadata
  - Raw output blobs
  - Parsed datasets
  - Session exports
```

### Data Model

```ts
type Session = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  workspacePath: string;
  shell: string;
};

type CommandBlock = {
  id: string;
  sessionId: string;
  command: string;
  cwd: string;
  shell: string;
  startedAt: string;
  endedAt?: string;
  exitCode?: number;
  stdoutRef: string;
  stderrRef: string;
  detectedType: OutputType;
  parserConfidence: number;
  parsedDatasetId?: string;
  views: VisualView[];
  annotations: Annotation[];
};

type ParsedDataset = {
  id: string;
  blockId: string;
  format: 'json' | 'ndjson' | 'csv' | 'tsv' | 'table' | 'log';
  schema: DatasetField[];
  rowCount: number;
  storageRef: string;
};

type VisualView = {
  id: string;
  blockId: string;
  kind:
    | 'raw'
    | 'table'
    | 'json-tree'
    | 'bar'
    | 'line'
    | 'scatter'
    | 'histogram'
    | 'heatmap'
    | 'log-timeline'
    | 'event-stream'
    | 'network-graph'
    | 'embedding-map'
    | 'point-cloud-3d'
    | 'particle-field'
    | 'metric-surface'
    | 'diff'
    | 'immersive-canvas';
  title: string;
  spec: unknown;
  pinned: boolean;
};

type ImmersiveScene = {
  id: string;
  blockId: string;
  title: string;
  layers: VisualLayer[];
  camera: SceneCamera;
  timeline: SceneTimeline;
  theme: VisualTheme;
};

type VisualLayer = {
  id: string;
  kind: 'terminal-text' | 'chart' | 'particles' | 'graph' | 'surface' | 'annotations' | 'selection';
  sourceViewId?: string;
  opacity: number;
  blendMode: 'normal' | 'screen' | 'multiply' | 'overlay' | 'additive';
  zIndex: number;
  motion?: MotionSpec;
  style: Record<string, unknown>;
};

type AgentConversation = {
  id: string;
  sessionId: string;
  linkedBlockIds: string[];
  messages: AgentMessage[];
  provider: string;
  model: string;
};
```

### Parser Pipeline

1. Capture raw stdout/stderr.
2. Detect format using fast deterministic checks.
3. Parse into records when confidence is high.
4. Infer schema and basic stats.
5. Generate default views.
6. Store raw + parsed forms.
7. Expose selected blocks to the agent context pack.

Initial parser order:

1. JSON object/array
2. NDJSON
3. CSV/TSV
4. Markdown table
5. Common aligned CLI table
6. Logs with timestamp detection
7. Plain text fallback

### Chart Recommendation Heuristics

- Time column + numeric column: line chart.
- Categorical column + numeric column: bar chart.
- Two numeric columns: scatter plot.
- One numeric column: histogram.
- Low-cardinality categories: grouped/stacked bar.
- Timestamped log events: timeline.
- Unknown/high-cardinality data: table first.

### LLM Context Packing

The agent should never receive the whole universe by default. Context is built from:

- selected block raw output, clipped by token budget
- parsed schema and row samples
- summary stats
- chart spec and visible filters
- user annotations
- recent command summaries
- relevant cwd/repo metadata
- allowed tools

For large datasets, the context pack should include schema, samples, stats, and a query tool rather than all rows.

## Security and Trust

### Local-First Defaults

- Sessions stored locally.
- Raw outputs never sent to LLM unless user asks or enables auto-context.
- Provider configuration explicit.
- Support local models through Ollama/LM Studio.

### Command Approval

- LLM can propose commands.
- User approves before execution by default.
- Dangerous commands require stronger confirmation.
- Per-workspace trust settings.
- Audit log for agent actions.

### Secret Handling

- Detect likely secrets in command output before sending context to LLM.
- Redaction preview for agent context.
- Do not persist environment variables wholesale.
- Store provider keys in OS credential store for desktop build.

## UX Layout

### Default Screen

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ Top Bar: workspace, session, model, command palette                         │
├───────────────────────────────┬────────────────────────────────────────────┤
│ Layered Terminal Canvas       │ Agent / Visual Inspector                    │
│                               │                                            │
│ [Terminal text layer]         │ Ask about selected block                    │
│ [Animated data layer]         │ Context chips                              │
│ [LLM annotation layer]        │ Visual mappings                            │
│                               │ Layer controls: color/opacity/motion        │
│ [Command block timeline]      │ Suggested actions                          │
├───────────────────────────────┴────────────────────────────────────────────┤
│ Terminal Input / xterm                                                      │
└────────────────────────────────────────────────────────────────────────────┘
```

### Interaction Details

- Command blocks are collapsible.
- Each block has raw/table/chart/ask/export actions.
- Tables have sort, filter, column type controls, and chart button.
- Charts can be edited through field pickers.
- Immersive canvas layers expose opacity, blend mode, color scale, motion, and z-order controls.
- Terminal text can float above visualizations as a translucent, readable overlay.
- Brushing a visual mark highlights the source row and related terminal lines.
- Live streams can animate as pulses, trails, bursts, flows, and density fields.
- Agent panel uses selected blocks as visible context chips.
- Pinned charts appear in a dashboard view.
- Keyboard-first command palette exposes all actions.

## Implementation Roadmap

### Milestone 1: Desktop App Foundation

Goal: Prove command blocks and the layered visual terminal surface feel good.

Deliverables:

- Tauri + React + TypeScript app.
- Mock command runner with sample command blocks.
- Block timeline UI.
- JSON/CSV parser in frontend.
- Table and chart views over sample outputs.
- Immersive canvas prototype with terminal text over animated sample data.
- Visual layer controls for opacity, color, and motion speed.
- Static agent side panel mock.

Exit criteria:

- Demo can show JSON command output becoming a table, chart, and animated layered visualization.
- User can select a block and see context metadata.
- User can keep terminal text readable while animated data moves behind or beneath it.

### Milestone 2: Real Local Command Execution

Goal: Run real commands locally through the desktop backend.

Deliverables:

- Rust command service exposed through Tauri commands/events.
- PTY integration for Windows PowerShell first, then CMD, WSL, bash, and zsh.
- PowerShell support on Windows.
- Command start/end capture.
- stdout/stderr streaming.
- exit code capture.
- Basic session persistence in local SQLite or file-backed JSON.

Exit criteria:

- User can run `dir`, `git status`, `node --version`, and JSON-producing commands.
- Outputs appear as durable blocks.

### Milestone 3: Parser and Visualization Core

Goal: Make data visualization the product wedge and visual identity.

Deliverables:

- Parser registry.
- JSON, NDJSON, CSV, TSV, markdown table parsers.
- Schema inference.
- Table view with sorting/filtering.
- Chart recommendation heuristics.
- Bar, line, scatter, histogram charts.
- Immersive visual presets for logs, time series, point clouds, and categorical flows.
- Canvas/WebGL renderer adapter behind the visual scene graph.
- Cross-highlighting between visuals, rows, and terminal text.
- Export block data as CSV/JSON.

Exit criteria:

- Common CLI data outputs render without manual setup.
- User can turn parsed data into a chart or animated canvas in one click.

### Milestone 4: LLM Context and Chat

Goal: Make the LLM useful over command outputs.

Deliverables:

- Provider abstraction.
- OpenAI-compatible adapter first.
- Optional Anthropic adapter.
- Agent side panel.
- Context chips for selected blocks.
- Context preview before send.
- Ask/explain/summarize/fix prompt templates.
- Conversation persistence linked to blocks.

Exit criteria:

- User can ask, "What does this output mean?" and get an answer grounded in the selected block.
- User can ask for a chart recommendation.

### Milestone 5: Data Engine

Goal: Query command outputs like local datasets.

Deliverables:

- DuckDB integration.
- Load parsed outputs into queryable tables.
- Query panel for selected dataset.
- LLM tool for safe read-only SQL over parsed outputs.
- Cross-block comparison for compatible schemas.

Exit criteria:

- User can run SQL against prior command outputs.
- Agent can answer aggregate questions without stuffing all rows into context.

### Milestone 6: Desktop Hardening

Goal: Turn the prototype into a credible desktop terminal.

Deliverables:

- Hardened Rust PTY backend.
- SQLite storage.
- OS keychain for provider credentials.
- Auto-update strategy.
- App settings.
- Basic Windows/macOS/Linux packaging.

Exit criteria:

- App installs and runs real local shells on Windows, macOS, and Linux.
- Sessions persist across restarts.

### Milestone 7: Agent Actions and MCP

Goal: Move from chat about output to agentic workflows.

Deliverables:

- Tool approval UI.
- Shell command proposal/execution flow.
- File read/write tools with permissions.
- MCP client support.
- Per-workspace trust settings.
- Audit log.

Exit criteria:

- Agent can propose commands and edits with user approval.
- Agent can use configured MCP tools.

### Milestone 8: Polish and Beta

Goal: Make it feel sleek, stable, and demoable.

Deliverables:

- Command palette.
- Keyboard shortcuts.
- Theme system.
- Visual theme presets for sleek cinematic, dense analytical, low-light operations, and presentation modes.
- Demo datasets and guided examples.
- Error states and recovery.
- Performance pass for large outputs.
- Privacy/redaction UI.
- Documentation and landing README.

Exit criteria:

- Beta users can use it for daily lightweight workflows.
- Product demo clearly shows differentiation in under two minutes.
- Product demo has an unmistakable visual signature: terminal text over animated data, not ordinary charts beside a terminal.

## First Prototype Demo Script

The first public-feeling demo should be visually unmistakable:

1. Run a command that returns JSON, such as GitHub PRs, package audit output, or sample sales data.
2. Terminal captures it as a command block.
3. App auto-renders a table.
4. User switches to immersive mode and sees terminal text floating over an animated visualization.
5. User adjusts opacity and color scale while the source rows cross-highlight.
6. User asks: "What stands out?"
7. LLM summarizes visible patterns and cites the command block.
8. User pins the animated view to a mini dashboard.
9. User exports the session as markdown plus visual spec JSON.

## Suggested Sample Data Commands

For demos without external dependencies:

```powershell
node scripts/sample-sales.js --format json
node scripts/sample-logs.js --format ndjson
node scripts/sample-tests.js --format json
node scripts/sample-network.js --format json
node scripts/sample-embeddings.js --format json
```

Later, real-world examples:

```powershell
gh pr list --json number,title,author,updatedAt,reviewDecision,state
kubectl get pods -A -o json
npm audit --json
pytest --json-report
docker stats --no-stream --format json
```

## Technology Decisions

### Start Now

- Tauri
- Vite
- React
- TypeScript
- xterm.js
- ECharts
- PixiJS or regl for 2D Canvas/WebGL visual layers
- Three.js for optional 3D point clouds and surfaces
- Framer Motion for interface transitions
- TanStack Table
- Zod for data validation
- Zustand or Redux Toolkit for UI/session state
- Rust/Tauri commands and events
- Rust PTY crate for command execution

### Later

- DuckDB
- deck.gl or maplibre for geospatial layers
- MCP client
- OS keychain
- Auto-updater

## Repository Structure Proposal

```text
terminal/
  docs/
    product-plan.md
    architecture.md
    roadmap.md
  apps/
    desktop/
  packages/
    parser-engine/
    viz-engine/
    agent-runtime/
    session-store/
    shared-types/
  scripts/
    sample-sales.js
    sample-logs.js
    sample-tests.js
```

For the immediate next step, start with only:

```text
terminal/
  docs/product-plan.md
  package.json
  apps/desktop/
```

## Risks and Mitigations

### Risk: Terminal Emulator Complexity

Mitigation: Do not aim for full emulator parity initially. Use xterm.js and focus on captured command blocks and rich output.

### Risk: Parser Fragility

Mitigation: Use confidence scoring, raw fallback, and explicit user override. Prefer structured formats when available.

### Risk: LLM Privacy Concerns

Mitigation: Local-first storage, context preview, redaction, provider choice, and local model support.

### Risk: Competing With Warp

Mitigation: Position around data/visual insight, not general AI coding terminal. Integrate with existing CLI agents rather than replacing them.

### Risk: Too Many Personas

Mitigation: MVP targets developer/data engineer workflows only. SRE/ML/security examples come after core loop works.

### Risk: Charting Becomes Too Manual

Mitigation: Heuristic recommendations first, then LLM-assisted chart specs later.

### Risk: Visuals Become Spectacle Without Insight

Mitigation: Every animated preset must map motion, color, opacity, or depth to a real data attribute or state change. Keep provenance, source rows, and raw terminal text one interaction away.

### Risk: WebGL Performance Problems

Mitigation: Use SVG/ECharts for small standard charts, Canvas for medium animated views, and WebGL only when scale or visual effect requires it. Add row sampling and level-of-detail controls early.

## Success Metrics

### Prototype Metrics

- Time from command output to useful table: under 1 second for small outputs.
- Time from structured output to chart or immersive visual: under 2 clicks.
- Terminal text remains readable over animated visual layers at default opacity settings.
- Prototype sustains smooth animation on sample datasets without blocking terminal input.
- LLM context preview understandable without docs.
- Demo can be completed in under 2 minutes.

### Beta Metrics

- Percentage of command blocks parsed into structured views.
- Chart creation rate per session.
- Immersive mode activation rate.
- Percentage of visual interactions that lead to follow-up command, query, or LLM question.
- Ask-about-output usage rate.
- Repeat sessions per user per week.
- Export/share usage.
- User-reported time saved in debugging/analysis tasks.

## Pricing/Business Hypothesis

Start developer-first and local-first.

Possible model:

- Free local app with BYO model keys.
- Pro subscription for managed model credits, sync, advanced agents, cloud session backup.
- Team plan for shared sessions, org policy, shared MCP/tool configs, audit logs.
- Enterprise for private deployment, SSO, compliance, model routing, and admin controls.

Do not monetize too early. The first milestone is a product loop people love.

## Brand Direction

The product should feel precise, cinematic, and powerful. It should not feel like a toy chat wrapper or a conventional BI dashboard.

Visual tone:

- Dense but readable.
- Dark and light themes.
- Strong typography.
- Minimal chrome.
- Terminal text layered over visualizations with intentional opacity, contrast, and depth.
- Charts and animated scenes integrated into command history, not floating as decorative cards.
- Rich color systems that encode data state: severity, density, recency, confidence, category, and selection.
- Motion used for state changes, streaming data, anomaly bursts, graph layout, and replay.
- Canvas/WebGL scenes should feel high-end but still inspectable.
- Clear provenance and context indicators.

Voice:

- Direct.
- Technical.
- Confident.
- No hype about replacing developers.
- Emphasis on seeing, understanding, and acting.

## Immediate Next Build Step

Build the desktop React prototype with:

1. Tauri app shell.
2. React workspace layout.
3. Layered terminal canvas.
4. Mock command timeline.
5. Sample JSON/CSV/NDJSON outputs.
6. Parser engine.
7. Table and chart views.
8. One animated visual mode with terminal text overlay.
9. Visual controls for opacity, color, blend mode, and animation speed.
10. Mock agent panel with selected block and visible-scene context.

Once the interaction feels right, wire the Tauri backend to a real PTY and make PowerShell the first supported shell.
