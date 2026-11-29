import { Fragment } from "react";

const simpleGroup = String.raw`\([^()\n]+\)`;
const group = String.raw`\((?:[^()\n]|${simpleGroup})+\)`;
const exponentPattern = new RegExp(String.raw`\^(${group}|[+−-]?\d+(?:\.\d+)?|[a-zA-Z])`, "g");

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

const fractionGroup = String.raw`\((?:[^()\n]|${group})+\)`;
const power = String.raw`(?:[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+|\^${group}|\^[+−-]?\d+|\^[A-Za-z])?`;
const atom = String.raw`(?:${fractionGroup}|[+−-]?\d+(?:,\d{3})*(?:\.\d+)?[A-Za-zπ]?|[+−-]?[A-Za-zπ])${power}`;
const fractions = new RegExp(
  String.raw`(?<![\p{L}\p{N}./])(${atom})([ \t]*(?:/|÷)[ \t]*)(${atom})(?![\p{L}\p{N}/]|\.\d)`,
  "gu",
);

function formatFractionsAndPowers(text: string) {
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

export function formatMathNotation(text: string) {
  const roots = /(?<![\p{L}\p{N}_])sqrt\(|√\(/gu;
  const parts = [];
  let start = 0;
  for (const match of text.matchAll(roots)) {
    const offset = match.index;
    if (offset < start) continue;
    const inner = offset + match[0].length;
    let depth = 1;
    let end = inner;
    while (end < text.length && depth > 0) {
      if (text[end] === "(") depth++;
      else if (text[end] === ")") depth--;
      end++;
    }
    if (depth !== 0 || end === inner + 1) continue;
    parts.push(
      <Fragment key={offset}>
        {formatFractionsAndPowers(text.slice(start, offset))}
        <span className="math-radical" aria-label={"Square root of " + text.slice(inner, end - 1)}>
          <span className="text-[0px]" aria-hidden="true">
            {match[0]}
          </span>
          <span className="math-radicand">{formatMathNotation(text.slice(inner, end - 1))}</span>
          <span className="text-[0px]" aria-hidden="true">
            )
          </span>
        </span>
      </Fragment>,
    );
    start = end;
  }
  return parts.length
    ? [...parts, formatFractionsAndPowers(text.slice(start))]
    : formatFractionsAndPowers(text);
}
