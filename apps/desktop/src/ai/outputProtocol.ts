import type { TerminalOutput } from '../terminal/terminalTypes';

let outputCounter = 0;

export function createOutput<T extends Omit<TerminalOutput, 'id' | 'timestamp'>>(output: T, commandId?: string): T & { id: string; timestamp: string; commandId?: string } {
  outputCounter += 1;
  return {
    ...output,
    id: `out-${outputCounter}`,
    timestamp: new Date().toISOString(),
    commandId,
  };
}

export function isSafeVegaLiteSpec(spec: Record<string, unknown>): boolean {
  if (!spec || typeof spec !== 'object') {
    return false;
  }

  const mark = spec.mark;
  const encoding = spec.encoding;
  const data = spec.data;
  const allowedMarks = ['line', 'bar', 'point', 'circle', 'area'];

  if (typeof mark === 'string' && !allowedMarks.includes(mark)) {
    return false;
  }

  if (mark && typeof mark === 'object') {
    const markType = (mark as Record<string, unknown>).type;
    if (typeof markType !== 'string' || !allowedMarks.includes(markType)) {
      return false;
    }
  }

  return Boolean(data && typeof data === 'object' && encoding && typeof encoding === 'object');
}

export function isSafeEChartsOption(option: Record<string, unknown>): boolean {
  const series = option.series;
  if (!Array.isArray(series)) {
    return false;
  }

  return series.every((item) => {
    if (!item || typeof item !== 'object') {
      return false;
    }

    const type = (item as Record<string, unknown>).type;
    return type === 'graph' || type === 'line' || type === 'bar' || type === 'scatter';
  });
}
