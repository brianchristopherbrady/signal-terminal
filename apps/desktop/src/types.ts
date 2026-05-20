export type OutputType = 'json' | 'csv' | 'tsv' | 'ndjson' | 'plain';

export type CommandBlock = {
  id: string;
  command: string;
  cwd: string;
  shell: string;
  startedAt: string;
  durationMs: number;
  exitCode: number;
  stdout: string;
  stderr?: string;
};

export type ParsedField = {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'unknown';
};

export type ParsedDataset = {
  type: OutputType;
  confidence: number;
  rows: Record<string, unknown>[];
  fields: ParsedField[];
  rawPreview: string;
};

export type ChartKind = 'bar' | 'line' | 'scatter' | 'histogram';

export type VisualSettings = {
  accent: string;
  opacity: number;
  motion: number;
  textIntensity: number;
};
