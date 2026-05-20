import { RotateCcw } from 'lucide-react';
import { OutputRenderer } from '../output/OutputRenderer';
import type { TerminalEntry as TerminalEntryModel } from './terminalTypes';

export function TerminalEntry({ entry, onRerun }: { entry: TerminalEntryModel; onRerun(command: string): void }) {
  return (
    <article className="terminal-entry">
      <div className="terminal-command-row">
        <span className="terminal-prompt-text">{entry.prompt}</span>
        <span className="terminal-command-text">{entry.command}</span>
        {entry.status !== 'running' ? <button type="button" className="rerun-button" onClick={() => onRerun(entry.command)} title="Rerun command" aria-label={`Rerun ${entry.command}`}><RotateCcw size={13} /></button> : null}
      </div>
      <div className="terminal-output-stream">
        {entry.outputs.map((output) => <OutputRenderer key={output.id} output={output} />)}
      </div>
    </article>
  );
}
