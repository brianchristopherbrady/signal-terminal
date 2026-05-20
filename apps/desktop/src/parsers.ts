import type { ParsedDataset, ParsedField } from './types';

const emptyDataset = (raw: string): ParsedDataset => ({
  type: 'plain',
  confidence: 0,
  rows: [],
  fields: [],
  rawPreview: raw.slice(0, 2000),
});

export function parseOutput(raw: string): ParsedDataset {
  const trimmed = raw.trim();

  if (!trimmed) {
    return emptyDataset(raw);
  }

  const json = parseJson(trimmed);
  if (json) {
    return json;
  }

  const ndjson = parseNdjson(trimmed);
  if (ndjson) {
    return ndjson;
  }

  const csv = parseDelimited(trimmed, ',');
  if (csv) {
    return csv;
  }

  const tsv = parseDelimited(trimmed, '\t');
  if (tsv) {
    return tsv;
  }

  return emptyDataset(raw);
}

function parseJson(raw: string): ParsedDataset | undefined {
  if (!raw.startsWith('{') && !raw.startsWith('[')) {
    return undefined;
  }

  try {
    const value = JSON.parse(raw);
    const rows = normalizeRows(value);

    return {
      type: 'json',
      confidence: rows.length ? 0.98 : 0.82,
      rows,
      fields: inferFields(rows),
      rawPreview: raw.slice(0, 2000),
    };
  } catch {
    return undefined;
  }
}

function parseNdjson(raw: string): ParsedDataset | undefined {
  const lines = raw.split(/\r?\n/).filter(Boolean);

  if (lines.length < 2 || !lines.every((line) => line.trim().startsWith('{'))) {
    return undefined;
  }

  try {
    const rows = lines.map((line) => JSON.parse(line));

    return {
      type: 'ndjson',
      confidence: 0.94,
      rows,
      fields: inferFields(rows),
      rawPreview: raw.slice(0, 2000),
    };
  } catch {
    return undefined;
  }
}

function parseDelimited(raw: string, delimiter: ',' | '\t'): ParsedDataset | undefined {
  const lines = raw.split(/\r?\n/).filter(Boolean);

  if (lines.length < 2 || !lines[0].includes(delimiter)) {
    return undefined;
  }

  const headers = splitDelimitedLine(lines[0], delimiter);
  if (headers.length < 2) {
    return undefined;
  }

  const rows = lines.slice(1).map((line) => {
    const values = splitDelimitedLine(line, delimiter);
    return Object.fromEntries(headers.map((header, index) => [header, coerceValue(values[index] ?? '')]));
  });

  return {
    type: delimiter === ',' ? 'csv' : 'tsv',
    confidence: 0.9,
    rows,
    fields: inferFields(rows),
    rawPreview: raw.slice(0, 2000),
  };
}

function splitDelimitedLine(line: string, delimiter: ',' | '\t'): string[] {
  const pattern = delimiter === ',' ? /,(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/ : /\t/;
  return line.split(pattern).map((value) => value.trim().replace(/^\"|\"$/g, ''));
}

function normalizeRows(value: unknown): Record<string, unknown>[] {
  if (Array.isArray(value)) {
    return value.map((item, index) => (isRecord(item) ? item : { index, value: item }));
  }

  if (isRecord(value)) {
    return [value];
  }

  return [{ value }];
}

function inferFields(rows: Record<string, unknown>[]): ParsedField[] {
  const names = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));

  return names.map((name) => ({
    name,
    type: inferType(rows.map((row) => row[name])),
  }));
}

function inferType(values: unknown[]): ParsedField['type'] {
  const present = values.filter((value) => value !== undefined && value !== null && value !== '');

  if (!present.length) {
    return 'unknown';
  }

  if (present.every((value) => typeof value === 'number')) {
    return 'number';
  }

  if (present.every((value) => typeof value === 'boolean')) {
    return 'boolean';
  }

  if (present.every((value) => typeof value === 'string' && !Number.isNaN(Date.parse(value)))) {
    return 'date';
  }

  return 'string';
}

function coerceValue(value: string): unknown {
  if (value === 'true') {
    return true;
  }

  if (value === 'false') {
    return false;
  }

  const numberValue = Number(value);
  if (value !== '' && !Number.isNaN(numberValue)) {
    return numberValue;
  }

  return value;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}
