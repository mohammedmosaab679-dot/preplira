import type { CSSProperties } from "react";

/**
 * Winter top-bar decorations: string lights, a hanging garland and swaying trees in both themes,
 * plus snow, a snowy track with reindeer and snowmen, and a breeze in light mode. Pure SVG and
 * CSS (styles.css, "Winter top bar"); hidden unless `html.winter` is set by WinterSnow, so only
 * Competitive pages during the season show it. Purely decorative: aria-hidden, no pointer events.
 * Rendered as the last child of the header's content row (a span, so the row's
 * `div:first-child` rules are untouched).
 */
const BULBS = 16;
const TREES = [7, 27, 50, 73, 93];
const ORNAMENTS = [
  { x: 8, y: 12 },
  { x: 13.5, y: 13.5 },
  { x: 6.5, y: 19.5 },
  { x: 12, y: 20 },
  { x: 16, y: 21 },
];
const SNOWMEN = [36, 74];
const DEER = [0, 1, 2];

const WIRE = Array.from({ length: BULBS }, (_, i) => `Q${i * 100 + 50} 12 ${i * 100 + 100} 2`).join(
  " ",
);

const vars = (values: Record<string, string>) => values as CSSProperties;

export function WinterBarDecor() {
  return (
    <span className="winter-bar" aria-hidden="true">
      <svg width="0" height="0" className="winter-bar__defs" focusable="false">
        <defs>
          <symbol id="wb-tree" viewBox="0 0 20 26">
            <path
              className="wb-tree-body"
              d="M10 2 15.5 9.5H12.8L17.5 16H14L19 23H1L6 16H2.5L7.2 9.5H4.5Z"
            />
            <path
              className="wb-tree-snow"
              d="M4.5 9.5H7.2L6.4 10.6ZM12.8 9.5H15.5L13.6 10.6ZM2.5 16H6L4.6 17.2ZM14 16H17.5L15.4 17.2ZM1 23H19L17 24H3Z"
            />
            <rect className="wb-tree-trunk" x="8.8" y="23" width="2.4" height="3" />
            <path
              className="wb-tree-star"
              d="M10 0 10.8 1.6 12.5 1.8 11.2 3 11.6 4.6 10 3.8 8.4 4.6 8.8 3 7.5 1.8 9.2 1.6Z"
            />
          </symbol>
          <symbol id="wb-snowman" viewBox="0 0 16 22">
            <circle className="wb-snow-body" cx="8" cy="16.5" r="5" />
            <circle className="wb-snow-body" cx="8" cy="10" r="3.6" />
            <circle className="wb-snow-body" cx="8" cy="5" r="2.7" />
            <rect className="wb-snow-hat" x="5.6" y="0" width="4.8" height="2.6" />
            <rect className="wb-snow-hat" x="4.6" y="2.4" width="6.8" height="0.9" />
            <path className="wb-snow-scarf" d="M5 7.4H11V8.6H9.6V11H8.4V8.6H5Z" />
            <circle className="wb-snow-eye" cx="7" cy="4.6" r="0.45" />
            <circle className="wb-snow-eye" cx="9" cy="4.6" r="0.45" />
            <path className="wb-snow-nose" d="M8 5.4 10.6 6 8 6.4Z" />
            <circle className="wb-snow-eye" cx="8" cy="10" r="0.45" />
            <circle className="wb-snow-eye" cx="8" cy="12" r="0.45" />
          </symbol>
          <symbol id="wb-deer" viewBox="0 0 24 16">
            <ellipse className="wb-deer-body" cx="10" cy="8.5" rx="7" ry="3.2" />
            <path className="wb-deer-body" d="M14.5 7.5 17.6 3.4 19.8 4.4 17.2 8.6Z" />
            <ellipse className="wb-deer-body" cx="20" cy="4" rx="2.6" ry="1.6" />
            <path className="wb-deer-body" d="M3.4 7.4 1.6 6.2 3.2 8.6Z" />
            <path
              className="wb-deer-antler"
              d="M19 2.7 18 .4M18.5 1.5 16.8 1.1M20.2 2.6 21.2.5M20.7 1.5 22.3 1"
            />
            <circle className="wb-deer-nose" cx="22.4" cy="4.2" r="0.85" />
            <circle className="wb-deer-eye" cx="20.4" cy="3.6" r="0.35" />
          </symbol>
        </defs>
      </svg>

      <span className="winter-bar__breeze" />

      <svg
        className="winter-bar__wire"
        viewBox={`0 0 ${BULBS * 100} 14`}
        preserveAspectRatio="none"
        focusable="false"
      >
        <path d={`M0 2 ${WIRE}`} />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => (
        <span
          key={i}
          className={`winter-bar__bulb winter-bar__bulb--${i % 3}`}
          style={vars({ "--x": `${((i + 0.5) / BULBS) * 100}%`, "--d": `${(i * 0.37) % 1.8}s` })}
        />
      ))}
      <svg className="winter-bar__snowcap" viewBox="0 0 400 8" preserveAspectRatio="none">
        <path d="M0 0H400V3C390 7 378 4 368 6S348 2 336 5 312 7 300 4 280 6 268 3 246 7 232 5 212 2 200 5 182 7 168 4 150 6 136 3 118 6 104 5 86 2 72 5 54 7 40 4 22 6 0 3Z" />
      </svg>

      <span className="winter-bar__track">
        <span className="winter-bar__drifts" />
      </span>
      {SNOWMEN.map((x, i) => (
        <span
          key={x}
          className="winter-bar__snowman"
          style={vars({ "--x": `${x}%`, "--d": `${i * -1.3}s` })}
        >
          <svg viewBox="0 0 22 22" focusable="false">
            <use href="#wb-snowman" x="3" width="16" height="22" />
            <path className="wb-snow-arm wb-snow-arm--left" d="M7.4 10 3.2 7.6" />
            <path className="wb-snow-arm wb-snow-arm--right" d="M14.6 10 18.8 7.2" />
          </svg>
        </span>
      ))}
      {DEER.map((i) => (
        <span
          key={i}
          className={`winter-bar__deer${i === 2 ? " winter-bar__deer--wide" : ""}`}
          style={vars({ "--d": `${i * -8}s` })}
        >
          <svg viewBox="0 0 24 16" focusable="false">
            <g className="wb-legs wb-legs--a">
              <path d="M5 10.5V15.5M14 10.5V15.5" />
            </g>
            <g className="wb-legs wb-legs--b">
              <path d="M7 10.5V15.5M16 10.5V15.5" />
            </g>
            <use href="#wb-deer" width="24" height="16" />
          </svg>
        </span>
      ))}

      <span className="winter-bar__garland" />
      {TREES.map((x, i) => (
        <span
          key={x}
          className={`winter-bar__tree${i % 2 ? " winter-bar__tree--wide" : ""}`}
          style={vars({ "--x": `${x}%`, "--d": `${i * -0.9}s` })}
        >
          <svg viewBox="0 0 20 26" focusable="false">
            <use href="#wb-tree" width="20" height="26" />
            {ORNAMENTS.map((o, j) => (
              <g
                key={j}
                className={`wb-orn wb-orn--${(i + j) % 3}`}
                style={vars({ "--d": `${(i + j) * -0.45}s` })}
              >
                <path d={`M${o.x} ${o.y - 2.2}V${o.y - 1.3}`} />
                <circle cx={o.x} cy={o.y} r="1.35" />
              </g>
            ))}
          </svg>
        </span>
      ))}
    </span>
  );
}
