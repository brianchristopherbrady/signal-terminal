import type { FilePreviewOutput } from '../terminal/terminalTypes';

export function FilePreviewBlock({ output }: { output: FilePreviewOutput }) {
  return (
    <figure className="terminal-block file-preview-block">
      <figcaption><button type="button">{output.path}</button><span>{output.mimeType ?? 'text/plain'}</span></figcaption>
      <pre>{output.preview ?? 'No preview available.'}</pre>
      {output.metadata ? <small>{Object.entries(output.metadata).map(([key, value]) => `${key}: ${String(value)}`).join('  ')}</small> : null}
    </figure>
  );
}
