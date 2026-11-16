import {describe,it,expect} from 'vitest';
import {createExam,advanceExam,examQuestions} from '@/lib/exam-engine';
import {gradeCreditExam} from '@/lib/exam-credits';
function paper(mode:'full'|'rw'|'math',adaptive=false){let e=createExam(mode,0,adaptive,104729);while(e.stage<5)e=advanceExam(e,0);return e;}
describe('Exam credit grading',()=>{
 it.each(['full','rw','math'] as const)('grades %s on the server and applies the sitting cap',mode=>{const e=paper(mode);const questions=examQuestions(e);const correct=Object.fromEntries(questions.map(q=>[q.id,q.answer]));expect(gradeCreditExam({mode,seed:e.seed,adaptive:false,answers:correct,questionIds:questions.map(q=>q.id)}).points).toBe(mode==='full'?75:40);expect(gradeCreditExam({mode,seed:e.seed,adaptive:false,answers:{[questions[0]!.id]:questions[0]!.answer},questionIds:questions.map(q=>q.id)}).points).toBe(1);});
 it('rejects duplicate or substituted questions',()=>{const e=paper('math');const ids=examQuestions(e).map(q=>q.id);expect(()=>gradeCreditExam({mode:'math',seed:e.seed,adaptive:false,answers:{},questionIds:[...ids.slice(1),ids[1]!]})).toThrow('verified');});
});
