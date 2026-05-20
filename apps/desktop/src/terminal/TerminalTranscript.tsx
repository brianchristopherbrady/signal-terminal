import { useEffect, useRef, type ReactNode } from 'react';
import { TerminalEntry } from './TerminalEntry';
import type { TerminalEntry as TerminalEntryModel } from './terminalTypes';

export function TerminalTranscript({ entries, welcomeMessage, onRerun, children }: { entries: TerminalEntryModel[]; welcomeMessage?: string | false; onRerun(command: string): void; children: ReactNode }) {
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [entries]);

  return (
    <section className="terminal-scroll" aria-label="Terminal transcript">
      {welcomeMessage ? <div className="terminal-welcome"><p>{welcomeMessage}</p></div> : null}
      {entries.map((entry) => <TerminalEntry key={entry.id} entry={entry} onRerun={onRerun} />)}
      {children}
      <div ref={bottomRef} />
    </section>
  );
}
