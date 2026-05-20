import type { ReactNode } from 'react';

export function TerminalShell({ theme, children }: { theme: string; children: ReactNode }) {
  return (
    <section className="signal-terminal" data-theme={theme} aria-label="AI terminal">
      {children}
    </section>
  );
}
