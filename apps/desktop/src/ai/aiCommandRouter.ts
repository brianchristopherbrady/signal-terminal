import type { FileSystemBridge } from '../fs/fileSystemBridge';
import type { ThemeName } from '../styles/themes';
import type { CustomCommand, DataObjectBridge, DynamicCommandDefinition, LlmBridge, LlmModelConfig, TerminalOutputInput } from '../terminal/terminalConfig';
import type { TerminalEntry, TerminalOutput } from '../terminal/terminalTypes';
import { createOutput } from './outputProtocol';

export interface ThemeCommandBridge {
  currentTheme: ThemeName;
  listThemes(): Array<{ name: ThemeName; label: string; description: string }>;
  setTheme(theme: ThemeName): void;
  isThemeName(value: string): value is ThemeName;
}

export interface ModelCommandBridge {
  currentModelId?: string;
  listModels(): LlmModelConfig[];
  setModel(modelId: string): void;
}

export interface CommandContext {
  commandId: string;
  cwd: string;
  fs: FileSystemBridge;
  data: DataObjectBridge;
  llm: LlmBridge;
  theme: ThemeCommandBridge;
  models: ModelCommandBridge;
  customCommands: CustomCommand[];
  dynamicCommands: DynamicCommandDefinition[];
  transcript: TerminalEntry[];
  emit(output: TerminalOutput): void;
  registerDynamicCommands(commands: DynamicCommandDefinition[]): void;
}

export async function runAiCommand(command: string, context: CommandContext): Promise<'success' | 'failed'> {
  const normalized = command.trim();

  if (!normalized || normalized === 'clear') {
    return 'success';
  }

  if (normalized === 'help' || normalized === 'ai help') {
    emitHelp(context);
    return 'success';
  }

  if (normalized === 'theme list') {
    emitThemeList(context);
    return 'success';
  }

  if (normalized.startsWith('theme set ')) {
    return setTheme(normalized, context);
  }

  if (normalized === 'model list') {
    emitModelList(context);
    return 'success';
  }

  if (normalized.startsWith('model set ')) {
    return setModel(normalized, context);
  }

  if (normalized === 'data list') {
    return listDataObjects(context);
  }

  if (normalized.startsWith('data inspect ')) {
    return inspectDataObject(normalized, context);
  }

  if (normalized.startsWith('ls')) {
    return runListDirectory(normalized, context);
  }

  if (normalized.startsWith('cat ') || normalized.startsWith('file preview ')) {
    return runFilePreview(normalized, context);
  }

  const customStatus = await runCustomCommand(normalized, context);
  if (customStatus) {
    return customStatus;
  }

  const dynamicStatus = await runDynamicCommand(normalized, context);
  if (dynamicStatus) {
    return dynamicStatus;
  }

  return runNaturalLanguage(normalized, context);
}

function emitHelp(context: CommandContext) {
  const customCommands = context.customCommands.map((command) => `\`${command.name}\``).join('  ');
  context.emit(createOutput({
    type: 'markdown',
    content: [
      'Available commands:',
      '`help`  `theme list`  `theme set <name>`  `model list`  `model set <id>`  `data list`  `data inspect <id>`  `ls <path>`  `cat <path>`  `clear`',
      customCommands ? `Host commands: ${customCommands}` : 'Host commands: none configured.',
      'Natural language is supported when an `llmBridge` is configured. Try: "build me a graph showing revenue by month".',
    ].join('\n'),
  }, context.commandId));
}

function emitThemeList(context: CommandContext) {
  context.emit(createOutput({
    type: 'table',
    columns: [
      { key: 'name', label: 'Theme' },
      { key: 'label', label: 'Label' },
      { key: 'description', label: 'Description' },
    ],
    rows: context.theme.listThemes(),
  }, context.commandId));
}

function setTheme(command: string, context: CommandContext): 'success' | 'failed' {
  const themeName = command.replace('theme set ', '').trim();
  if (!context.theme.isThemeName(themeName)) {
    context.emit(createOutput({ type: 'error', message: `Unknown theme: ${themeName}`, detail: 'Run `theme list` to see available themes.', recoverable: true }, context.commandId));
    return 'failed';
  }

  context.theme.setTheme(themeName);
  context.emit(createOutput({ type: 'status', status: 'success', message: `Theme set to ${themeName}.` }, context.commandId));
  return 'success';
}

