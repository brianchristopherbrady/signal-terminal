import type { EChartsOutput } from '../terminal/terminalTypes';
import { isSafeEChartsOption } from '../ai/outputProtocol';
import { ErrorBlock } from './ErrorBlock';

interface GraphNodeOption {
  name: string;
  value?: number;
  x?: number;
  y?: number;
  color?: string;
}

interface GraphLinkOption {
  source: string;
  target: string;
  value?: number;
}

export function EChartsBlock({ output }: { output: EChartsOutput }) {
  if (!isSafeEChartsOption(output.option)) {
    return <ErrorBlock output={{ id: `${output.id}-error`, type: 'error', timestamp: output.timestamp, commandId: output.commandId, message: 'Malformed or unsafe ECharts option.', recoverable: true }} />;
  }

  const graph = extractGraph(output.option);
  if (!graph) {
    return <ErrorBlock output={{ id: `${output.id}-error`, type: 'error', timestamp: output.timestamp, commandId: output.commandId, message: 'ECharts option could not be rendered by the safe adapter.', recoverable: true }} />;
  }

  return (
    <figure className="terminal-block chart-block echarts-block">
      <figcaption>
        <span>echarts</span>
        <strong>{output.title ?? 'Graph'}</strong>
        <div className="chart-actions">
          <button type="button" onClick={() => copyJson(output.option)}>copy option</button>
        </div>
      </figcaption>
      <svg viewBox="0 0 780 230" role="img" aria-label={output.title ?? 'ECharts graph'}>
        <defs><filter id="node-glow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        {graph.links.map((link) => {
          const source = graph.nodes.find((node) => link.source.startsWith(node.name.split('\n')[0]));
          const target = graph.nodes.find((node) => link.target.startsWith(node.name.split('\n')[0]));
          if (!source || !target) {
            return null;
          }
          return <line key={`${link.source}-${link.target}`} x1={source.x} y1={source.y} x2={target.x} y2={target.y} stroke="var(--border-strong)" strokeWidth={1 + Number(link.value ?? 0) * 3} />;
        })}
        {graph.nodes.map((node) => <GraphNode key={node.name} node={node} />)}
      </svg>
      <details className="chart-inspector"><summary>inspect option</summary><pre>{JSON.stringify(output.option, null, 2)}</pre></details>
    </figure>
  );
}

function extractGraph(option: Record<string, unknown>) {
  const series = option.series;
  if (!Array.isArray(series)) {
    return null;
  }

  const graphSeries = series.find((item) => item && typeof item === 'object' && (item as Record<string, unknown>).type === 'graph') as Record<string, unknown> | undefined;
  if (!graphSeries || !Array.isArray(graphSeries.data) || !Array.isArray(graphSeries.links)) {
    return null;
  }

  const nodes = graphSeries.data.filter(isNode).map((node) => ({ ...node, x: node.x ?? 390, y: node.y ?? 115 }));
  const links = graphSeries.links.filter(isLink);
  return { nodes, links };
}

function GraphNode({ node }: { node: Required<Pick<GraphNodeOption, 'name' | 'x' | 'y'>> & GraphNodeOption }) {
  const lines = node.name.split('\n');
  const color = node.color ?? 'var(--accent)';
  const radius = Number(node.value ?? 0) >= 1 ? 12 : 9;
  return (
    <g filter="url(#node-glow)">
      <circle cx={node.x} cy={node.y} r={radius} fill={color} />
      <circle cx={node.x} cy={node.y} r={radius + 12} fill={color} opacity="0.12" />
      {lines.map((line, index) => <text key={line} x={node.x + 24} y={node.y - 5 + index * 16} fill={index === 0 ? color : 'var(--text)'}>{line}</text>)}
    </g>
  );
}

function isNode(value: unknown): value is GraphNodeOption {
  return Boolean(value && typeof value === 'object' && typeof (value as Record<string, unknown>).name === 'string');
}

function isLink(value: unknown): value is GraphLinkOption {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const record = value as Record<string, unknown>;
  return typeof record.source === 'string' && typeof record.target === 'string';
}

function copyJson(value: unknown) {
  void navigator.clipboard?.writeText(JSON.stringify(value, null, 2));
}
