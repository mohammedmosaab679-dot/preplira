export type Graph = { destroy():void; setExpression(expression:{id:string;latex?:string;text?:string;type?:string;color?:string}):void; setMathBounds(bounds:{left:number;right:number;bottom:number;top:number}):void; getState():unknown; setState(state:unknown):void; observeEvent(name:string,callback:()=>void):void; resize():void };
export type DesmosAPI = { GraphingCalculator:(element:HTMLElement,options:Record<string,unknown>)=>Graph };
declare global { interface Window { Desmos?: DesmosAPI } }
let pending: Promise<DesmosAPI> | null = null;
// Browser API configuration supplied by the project owner. Override for another domain/key.
const key = import.meta.env['VITE_DESMOS_API_KEY'] || '9d2444a238e5463795c7692ab4e87fc6';
export function loadDesmos():Promise<DesmosAPI> {
  if (window.Desmos) return Promise.resolve(window.Desmos);
  if (pending) return pending;
  pending = new Promise((resolve,reject)=>{
    const script=document.createElement('script'); script.id='sel-desmos'; script.async=true;
    script.src=`https://www.desmos.com/api/v1.12/calculator.js?apiKey=${encodeURIComponent(key)}`;
    const fail=()=>{clearTimeout(timer);script.remove();pending=null;reject(new Error('Desmos could not load. Check your connection and the API key’s allowed domains.'));};
    const timer=setTimeout(fail,45000);
    script.onload=()=>{clearTimeout(timer); if(window.Desmos)resolve(window.Desmos);else fail();}; script.onerror=fail;
    document.head.appendChild(script);
  });
  return pending;
}
