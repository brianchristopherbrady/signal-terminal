import type { MarkdownOutput } from '../terminal/terminalTypes';

export function MarkdownBlock({ output }: { output: MarkdownOutput }) {
  const parts = output.content.split(/(`[^`]+`)/g);
  return (
    <div className="terminal-markdown-block">
      {parts.map((part, index) => part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : <span key={index}>{part}</span>)}
    </div>
  );
}
