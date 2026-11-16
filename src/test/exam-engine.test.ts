import { describe,it,expect,beforeEach } from 'vitest';
import {createExam,advanceExam,examQuestions,isValidExam,archiveExam,readExamArchive,resumeQuestionIndex} from '@/lib/exam-engine';
import {isCorrect} from '@/lib/exam-bank';
describe('Exam engine',()=>{
 beforeEach(()=>localStorage.clear());
 it('completes a full sitting with 98 unique questions and correct timing',()=>{
  let e=createExam('full',100000000);expect(e.deadline-100000000).toBe(1920000);
  e=advanceExam(e,102000000);expect(e.stage).toBe(1);expect(e.modules[1]).toHaveLength(27);
  e=advanceExam(e,104000000);expect(e.stage).toBe(2);expect(e.deadline-104000000).toBe(600000);
  e=advanceExam(e,105000000);expect(e.stage).toBe(3);expect(e.deadline-105000000).toBe(2100000);
  e=advanceExam(e,108000000);e=advanceExam(e,111000000);
  expect(e.stage).toBe(5);expect(examQuestions(e)).toHaveLength(98);expect(new Set(examQuestions(e).map(q=>q.id)).size).toBe(98);
 });
 it('finishes R&W after two modules and skips Math and the break',()=>{let e=createExam('rw',100000000);e=advanceExam(e);e=advanceExam(e);expect(e.stage).toBe(5);expect(examQuestions(e)).toHaveLength(54);expect(examQuestions(e).every(q=>q.section==='rw')).toBe(true)});
 it('starts Math directly and completes exactly 44 questions',()=>{let e=createExam('math',100000000);expect(e.stage).toBe(3);e=advanceExam(e);e=advanceExam(e);expect(e.stage).toBe(5);expect(examQuestions(e)).toHaveLength(44);expect(examQuestions(e).every(q=>q.section==='math')).toBe(true)});
 it('routes Module 2 from the real answer keys',()=>{const base=createExam('rw',100000000);const low=advanceExam(base);const high=advanceExam({...base,answers:Object.fromEntries(base.modules[0]!.map(q=>[q.id,q.answer]))});const advanced=(qs:typeof base.modules[0])=>qs!.filter(q=>q.difficulty==='advanced').length;expect(advanced(high.modules[1]!)).toBeGreaterThan(advanced(low.modules[1]!))});
 it('rejects corrupt resume states',()=>{expect(isValidExam(null)).toBe(false);expect(isValidExam({stage:0,modules:{}})).toBe(false);expect(isValidExam({...createExam('full'),stage:99})).toBe(false);expect(isValidExam(createExam('full'))).toBe(true)});
 it('archives a completed exam once and preserves its answers',()=>{let e=createExam('rw');e=advanceExam(e);e=advanceExam(e);e.answers[e.modules[0]![0]!.id]='1';archiveExam(e);archiveExam(e);expect(readExamArchive()).toHaveLength(1);expect(readExamArchive()[0]!.answers).toEqual(e.answers)});
 it('resumes the exact question and safely handles legacy or invalid positions',()=>{const exam=createExam('rw');expect(resumeQuestionIndex({...exam,questionIndex:13})).toBe(13);expect(resumeQuestionIndex(exam)).toBe(0);for(const questionIndex of [-1,27,2.5])expect(resumeQuestionIndex({...exam,questionIndex})).toBe(0);expect(advanceExam({...exam,questionIndex:13}).questionIndex).toBe(0)});
});
