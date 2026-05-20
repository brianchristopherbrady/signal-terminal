import { useRef, type KeyboardEvent } from 'react';

export function TerminalPrompt({ prompt, value, disabled, onChange, onSubmit, onHistoryPrevious, onHistoryNext }: { prompt: string; value: string; disabled: boolean; onChange(value: string): void; onSubmit(): void; onHistoryPrevious(): void; onHistoryNext(): void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      onSubmit();
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      onHistoryPrevious();
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      onHistoryNext();
    }
  }

  return (
    <form className={`active-prompt ${disabled ? 'disabled' : ''}`} onClick={() => inputRef.current?.focus()} onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
      <label htmlFor="terminal-input">{prompt}</label>
      <input ref={inputRef} id="terminal-input" value={value} disabled={disabled} autoFocus spellCheck={false} autoComplete="off" onChange={(event) => onChange(event.target.value)} onKeyDown={onKeyDown} />
    </form>
  );
}