function emitModelList(context: CommandContext) {
  const models = context.models.listModels();
  if (models.length === 0) {
    context.emit(createOutput({ type: 'status', status: 'warning', message: 'No LLM models configured by the host application.' }, context.commandId));
    return;
  }

  context.emit(createOutput({
    type: 'table',
    columns: [
      { key: 'id', label: 'Model' },
      { key: 'label', label: 'Label' },
      { key: 'provider', label: 'Provider' },
      { key: 'capabilities', label: 'Capabilities' },
    ],
    rows: models.map((model) => ({ ...model, capabilities: model.capabilities?.join(', ') ?? '' })),
  }, context.commandId));
}

function setModel(command: string, context: CommandContext): 'success' | 'failed' {
  const modelId = command.replace('model set ', '').trim();
  const exists = context.models.listModels().some((model) => model.id === modelId);
  if (!exists) {
    context.emit(createOutput({ type: 'error', message: `Unknown model: ${modelId}`, detail: 'Run `model list` to see models provided by the host application.', recoverable: true }, context.commandId));
    return 'failed';
  }

  context.models.setModel(modelId);
  context.emit(createOutput({ type: 'status', status: 'success', message: `Model set to ${modelId}.` }, context.commandId));
  return 'success';
}

async function listDataObjects(context: CommandContext): Promise<'success' | 'failed'> {
  try {
    const objects = await context.data.listObjects();
    context.emit(createOutput({
      type: objects.length > 0 ? 'table' : 'status',
      ...(objects.length > 0 ? {
        columns: [
          { key: 'id', label: 'ID' },
          { key: 'label', label: 'Label' },
          { key: 'mimeType', label: 'MIME' },
          { key: 'description', label: 'Description' },
        ],
        rows: objects,
      } : { status: 'warning', message: 'No data objects configured by the host application.' }),
    } as TerminalOutput, context.commandId));
    return 'success';
  } catch (error) {
    emitBridgeError(error, 'Data object list failed.', context);
    return 'failed';
  }
}

async function inspectDataObject(command: string, context: CommandContext): Promise<'success' | 'failed'> {
  const id = command.replace('data inspect ', '').trim();
  if (!id) {
    context.emit(createOutput({ type: 'error', message: 'Missing data object id.', detail: 'Usage: `data inspect <id>`.', recoverable: true }, context.commandId));
    return 'failed';
  }

  try {
    const object = await context.data.getObject(id);
    context.emit(createOutput({ type: 'json', data: object, collapsed: true }, context.commandId));
    return 'success';
  } catch (error) {
    emitBridgeError(error, 'Data object read failed.', context);
    return 'failed';
  }
}

async function runListDirectory(command: string, context: CommandContext): Promise<'success' | 'failed'> {
  const path = command.replace(/^ls\s*/, '').trim() || context.cwd;
  context.emit(createOutput({ type: 'status', status: 'running', message: `Listing ${path}...` }, context.commandId));

  try {
    const entries = await context.fs.listDirectory(path);
    context.emit(createOutput({
      type: 'table',
      columns: [
        { key: 'kind', label: 'Type' },
        { key: 'name', label: 'Name' },
        { key: 'size', label: 'Size', align: 'right', format: 'number' },
        { key: 'modifiedAt', label: 'Modified' },
      ],
      rows: entries.map((entry) => ({ ...entry })),
    }, context.commandId));
    return 'success';
  } catch (error) {
    emitBridgeError(error, 'File list failed.', context);
    return 'failed';
  }
}

