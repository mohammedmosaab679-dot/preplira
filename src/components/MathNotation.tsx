import { Fragment } from "react";

export function formatMathNotation(text: string) {
  const exponents = [...text.matchAll(/\^(\([^()]+\)|[+−-]?\d+(?:\.\d+)?|[a-zA-Z])/g)];
  if (!exponents.length) return text;

  let start = 0;
  const parts = exponents.map((match) => {
    const [token, exponent] = match;
    const offset = match.index!;
    const before = text.slice(start, offset);
    start = offset + token.length;
    return (
      <Fragment key={offset}>
        {before}
        {/* Keep the source character in the DOM so exam highlight offsets still match. */}
        <span className="text-[0px]" aria-hidden="true">
          ^
        </span>
        <sup>{exponent}</sup>
      </Fragment>
    );
  });

  return [...parts, text.slice(start)];
}
