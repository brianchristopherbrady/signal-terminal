import type { OutputFormat, TableOutput } from '../terminal/terminalTypes';

export function TableBlock({ output }: { output: TableOutput }) {
  return (
    <figure className="terminal-block table-block">
      <figcaption>{output.rows.length} rows</figcaption>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>{output.columns.map((column) => <th key={column.key} className={column.align}>{column.label}</th>)}</tr>
          </thead>
          <tbody>
            {output.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>{output.columns.map((column) => <td key={column.key} className={column.align}>{formatValue(row[column.key], column.format)}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function formatValue(value: unknown, format: OutputFormat = 'string') {
  if (value === null || value === undefined) {
    return '';
  }

  if (format === 'currency' && typeof value === 'number') {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
  }

  if (format === 'percent' && typeof value === 'number') {
    return new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 }).format(value);
  }

  if (format === 'number' && typeof value === 'number') {
    return new Intl.NumberFormat('en-US').format(value);
  }

  return String(value);
}
