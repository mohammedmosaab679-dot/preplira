import { Fragment } from "react";

const exponentPattern = /\^(\([^()]+\)|[+−-]?\d+(?:\.\d+)?|[a-zA-Z])/g;

function formatPowers(text: string) {
  const exponents = [...text.matchAll(exponentPattern)];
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
        <sup>{formatMathNotation(exponent!)}</sup>
      </Fragment>
    );
  });

  return [...parts, text.slice(start)];
}

const group = String.raw`\((?:[^()\n]|\([^()\n]*\))+\)`;
const power = String.raw`(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+|\^\([^()\n]+\)|\^[+−-]?\d+|\^[A-Za-z])?`;
const atom = String.raw`(?:${group}|[+−-]?\d+(?:\.\d+)?[A-Za-zπ]?|[+−-]?[A-Za-zπ])${power}`;
const fractions = new RegExp(
  String.raw`(?<![\p{L}\p{N}./])(${atom})([ \t]*(?:/|÷)[ \t]*)(${atom})(?![\p{L}\p{N}/]|\.\d)`,
  "gu",
);

export function formatMathNotation(text: string) {
  const powers = [...text.matchAll(exponentPattern)];
  const matches = [...text.matchAll(fractions)].filter(
    (fraction) =>
      !powers.some(
        (power) => fraction.index > power.index && fraction.index < power.index + power[0].length,
      ),
  );
  if (!matches.length) return formatPowers(text);
  let start = 0;
  const parts = matches.map((match) => {
    const [raw, numerator, separator, denominator] = match;
    const offset = match.index!;
    const before = text.slice(start, offset);
    start = offset + raw.length;
    return (
      <Fragment key={offset}>
        {formatPowers(before)}
        <span className="math-fraction" aria-label={`${numerator} divided by ${denominator}`}>
          <span className="math-fraction-top">{formatPowers(numerator!)}</span>
          {/* Retain the source text for exam highlight offsets. */}
          <span className="math-fraction-separator" aria-hidden="true">
            {separator}
          </span>
          <span className="math-fraction-bottom">{formatPowers(denominator!)}</span>
        </span>
      </Fragment>
    );
  });
  return [...parts, formatPowers(text.slice(start))];
}
