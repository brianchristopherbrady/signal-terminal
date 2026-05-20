import type { TerminalOutput, VisualizationRenderer } from '../terminal/terminalTypes';
import { CodeBlock } from './CodeBlock';
import { EChartsBlock } from './EChartsBlock';
import { ErrorBlock } from './ErrorBlock';
import { FilePreviewBlock } from './FilePreviewBlock';
import { JsonInspectorBlock } from './JsonInspectorBlock';
import { MarkdownBlock } from './MarkdownBlock';
import { StatusBlock } from './StatusBlock';
import { TableBlock } from './TableBlock';
import { TextBlock } from './TextBlock';
import { VegaLiteBlock } from './VegaLiteBlock';

const visualizationRenderers: VisualizationRenderer[] = [
  {
    canRender: (output) => output.type === 'vega-lite',
    render: (output) => output.type === 'vega-lite' ? <VegaLiteBlock output={output} /> : null,
  },
  {
    canRender: (output) => output.type === 'echarts',
    render: (output) => output.type === 'echarts' ? <EChartsBlock output={output} /> : null,
  },
];

export function OutputRenderer({ output }: { output: TerminalOutput }) {
  const visualizationRenderer = visualizationRenderers.find((renderer) => renderer.canRender(output));
  if (visualizationRenderer) {
    return <>{visualizationRenderer.render(output)}</>;
  }

  switch (output.type) {
    case 'text':
      return <TextBlock output={output} />;
    case 'markdown':
      return <MarkdownBlock output={output} />;
    case 'code':
      return <CodeBlock output={output} />;
    case 'table':
      return <TableBlock output={output} />;
    case 'file-preview':
      return <FilePreviewBlock output={output} />;
    case 'json':
      return <JsonInspectorBlock output={output} />;
    case 'status':
      return <StatusBlock output={output} />;
    case 'error':
      return <ErrorBlock output={output} />;
    default:
      return <ErrorBlock output={{ id: output.id, timestamp: output.timestamp, commandId: output.commandId, type: 'error', message: `Unknown output type: ${output.type}`, recoverable: true }} />;
  }
}
