import { diffArrays } from "diff";

const TOKEN_RE = /[\p{L}\p{N}]+|[^\s\p{L}\p{N}]+|\s+/gu;

function tokenize(str) {
  return str.match(TOKEN_RE) || [];
}

export function highlightDiff(original, corrected) {
  return diffArrays(tokenize(original), tokenize(corrected))
    .filter((part) => !part.removed)
    .map((part, i) => {
      const text = part.value.join("");
      return part.added ? (
        <mark key={i} className="diff-added">
          {text}
        </mark>
      ) : (
        <span key={i}>{text}</span>
      );
    });
}
