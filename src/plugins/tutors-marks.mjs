/**
 * Lets code blocks written for a Tutors course render here unchanged:
 *   - `showLineNumbers=10` starts numbering at 10
 *   - a trailing `[!code ++]`, `[!code --]`, `[!code highlight]` or `[!code word:x]` comment marks code
 * Not covered yet: `focus`, `error` and `warning`, which are left visible.
 * Blocks in `text` and `markdown` show the comments as written.
 */
const MARK = /\s*(?:\/\/|#|\/\*|<!--)\s*\[!code (\+\+|--|highlight|word:[^\]]+)\]\s*(?:\*\/|-->)?\s*$/;
const TARGET = { "++": "ins", "--": "del", highlight: "mark" };
const AS_WRITTEN = new Set(["text", "txt", "plaintext", "markdown", "md"]);

export function pluginTutorsMarks() {
  return {
    name: "Tutors code marks",
    hooks: {
      preprocessMetadata({ codeBlock }) {
        const start = /(?:^|\s)showLineNumbers=(\d+)(?=\s|$)/.exec(codeBlock.meta);
        if (start) {
          codeBlock.meta = codeBlock.meta.replace(/showLineNumbers=\d+/, `showLineNumbers startLineNumber=${start[1]}`);
        }
        if (AS_WRITTEN.has(codeBlock.language)) return;
        codeBlock.getLines().forEach((line, index) => {
          const mark = MARK.exec(line.text)?.[1];
          if (!mark) return;
          const isWord = mark.startsWith("word:");
          const target = isWord ? "mark" : TARGET[mark];
          const existing = codeBlock.props[target];
          const list = existing === undefined ? [] : Array.isArray(existing) ? existing : [existing];
          codeBlock.props[target] = [...list, isWord ? mark.slice(5) : { range: `${index + 1}` }];
        });
      },
      preprocessCode({ codeBlock }) {
        if (AS_WRITTEN.has(codeBlock.language)) return;
        for (const line of codeBlock.getLines()) {
          const match = MARK.exec(line.text);
          if (match) line.editText(match.index, line.text.length, "");
        }
      }
    }
  };
}
