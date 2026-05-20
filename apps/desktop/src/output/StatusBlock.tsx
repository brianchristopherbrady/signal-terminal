import type { StatusOutput } from '../terminal/terminalTypes';

export function StatusBlock({ output }: { output: StatusOutput }) {
  return <div className={`terminal-status ${output.status}`}><span>AI&gt;</span> {output.message}</div>;
}
