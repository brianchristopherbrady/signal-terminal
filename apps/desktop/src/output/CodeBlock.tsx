import type { CodeOutput } from '../terminal/terminalTypes';

export function CodeBlock({ output }: { output: CodeOutput }) {
  return (
    <figure className="terminal-block code-block">
      <figcaption>{output.language}</figcaption>
      <pre>{highlightCode(output.content)}</pre>
    </figure>
  );
}

function highlightCode(content: string) {
  const tokens = content.split(/(\b(?:const|let|function|return|import|export|from|type|interface|async|await)\b|"[^"]*"|'[^']*'|\/\/[^\n]*)/g);
  return tokens.map((token, index) => {
    if (/^\b(?:const|let|function|return|import|export|from|type|interface|async|await)\b$/.test(token)) {
      return <span key={index} className="syntax-keyword">{token}</span>;
    }

    if (/^("[^"]*"|'[^']*')$/.test(token)) {
      return <span key={index} className="syntax-string">{token}</span>;
    }

    if (/^\/\//.test(token)) {
      return <span key={index} className="syntax-comment">{token}</span>;
    }

    return token;
  });
}
