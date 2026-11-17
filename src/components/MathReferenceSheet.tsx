import type { ReactNode } from "react";

type Figure = { name: string; alt: string; rule: string; drawing: ReactNode };

function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} fill="currentColor" stroke="none" className="font-serif text-[13px] italic">
      {children}
    </text>
  );
}

const planeFigures: Figure[] = [
  {
    name: "Circle",
    alt: "A circle with its radius marked r.",
    rule: "A = πr², C = 2πr",
    drawing: (
      <>
        <circle cx="60" cy="48" r="32" />
        <path d="M60 48h32" />
        <circle cx="60" cy="48" r="1.6" fill="currentColor" />
        <Label x={73} y={43}>
          r
        </Label>
      </>
    ),
  },
  {
    name: "Rectangle",
    alt: "A rectangle with horizontal length ℓ and vertical width w.",
    rule: "A = ℓw",
    drawing: (
      <>
        <rect x="20" y="23" width="78" height="48" />
        <Label x={56} y={86}>
          ℓ
        </Label>
        <Label x={103} y={51}>
          w
        </Label>
      </>
    ),
  },
  {
    name: "Triangle",
    alt: "A triangle with base b and perpendicular height h.",
    rule: "A = ½bh",
    drawing: (
      <>
        <path d="M16 71 46 14l59 57Z" />
        <path d="M46 14v57" strokeDasharray="4 3" />
        <path d="M46 64h7v7" />
        <Label x={58} y={86}>
          b
        </Label>
        <Label x={50} y={54}>
          h
        </Label>
      </>
    ),
  },
  {
    name: "Right triangle",
    alt: "A right triangle with legs a and b, and hypotenuse c.",
    rule: "c² = a² + b²",
    drawing: (
      <>
        <path d="M25 15v58h77Z M25 65h8v8" />
        <Label x={14} y={48}>
          a
        </Label>
        <Label x={59} y={88}>
          b
        </Label>
        <Label x={66} y={40}>
          c
        </Label>
      </>
    ),
  },
  {
    name: "30°–60°–90° triangle",
    alt: "The short leg opposite 30 degrees is x, the long leg opposite 60 degrees is x square root of 3, and the hypotenuse is 2x.",
    rule: "x, x√3, 2x",
    drawing: (
      <>
        <path d="M28 22v48h83Z M28 63h7v7" />
        <Label x={15} y={49}>
          x
        </Label>
        <Label x={56} y={84}>
          x√3
        </Label>
        <Label x={69} y={39}>
          2x
        </Label>
        <Label x={31} y={44}>
          60°
        </Label>
        <Label x={79} y={67}>
          30°
        </Label>
      </>
    ),
  },
  {
    name: "45°–45°–90° triangle",
    alt: "Both legs are s and the hypotenuse is s square root of 2.",
    rule: "s, s, s√2",
    drawing: (
      <>
        <path d="M27 12v62h62Z M27 66h8v8" />
        <Label x={15} y={50}>
          s
        </Label>
        <Label x={56} y={88}>
          s
        </Label>
        <Label x={63} y={41}>
          s√2
        </Label>
        <Label x={30} y={38}>
          45°
        </Label>
        <Label x={59} y={71}>
          45°
        </Label>
      </>
    ),
  },
];

const solidFigures: Figure[] = [
  {
    name: "Rectangular prism",
    alt: "A rectangular prism of length ℓ, width w, and height h.",
    rule: "V = ℓwh",
    drawing: (
      <>
        <path d="M19 36h69v39H19Z M19 36l19-19h69v39L88 75 M88 36l19-19" />
        <Label x={52} y={88}>
          ℓ
        </Label>
        <Label x={101} y={72}>
          w
        </Label>
        <Label x={8} y={57}>
          h
        </Label>
      </>
    ),
  },
  {
    name: "Cylinder",
    alt: "A cylinder with a circular base of radius r and vertical height h.",
    rule: "V = πr²h",
    drawing: (
      <>
        <ellipse cx="55" cy="23" rx="32" ry="12" />
        <path d="M23 23v48a32 12 0 0 0 64 0V23 M55 23h32 M99 23v48 M96 23h6 M96 71h6" />
        <Label x={65} y={19}>
          r
        </Label>
        <Label x={105} y={51}>
          h
        </Label>
      </>
    ),
  },
  {
    name: "Sphere",
    alt: "A sphere with a center-to-surface segment labeled r.",
    rule: "V = ⁴⁄₃πr³",
    drawing: (
      <>
        <circle cx="60" cy="47" r="34" />
        <path d="M26 47a34 11 0 0 0 68 0 M60 47h34" />
        <path d="M26 47a34 11 0 0 1 68 0" strokeDasharray="3 3" />
        <Label x={74} y={44}>
          r
        </Label>
      </>
    ),
  },
  {
    name: "Cone",
    alt: "A cone with base radius r and perpendicular height h.",
    rule: "V = ⅓πr²h",
    drawing: (
      <>
        <path d="M19 73 57 11l38 62a38 12 0 0 1-76 0Z M57 73h38" />
        <path d="M19 73a38 12 0 0 1 76 0 M57 11v62" strokeDasharray="4 3" />
        <Label x={63} y={50}>
          h
        </Label>
        <Label x={73} y={69}>
          r
        </Label>
      </>
    ),
  },
  {
    name: "Rectangular pyramid",
    alt: "A pyramid with base length ℓ, base width w, and perpendicular height h.",
    rule: "V = ⅓ℓwh",
    drawing: (
      <>
        <path d="M12 72h75l23-19L65 9 12 72 M65 9l22 63" />
        <path d="M12 72l23-19h75 M65 9v53 M65 9 35 53" strokeDasharray="4 3" />
        <Label x={49} y={86}>
          ℓ
        </Label>
        <Label x={99} y={72}>
          w
        </Label>
        <Label x={69} y={46}>
          h
        </Label>
      </>
    ),
  },
];

function Diagram({ figure }: { figure: Figure }) {
  return (
    <figure className="min-w-0 text-center">
      <svg
        viewBox="0 0 120 94"
        role="img"
        aria-label={figure.alt}
        className="mx-auto w-full max-w-[115px] text-ink"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        {figure.drawing}
      </svg>
      <figcaption className="text-xs leading-tight">
        <span className="block text-muted-foreground">{figure.name}</span>
        <strong className="mt-1 block text-sm font-medium">{figure.rule}</strong>
      </figcaption>
    </figure>
  );
}

export function MathReferenceSheet() {
  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-6">
        {planeFigures.map((figure) => (
          <Diagram key={figure.name} figure={figure} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-2 gap-y-4 border-y border-line py-4 sm:grid-cols-5">
        {solidFigures.map((figure) => (
          <Diagram key={figure.name} figure={figure} />
        ))}
      </div>
      <ul className="grid list-inside list-disc gap-1 text-sm">
        <li>A full circle measures 360°.</li>
        <li>A full circle measures 2π radians.</li>
        <li>The interior angles of a triangle add up to 180°.</li>
      </ul>
    </div>
  );
}
