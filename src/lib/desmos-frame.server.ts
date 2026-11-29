import { DESMOS_API_KEY } from "./desmos";

// This document has an opaque origin and receives only calculator data.
const frameScript = String.raw`
const parentOrigin = new URL(location.href).origin;
const notify = (type, value) => parent.postMessage({ type, value }, parentOrigin);
function initialize(event) {
  if (event.source !== parent || event.origin !== parentOrigin || event.data?.type !== "desmos:init") return;
  removeEventListener("message", initialize);
  try {
    const calculator = window.Desmos.GraphingCalculator(document.getElementById("graph"), {
      autosize: true,
      degreeMode: true,
      clearIntoDegreeMode: true,
      restrictedFunctions: false,
      forceEnableGeometryFunctions: true,
      distributions: true,
      calculus: false,
      images: false,
      folders: false,
      notes: false,
      links: false,
      showReducedMotionCover: true,
      accentColor: "#bd4924",
    });
    let restored = false;
    if (typeof event.data.state === "string") {
      try {
        calculator.setState(JSON.parse(event.data.state));
        restored = true;
      } catch {
        // A stale saved graph should not prevent the calculator from opening.
      }
    }
    if (!restored) {
      const slider = event.data.slider;
      if (slider?.name === "k" &&
          [slider.start, slider.min, slider.max, slider.step].every(Number.isFinite) &&
          slider.min < slider.max && slider.start >= slider.min && slider.start <= slider.max &&
          slider.step > 0 && Math.abs(slider.min) <= 1000 && Math.abs(slider.max) <= 1000) {
        calculator.setExpression({
          id: "parameter",
          latex: "k=" + slider.start,
          sliderBounds: { min: String(slider.min), max: String(slider.max), step: String(slider.step) },
        });
        const bounds = slider.bounds;
        if (bounds && [bounds.left, bounds.right, bounds.bottom, bounds.top].every(Number.isFinite) &&
            bounds.left < bounds.right && bounds.bottom < bounds.top) {
          calculator.setMathBounds(bounds);
        }
      }
      const table = event.data.table;
      if (Array.isArray(table?.x) && Array.isArray(table?.y) &&
          table.x.length === table.y.length && table.x.length <= 100 &&
          table.x.every(Number.isFinite) && table.y.every(Number.isFinite)) {
        calculator.setExpression({
          id: "practice-table",
          type: "table",
          columns: [
            { latex: "x_1", values: table.x.map(String) },
            { latex: "y_1", values: table.y.map(String) },
          ],
        });
      }
      if (Array.isArray(event.data.expressions)) {
        event.data.expressions.forEach((latex, index) => {
          if (typeof latex === "string") calculator.setExpression({ id: "line-" + index, latex });
        });
      }
    }
    if (event.data.persist === true) {
      calculator.observeEvent("change", () => {
        try {
          notify("desmos:state", JSON.stringify(calculator.getState()));
        } catch {
          // Graphing remains available when the current state cannot be serialized.
        }
      });
    }
    notify("desmos:ready");
  } catch {
    notify("desmos:error");
  }
}
addEventListener("message", initialize);
`;

export function desmosFrameResponse(method: string, nonce: string) {
  if (method !== "GET" && method !== "HEAD") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  }
  const script = `https://www.desmos.com/api/v1.12/calculator.js?apiKey=${encodeURIComponent(DESMOS_API_KEY)}`;
  const policy = [
    "default-src 'none'",
    `script-src 'nonce-${nonce}' 'unsafe-eval' https://www.desmos.com`,
    "style-src 'unsafe-inline' https://www.desmos.com",
    "font-src data: https://www.desmos.com",
    "img-src data: blob: https://www.desmos.com",
    "connect-src https://www.desmos.com",
    "worker-src blob:",
    "sandbox allow-scripts",
    "frame-ancestors 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ];
  return new Response(
    method === "HEAD"
      ? null
      : `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Desmos graphing calculator</title>
<style>html,body,#graph{width:100%;height:100%;margin:0;overflow:hidden}</style>
</head><body><div id="graph"></div><script src="${script}"></script><script nonce="${nonce}">${frameScript}</script></body></html>`,
    {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy": policy.join("; "),
        "Cache-Control": "private, no-store",
        "X-Frame-Options": "SAMEORIGIN",
      },
    },
  );
}
