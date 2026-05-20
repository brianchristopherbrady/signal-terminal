import type { TerminalOutput } from './terminalTypes';

export type TerminalOutputInput = Omit<TerminalOutput, 'id' | 'timestamp'> & {
  id?: string;
  timestamp?: string;
};

export interface TerminalDataObject {
  id: string;
  label?: string;
  description?: string;
  mimeType?: string;
  schema?: unknown;
  data: unknown;
  metadata?: Record<string, unknown>;
}

export interface DataObjectBridge {
  listObjects(): Promise<Array<Omit<TerminalDataObject, 'data'>>>;
  getObject(id: string): Promise<TerminalDataObject>;
  searchObjects(query: string): Promise<Array<Omit<TerminalDataObject, 'data'>>>;
}

export interface LlmModelConfig {
  id: string;
  label: string;
  provider: string;
  description?: string;
  capabilities?: string[];
}

export interface LlmChatRequest {
  input: string;
  cwd: string;
  modelId?: string;
  dataObjects: Array<Omit<TerminalDataObject, 'data'>>;
  transcript: Array<{ prompt: string; command: string; outputTypes: string[] }>;
  availableCommands: string[];
}

export interface LlmChatResponse {
  outputs: TerminalOutputInput[];
  createdCommands?: DynamicCommandDefinition[];
}

export interface DynamicCommandDefinition {
  name: string;
  description?: string;
}

export interface LlmBridge {
  chat(request: LlmChatRequest): Promise<LlmChatResponse>;
}

export interface CustomCommandContext {
  command: string;
  args: string[];
  cwd: string;
  data: DataObjectBridge;
  llm: LlmBridge;
  modelId?: string;
}

export interface CustomCommand {
  name: string;
  description?: string;
  run(context: CustomCommandContext): Promise<TerminalOutput[]>;
}

export interface SignalTerminalConfig {
  cwd?: string;
  prompt?: string;
  theme?: string;
  storageKey?: string;
  welcomeMessage?: string | false;
  dataObjects?: TerminalDataObject[];
  dataBridge?: DataObjectBridge;
  llmModels?: LlmModelConfig[];
  defaultModelId?: string;
  llmBridge?: LlmBridge;
  commands?: CustomCommand[];
}

export function createStaticDataObjectBridge(objects: TerminalDataObject[] = []): DataObjectBridge {
  return {
    async listObjects() {
      return objects.map(stripData);
    },
    async getObject(id: string) {
      const object = objects.find((item) => item.id === id);
      if (!object) {
        throw new Error(`Data object not found: ${id}`);
      }
      return object;
    },
    async searchObjects(query: string) {
      const normalized = query.toLowerCase();
      return objects
        .filter((object) => [object.id, object.label, object.description].some((value) => value?.toLowerCase().includes(normalized)))
        .map(stripData);
    },
  };
}

export class EmptyDataObjectBridge implements DataObjectBridge {
  async listObjects() {
    return [];
  }

  async getObject(id: string): Promise<TerminalDataObject> {
    throw new Error(`Data object not found: ${id}`);
  }

  async searchObjects() {
    return [];
  }
}

export class UnavailableLlmBridge implements LlmBridge {
  async chat(): Promise<LlmChatResponse> {
    throw new Error('LLM bridge is not configured. Provide an llmBridge in SignalTerminalConfig.');
  }
}

function stripData(object: TerminalDataObject): Omit<TerminalDataObject, 'data'> {
  const { data: _data, ...metadata } = object;
  return metadata;
}
