import { describe,expect,it } from 'vitest';
import { ALL_EXAM_QUESTIONS,READING_BANK,MATH_BANK,selectModule,isCorrect,cleanNumericAnswer } from '@/lib/exam-bank';

describe('Full-length exam integrity',()=>{
  it('has sufficient independent questions for both sections',()=>{
    const variants = ALL_EXAM_QUESTIONS.filter((q) => q.id.startsWith("variant-math-"));
    expect(variants.length).toBeGreaterThan(5000);
    expect(new Set(variants.map((q) => q.prompt)).size).toBe(variants.length);
    expect(READING_BANK.length).toBeGreaterThanOrEqual(54);
    expect(MATH_BANK.length).toBeGreaterThanOrEqual(44);
    expect(new Set(ALL_EXAM_QUESTIONS.map(q=>q.id)).size).toBe(ALL_EXAM_QUESTIONS.length);
  });
  it('contains valid unambiguous response structures',()=>{
    for(const q of ALL_EXAM_QUESTIONS){
      expect(q.prompt.trim().length).toBeGreaterThan(10);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
      if(q.input==='choice'){
        expect(q.choices.length).toBe(4);
        expect(new Set(q.choices).size).toBe(4);
        expect(Number(q.answer)).toBeGreaterThanOrEqual(0);
        expect(Number(q.answer)).toBeLessThan(4);
      } else {
        expect(q.choices.length).toBe(0);
        expect(cleanNumericAnswer(q.answer)).not.toBe('');
      }
      expect(isCorrect(q,q.answer)).toBe(true);
    }
  });
  it('builds 98-question four-module adaptive exams without repeats for a range of seeds',()=>{
    for(const seed of [1,77,2026,876534]){
      for(const route of [0.2,0.85]){
        const r1=selectModule('rw',1,seed,[]);
        const r2=selectModule('rw',2,seed+21,r1.map(q=>q.id),route);
        const m1=selectModule('math',1,seed+321,[]);
        const m2=selectModule('math',2,seed+543,m1.map(q=>q.id),route);
        expect([r1.length,r2.length,m1.length,m2.length]).toEqual([27,27,22,22]);
        const all=[...r1,...r2,...m1,...m2];
        expect(new Set(all.map(q=>q.id)).size).toBe(98);
      }
    }
  });
  it('accepts equivalent numeric fractions',()=>{
    const q=MATH_BANK.find(q=>q.input==='number')!;
    expect(isCorrect(q,q.answer)).toBe(true);
    expect(cleanNumericAnswer('3/2')).toBe('1.5');
  });
});
