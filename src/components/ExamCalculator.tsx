import { DesmosGraph } from '@/components/DesmosGraph';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

// Small, self-contained expression parser. No eval, Function, remote scripts or API keys.
const functions = new Set(['sin','cos','tan','sqrt','abs','ln','log']);
export function calculate(expr: string, x = 0): number {
  const cleaned = expr.replace(/π/gi,'pi').replace(/×/g,'*').replace(/÷/g,'/');
  const tokens = cleaned.match(/(?:\d*\.\d+|\d+\.?\d*)|[a-zA-Z]+|[+\-*/^(),]/g) ?? [];
  if (tokens.join('').toLowerCase() !== cleaned.replace(/\s/g,'').toLowerCase()) throw new Error('Invalid input');
  let i = 0;
  const primary = (): number => {
    const t = tokens[i++];
    if (!t) throw new Error('Incomplete expression');
    if (t === '+') return primary();
    if (t === '-') return -primary();
    if (t === '(') { const v = sum(); if (tokens[i++] !== ')') throw new Error('Unclosed parenthesis'); return v; }
    if (t.toLowerCase() === 'x') return x;
    if (t.toLowerCase() === 'pi') return Math.PI;
    if (t.toLowerCase() === 'e') return Math.E;
    if (functions.has(t.toLowerCase())) {
      if (tokens[i++] !== '(') throw new Error('Use function(value)');
      const v = sum(); if (tokens[i++] !== ')') throw new Error('Unclosed function');
      switch(t.toLowerCase()) { case 'sin': return Math.sin(v); case 'cos': return Math.cos(v); case 'tan': return Math.tan(v); case 'sqrt': return Math.sqrt(v); case 'abs': return Math.abs(v); case 'ln': return Math.log(v); default: return Math.log10(v); }
    }
    const n = Number(t); if (!Number.isFinite(n)) throw new Error('Unknown token'); return n;
  };
  const power = (): number => { let a = primary(); if (tokens[i] === '^') { i++; a=Math.pow(a,power()); } return a; };
  const product = (): number => { let a = power(); while(tokens[i] === '*' || tokens[i] === '/') { const op=tokens[i++]; const b=power(); a=op==='*'?a*b:a/b; } return a; };
  const sum = (): number => { let a = product(); while(tokens[i] === '+' || tokens[i] === '-') { const op=tokens[i++]; const b=product(); a=op==='+'?a+b:a-b; } return a; };
  const result=sum(); if(i!==tokens.length||!Number.isFinite(result)) throw new Error('Could not calculate'); return result;
}

export function ExamCalculator({ onClose, storageKey }: { onClose: () => void; storageKey?: string | undefined }) {
  return <Dialog open onOpenChange={open=>{if(!open)onClose()}}><DialogContent className="max-w-3xl border-line bg-paper p-5"><DialogTitle className="font-display text-2xl">Desmos graphing calculator</DialogTitle><DialogDescription className="text-xs">Your working is saved for this practice exam.</DialogDescription><DesmosGraph storageKey={storageKey} className="h-[min(65vh,600px)]"/></DialogContent></Dialog>;
}

export function FormulaReference({ onClose }: { onClose: () => void }) {
  return <Dialog open onOpenChange={open=>{if(!open)onClose()}}><DialogContent className="exam-dialog sm:max-w-2xl">
    <DialogTitle className="pr-6 text-xl font-bold">Mathematics reference sheet</DialogTitle>
    <DialogDescription>The following common geometric formulas are provided for practice.</DialogDescription>
    <div className="mt-6 grid gap-3 sm:grid-cols-2">{[
      ['Area of rectangle','A = lw'],['Area of triangle','A = ½bh'],['Area of circle','A = πr²'],['Circumference of circle','C = 2πr'],
      ['Pythagorean theorem','a² + b² = c²'],['Volume of rectangular prism','V = lwh'],['Volume of cylinder','V = πr²h'],['Volume of sphere','V = ⁴⁄₃πr³'],
      ['Volume of cone','V = ⅓πr²h'],['Volume of pyramid','V = ⅓Bh'],['Degrees in a circle','360°'],['Radians in a circle','2π'],
      ['Special right triangle 30-60-90','x, x√3, 2x'],['Special right triangle 45-45-90','x, x, x√2'],
    ].map(([name,formula])=><div key={name} className="rounded-xl bg-butter/15 p-4"><div className="text-xs text-muted-foreground">{name}</div><div className="mt-1 font-display text-xl font-semibold">{formula}</div></div>)}</div>
  </DialogContent></Dialog>;
}
