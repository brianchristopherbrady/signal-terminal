import type { TextOutput } from '../terminal/terminalTypes';

export function TextBlock({ output }: { output: TextOutput }) {
  return <pre className="terminal-text-block">{output.content}</pre>;
}