async function runFilePreview(command: string, context: CommandContext): Promise<'success' | 'failed'> {
  const path = command.replace(/^(cat|file preview)\s*/, '').trim();
  if (!path) {
    context.emit(createOutput({ type: 'error', message: 'Missing file path.', detail: 'Usage: `cat <path>` or `file preview <path>`.', recoverable: true }, context.commandId));
    return 'failed';
  }

  context.emit(createOutput({ type: 'status', status: 'running', message: `Reading ${path}...` }, context.commandId));

  try {
    const preview = await context.fs.readFile(path);
    const content = typeof preview === 'string' ? preview : '[binary file]';
    context.emit(createOutput({ type: 'file-preview', path, preview: content, metadata: { bytes: content.length } }, context.commandId));
    return 'success';
  } catch (error) {
    emitBridgeError(error, 'File preview failed.', context);
    return 'failed';
  }
}

async function runCustomCommand(command: string, context: CommandContext): Promise<'success' | 'failed' | undefined> {
  const [name, ...args] = command.split(/\s+/);
  const customCommand = context.customCommands.find((item) => item.name === name);
  if (!customCommand) {
    return undefined;
  }

  try {
    const outputs = await customCommand.run({ command, args, cwd: context.cwd, data: context.data, llm: context.llm, modelId: context.models.currentModelId });
    outputs.forEach(context.emit);
    return 'success';
  } catch (error) {
    emitBridgeError(error, `Command failed: ${name}`, context);
    return 'failed';
  }
}

async function runDynamicCommand(command: string, context: CommandContext): Promise<'success' | 'failed' | undefined> {
  const [name, ...args] = command.split(/\s+/);
  const dynamicCommand = context.dynamicCommands.find((item) => item.name === name);
  if (!dynamicCommand) {
    return undefined;
  }

  return runNaturalLanguage([
    `Run the generated command \`${dynamicCommand.name}\`.`,
    dynamicCommand.description ? `Command description: ${dynamicCommand.description}` : '',
    args.length ? `Arguments: ${args.join(' ')}` : '',
  ].filter(Boolean).join('\n'), context);
}

async function runNaturalLanguage(input: string, context: CommandContext): Promise<'success' | 'failed'> {
  context.emit(createOutput({ type: 'status', status: 'running', message: 'Planning with LLM...' }, context.commandId));

  try {
    const dataObjects = await context.data.listObjects();
    const response = await context.llm.chat({
      input,
      cwd: context.cwd,
      modelId: context.models.currentModelId,
      dataObjects,
      transcript: context.transcript.map((entry) => ({ prompt: entry.prompt, command: entry.command, outputTypes: entry.outputs.map((output) => output.type) })),
      availableCommands: getAvailableCommands(context),
    });

    response.outputs.map((output) => hydrateOutput(output, context.commandId)).forEach(context.emit);
    if (response.createdCommands?.length) {
      context.registerDynamicCommands(response.createdCommands);
      context.emit(createOutput({
        type: 'table',
        columns: [
          { key: 'name', label: 'Created Command' },
          { key: 'description', label: 'Description' },
        ],
        rows: response.createdCommands.map((command) => ({ ...command })),
      }, context.commandId));
    }
    return 'success';
  } catch (error) {
    emitBridgeError(error, 'LLM planning failed.', context);
    return 'failed';
  }
}

function hydrateOutput(output: TerminalOutputInput, commandId: string): TerminalOutput {
  if (output.id && output.timestamp) {
    return { ...output, commandId: output.commandId ?? commandId } as TerminalOutput;
  }

  return {
    ...output,
    id: output.id ?? `out-${Date.now()}-${Math.random().toString(36).slice(2)}`,
    timestamp: output.timestamp ?? new Date().toISOString(),
    commandId: output.commandId ?? commandId,
  } as TerminalOutput;
}

function getAvailableCommands(context: CommandContext) {
  return [
    'help',
    'theme list',
    'theme set <name>',
    'model list',
    'model set <id>',
    'data list',
    'data inspect <id>',
    'ls <path>',
    'cat <path>',
    'clear',
    ...context.customCommands.map((command) => command.name),
    ...context.dynamicCommands.map((command) => command.name),
  ];
}

function emitBridgeError(error: unknown, fallbackMessage: string, context: CommandContext) {
  context.emit(createOutput({
    type: 'error',
    message: error instanceof Error ? error.message : fallbackMessage,
    detail: 'Provide the required bridge in SignalTerminalConfig from the host application.',
    recoverable: true,
  }, context.commandId));
}
