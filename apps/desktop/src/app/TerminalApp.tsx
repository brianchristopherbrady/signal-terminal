import { useEffect, useState } from 'react';
import { runAiCommand } from '../ai/aiCommandRouter';
import { UnavailableFileSystemBridge } from '../fs/fileSystemBridge';
import { applyTheme, getStoredTheme, isThemeName, themes, type ThemeName } from '../styles/themes';
import { createCommandHistory, nextHistory, previousHistory, pushHistory, type CommandHistory } from '../terminal/commandHistory';
import { createStaticDataObjectBridge, EmptyDataObjectBridge, UnavailableLlmBridge, type DynamicCommandDefinition, type SignalTerminalConfig } from '../terminal/terminalConfig';
import { TerminalPrompt } from '../terminal/TerminalPrompt';
import { TerminalShell } from '../terminal/TerminalShell';
import { TerminalTranscript } from '../terminal/TerminalTranscript';
import type { TerminalEntry, TerminalOutput } from '../terminal/terminalTypes';

const defaultConfig = {
  cwd: '~',
  storageKey: 'signal-terminal-theme',
} satisfies SignalTerminalConfig;

let commandCounter = 0;

export function TerminalApp({ config = defaultConfig }: { config?: SignalTerminalConfig }) {
  const cwd = config.cwd ?? defaultConfig.cwd;
  const prompt = config.prompt ?? `user@ai-terminal:${cwd}$`;
  const fileSystemBridge = new UnavailableFileSystemBridge();
  const dataBridge = config.dataBridge ?? (config.dataObjects ? createStaticDataObjectBridge(config.dataObjects) : new EmptyDataObjectBridge());
  const llmBridge = config.llmBridge ?? new UnavailableLlmBridge();
  const llmModels = config.llmModels ?? [];
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory>(() => createCommandHistory());
  const [running, setRunning] = useState(false);
  const [theme, setTheme] = useState<ThemeName>(() => getStoredTheme(config.storageKey, config.theme));
  const [modelId, setModelId] = useState(config.defaultModelId ?? llmModels[0]?.id);
  const [dynamicCommands, setDynamicCommands] = useState<DynamicCommandDefinition[]>([]);

  useEffect(() => {
    applyTheme(theme, config.storageKey);
  }, [config.storageKey, theme]);

  async function executeCommand(command: string, recordHistory = true) {
    const trimmed = command.trim();
    if (!trimmed || running) {
      return;
    }

    commandCounter += 1;
    const commandId = `cmd-${commandCounter}`;
    const entry: TerminalEntry = {
      id: commandId,
      prompt,
      command: trimmed,
      outputs: [],
      status: 'running',
      startedAt: new Date().toISOString(),
    };

    setEntries((current) => [...current, entry]);
    setInput('');
    if (recordHistory) {
      setHistory((current) => pushHistory(current, trimmed));
    }
    setRunning(true);

    const emit = (output: TerminalOutput) => {
      setEntries((current) => current.map((item) => item.id === commandId ? { ...item, outputs: [...item.outputs, output] } : item));
    };

    if (trimmed === 'clear') {
      setEntries([]);
      setRunning(false);
      return;
    }

    const status = await runAiCommand(trimmed, {
      commandId,
      cwd,
      fs: fileSystemBridge,
      data: dataBridge,
      llm: llmBridge,
      emit,
      transcript: entries,
      customCommands: config.commands ?? [],
      dynamicCommands,
      registerDynamicCommands: (commands) => {
        setDynamicCommands((current) => {
          const byName = new Map(current.map((command) => [command.name, command]));
          commands.forEach((command) => byName.set(command.name, command));
          return Array.from(byName.values());
        });
      },
      theme: {
        currentTheme: theme,
        listThemes: () => themes,
        setTheme,
        isThemeName,
      },
      models: {
        currentModelId: modelId,
        listModels: () => llmModels,
        setModel: setModelId,
      },
    });
    setEntries((current) => current.map((item) => item.id === commandId ? { ...item, status, endedAt: new Date().toISOString() } : item));
    setRunning(false);
  }

  function submitInput() {
    void executeCommand(input);
  }

  function historyPrevious() {
    const result = previousHistory(history);
    setHistory(result.history);
    setInput(result.value);
  }

  function historyNext() {
    const result = nextHistory(history);
    setHistory(result.history);
    setInput(result.value);
  }

  return (
    <TerminalShell theme={theme}>
      <TerminalTranscript entries={entries} welcomeMessage={config.welcomeMessage} onRerun={(command) => void executeCommand(command)}>
        <TerminalPrompt prompt={prompt} value={input} disabled={running} onChange={setInput} onSubmit={submitInput} onHistoryPrevious={historyPrevious} onHistoryNext={historyNext} />
      </TerminalTranscript>
    </TerminalShell>
  );
}
