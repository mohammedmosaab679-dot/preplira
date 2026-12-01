import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import * as ts from "typescript";
import { expect, it } from "vitest";

// Baselines from 581c601 exclude only the three wrong answers in each row. Thus quotations,
// authors, dates, titles, passages, stems, correct answers and difficulty labels remain protected.
const reviewed = [
  {
    file: "v12-reading.ts",
    hash: "0fa4a617448ea5f9c4b06019d458f04db9eac03567def7bae75a9923732bb9af",
    changed: [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 13, 14, 15, 16, 18, 19, 21, 22, 23, 24, 26, 28, 30, 31,
    ],
  },
  {
    file: "v12-literary.ts",
    hash: "abcd6ca204bf2328703bb59b47cfcfe3e86794f7dbfacda394c98b4d1b902999",
    changed: [0, 4, 5, 6, 10, 15, 22, 27, 29, 32, 33, 36, 38, 43, 44, 45],
  },
  {
    file: "v12-structure.ts",
    hash: "5003dbeeaafe7b09917db496e2de1f839396edad5db208de9f159b5872cd2a32",
    changed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  },
];

it.each(reviewed)(
  "$file preserves protected content and balances reviewed choices",
  ({ file, hash, changed }) => {
    const text = readFileSync(`src/lib/${file}`, "utf8");
    const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true);
    const wrong = new Set<ts.Node>();
    const choices: string[][] = [];
    function rows(node: ts.Node) {
      if (ts.isArrayLiteralExpression(node) && [7, 9].includes(node.elements.length)) {
        const elements = node.elements;
        const short = elements.length === 7;
        const level = elements[short ? 0 : 1];
        if (
          level &&
          ts.isStringLiteral(level) &&
          ["a", "s", "f"].includes(level.text) &&
          elements.every((e) => ts.isStringLiteral(e) || ts.isIdentifier(e))
        ) {
          const start = short ? 3 : 5;
          choices.push(
            elements.slice(start - 1, start + 3).map((e) => (e as ts.StringLiteral).text),
          );
          elements.slice(start, start + 3).forEach((e) => wrong.add(e));
        }
      }
      ts.forEachChild(node, rows);
    }
    rows(source);
    const protectedStrings: string[] = [];
    function visit(node: ts.Node) {
      if (ts.isStringLiteral(node) && !wrong.has(node)) protectedStrings.push(node.text);
      ts.forEachChild(node, visit);
    }
    visit(source);
    expect(createHash("sha256").update(JSON.stringify(protectedStrings)).digest("hex")).toBe(hash);
    for (const index of changed) {
      const options = choices[index]!;
      expect(new Set(options).size, `${file} row ${index}`).toBe(4);
      const lengths = options.map((option) => option.trim().split(/\s+/).length);
      expect(
        Math.max(...lengths) / Math.min(...lengths),
        `${file} row ${index}`,
      ).toBeLessThanOrEqual(1.45);
      expect(
        Math.max(...lengths) - Math.min(...lengths),
        `${file} row ${index}`,
      ).toBeLessThanOrEqual(6);
    }
  },
);
