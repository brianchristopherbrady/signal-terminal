export interface CommandHistory {
  items: string[];
  cursor: number;
}

export function createCommandHistory(initialItems: string[] = []): CommandHistory {
  return { items: initialItems, cursor: initialItems.length };
}

export function pushHistory(history: CommandHistory, command: string): CommandHistory {
  const trimmed = command.trim();
  if (!trimmed) {
    return history;
  }

  const items = history.items[history.items.length - 1] === trimmed ? history.items : [...history.items, trimmed];
  return { items, cursor: items.length };
}

export function previousHistory(history: CommandHistory): { history: CommandHistory; value: string } {
  if (history.items.length === 0) {
    return { history, value: '' };
  }

  const cursor = Math.max(0, history.cursor - 1);
  return { history: { ...history, cursor }, value: history.items[cursor] ?? '' };
}

export function nextHistory(history: CommandHistory): { history: CommandHistory; value: string } {
  if (history.items.length === 0) {
    return { history, value: '' };
  }

  const cursor = Math.min(history.items.length, history.cursor + 1);
  return { history: { ...history, cursor }, value: history.items[cursor] ?? '' };
}
