import type { VegaLiteOutput } from '../terminal/terminalTypes';
import { isSafeVegaLiteSpec } from '../ai/outputProtocol';
import { ErrorBlock } from './ErrorBlock';

type VegaDatum = Record<string, string | number>;
type ChartMark = 'line' | 'bar' | 'scatter';

export function VegaLiteBlock({ output }: { output: VegaLiteOutput }) {
  if (!isSafeVegaLiteSpec(output.spec)) {
    return <ErrorBlock output={{ id: `${output.id}-error`, type: 'error', timestamp: output.timestamp, commandId: output.commandId, message: 'Malformed or unsafe Vega-Lite spec.', recoverable: true }} />;
  }

  const chart = extractChart(output.spec);
  if (!chart) {
    return <ErrorBlock output={{ id: `${output.id}-error`, type: 'error', timestamp: output.timestamp, commandId: output.commandId, message: 'Vega-Lite spec could not be rendered by the safe adapter.', recoverable: true }} />;
  }

  return (
    <figure className="terminal-block chart-block">
      <figcaption>
        <span>vega-lite</span>
        <strong>{output.title ?? 'Chart'}</strong>
        <ChartActions spec={output.spec} data={chart.data} />
      </figcaption>
      {chart.mark === 'bar' ? <BarChart data={chart.data} xField={chart.xField} yField={chart.yField} /> : null}
      {chart.mark === 'scatter' ? <ScatterChart data={chart.data} xField={chart.xField} yField={chart.yField} /> : null}
      {chart.mark === 'line' ? <LineChart data={chart.data} xField={chart.xField} yField={chart.yField} /> : null}
      <details className="chart-inspector"><summary>inspect spec</summary><pre>{JSON.stringify(output.spec, null, 2)}</pre></details>
    </figure>
  );
}

function extractChart(spec: Record<string, unknown>) {
  const data = spec.data as Record<string, unknown>;
  const encoding = spec.encoding as Record<string, unknown>;
  const x = encoding.x as Record<string, unknown> | undefined;
  const y = encoding.y as Record<string, unknown> | undefined;
  const values = data.values;
  const mark = typeof spec.mark === 'string' ? spec.mark : (spec.mark as Record<string, unknown> | undefined)?.type;

  if (!Array.isArray(values) || typeof x?.field !== 'string' || typeof y?.field !== 'string') {
    return null;
  }

  return {
    mark: normalizeMark(mark),
    data: values.filter(isDatum),
    xField: x.field,
    yField: y.field,
  };
}

function normalizeMark(mark: unknown): ChartMark {
  if (mark === 'bar') {
    return 'bar';
  }

  if (mark === 'point' || mark === 'circle') {
    return 'scatter';
  }

  return 'line';
}

function ChartActions({ spec, data }: { spec: Record<string, unknown>; data: VegaDatum[] }) {
  return (
    <div className="chart-actions">
      <button type="button" onClick={() => copyJson(spec)}>copy spec</button>
      <button type="button" onClick={() => copyJson(data)}>copy data</button>
    </div>
  );
}

function LineChart({ data, xField, yField }: { data: VegaDatum[]; xField: string; yField: string }) {
  const width = 860;
  const height = 230;
  const padding = 34;
  const values = data.map((row) => Number(row[yField])).filter(Number.isFinite);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = data.map((row, index) => {
    const x = padding + (index / Math.max(1, data.length - 1)) * (width - padding * 2);
    const rawY = Number(row[yField]);
    const y = height - padding - ((rawY - min) / Math.max(1, max - min)) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');
  const area = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${yField} over ${xField}`}>
      <defs>
        <linearGradient id="terminal-line-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
        </linearGradient>
        <filter id="terminal-chart-glow"><feGaussianBlur stdDeviation="3" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <ChartGrid width={width} height={height} padding={padding} />
      <polygon points={area} fill="url(#terminal-line-area)" />
      <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="3" filter="url(#terminal-chart-glow)" />
      {data.map((row, index) => index % 3 === 0 ? <text key={String(row[xField])} x={padding + (index / Math.max(1, data.length - 1)) * (width - padding * 2)} y={height - 8}>{String(row[xField]).slice(5)}</text> : null)}
    </svg>
  );
}

function BarChart({ data, xField, yField }: { data: VegaDatum[]; xField: string; yField: string }) {
  const width = 860;
  const height = 230;
  const padding = 34;
  const max = Math.max(...data.map((row) => Number(row[yField])).filter(Number.isFinite));
  const barWidth = (width - padding * 2) / Math.max(1, data.length) - 12;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${yField} by ${xField}`}>
      <ChartGrid width={width} height={height} padding={padding} />
      {data.map((row, index) => {
        const barHeight = (Number(row[yField]) / max) * (height - padding * 2);
        const x = padding + index * ((width - padding * 2) / data.length) + 6;
        const y = height - padding - barHeight;
        return <g key={String(row[xField])}><rect x={x} y={y} width={barWidth} height={barHeight} rx="4" fill="var(--prompt)" opacity="0.78" /><text x={x + barWidth / 2} y={height - 8} textAnchor="middle">{String(row[xField]).slice(0, 5)}</text></g>;
      })}
    </svg>
  );
}

function ScatterChart({ data, xField, yField }: { data: VegaDatum[]; xField: string; yField: string }) {
  const width = 860;
  const height = 230;
  const padding = 34;
  const xValues = data.map((row) => Number(row[xField])).filter(Number.isFinite);
  const yValues = data.map((row) => Number(row[yField])).filter(Number.isFinite);
  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);
  const minY = Math.min(...yValues);
  const maxY = Math.max(...yValues);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`${yField} by ${xField} scatter plot`}>
      <ChartGrid width={width} height={height} padding={padding} />
      {data.map((row, index) => {
        const x = padding + ((Number(row[xField]) - minX) / Math.max(1, maxX - minX)) * (width - padding * 2);
        const y = height - padding - ((Number(row[yField]) - minY) / Math.max(1, maxY - minY)) * (height - padding * 2);
        return <circle key={`${row[xField]}-${row[yField]}-${index}`} cx={x} cy={y} r="6" fill="var(--purple)" opacity="0.82" />;
      })}
    </svg>
  );
}

function ChartGrid({ width, height, padding }: { width: number; height: number; padding: number }) {
  return <g>{[0, 1, 2, 3].map((line) => <line key={line} x1={padding} x2={width - padding} y1={padding + line * ((height - padding * 2) / 3)} y2={padding + line * ((height - padding * 2) / 3)} stroke="var(--border-strong)" opacity="0.36" />)}</g>;
}

function isDatum(value: unknown): value is VegaDatum {
  return Boolean(value && typeof value === 'object' && !Array.isArray(value));
}

function copyJson(value: unknown) {
  void navigator.clipboard?.writeText(JSON.stringify(value, null, 2));
}
