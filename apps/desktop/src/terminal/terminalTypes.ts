import type { ReactNode } from 'react';

export type OutputFormat = 'string' | 'number' | 'currency' | 'percent' | 'date';

export interface BaseOutput {
  id: string;
  type: string;
  timestamp: string;
  commandId?: string;
}

export interface TextOutput extends BaseOutput {
  type: 'text';
  content: string;
}

export interface MarkdownOutput extends BaseOutput {
  type: 'markdown';
  content: string;
}

export interface CodeOutput extends BaseOutput {
  type: 'code';
  language: string;
  content: string;
}

export interface TableOutput extends BaseOutput {
  type: 'table';
  columns: Array<{
    key: string;
    label: string;
    align?: 'left' | 'right' | 'center';
    format?: OutputFormat;
  }>;
  rows: Array<Record<string, unknown>>;
}

export interface VegaLiteOutput extends BaseOutput {
  type: 'vega-lite';
  title?: string;
  spec: Record<string, unknown>;
}

export interface EChartsOutput extends BaseOutput {
  type: 'echarts';
  title?: string;
  option: Record<string, unknown>;
}

export interface FilePreviewOutput extends BaseOutput {
  type: 'file-preview';
  path: string;
  mimeType?: string;
  preview?: string;
  metadata?: Record<string, unknown>;
}

export interface JsonInspectOutput extends BaseOutput {
  type: 'json';
  data: unknown;
  collapsed?: boolean;
}

export interface ErrorOutput extends BaseOutput {
  type: 'error';
  message: string;
  detail?: string;
  recoverable?: boolean;
}

export interface StatusOutput extends BaseOutput {
  type: 'status';
  status: 'running' | 'success' | 'warning' | 'failed';
  message: string;
}

export type TerminalOutput =
  | TextOutput
  | MarkdownOutput
  | CodeOutput
  | TableOutput
  | VegaLiteOutput
  | EChartsOutput
  | FilePreviewOutput
  | JsonInspectOutput
  | ErrorOutput
  | StatusOutput;

export type TerminalEvent =
  | { type: 'command:start'; commandId: string; prompt: string; command: string }
  | { type: 'output'; commandId: string; output: TerminalOutput }
  | { type: 'command:end'; commandId: string; status: 'success' | 'failed' | 'cancelled' };

export interface TerminalEntry {
  id: string;
  prompt: string;
  command: string;
  outputs: TerminalOutput[];
  status: 'running' | 'success' | 'failed' | 'cancelled';
  startedAt: string;
  endedAt?: string;
}

export interface VisualizationRenderer {
  canRender(output: TerminalOutput): boolean;
  render(output: TerminalOutput): ReactNode;
}
