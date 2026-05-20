import { useState } from 'react';
import type { JsonInspectOutput } from '../terminal/terminalTypes';

export function JsonInspectorBlock({ output }: { output: JsonInspectOutput }) {
  const [collapsed, setCollapsed] = useState(Boolean(output.collapsed));
  const json = JSON.stringify(output.data, null, 2);

  return (
    <figure className="terminal-block json-block">
      <figcaption><button type="button" onClick={() => setCollapsed((value) => !value)}>{collapsed ? 'expand json' : 'collapse json'}</button></figcaption>
      {collapsed ? <pre>{json.split('\n').slice(0, 6).join('\n')}\n...</pre> : <pre>{json}</pre>}
    </figure>
  );
}
