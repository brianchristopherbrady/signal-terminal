import type { ErrorOutput } from '../terminal/terminalTypes';

export function ErrorBlock({ output }: { output: ErrorOutput }) {
  return (
    <div className="terminal-block error-block" role="alert">
      <strong>error</strong>
      <span>{output.message}</span>
      {output.detail ? <pre>{output.detail}</pre> : null}
    </div>
  );
}
