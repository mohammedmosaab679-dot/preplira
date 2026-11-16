import {render,screen,fireEvent,cleanup} from '@testing-library/react';
import {afterEach,describe,it,expect,vi} from 'vitest';
import {QuizRunner} from '@/components/QuizRunner';
const questions=[{skill:'Standard English',passage:'Each student ___ a book.',question:'Which verb fits?',answer:1,options:[{text:'have',why:'Each is singular.'},{text:'has',why:'Has agrees with each.'}]}];
afterEach(cleanup);
describe('QuizRunner',()=>{
 it('reveals reasoning, locks the learning answer, and submits the original choice',()=>{const finish=vi.fn();render(<QuizRunner questions={questions} onFinish={finish}/>);fireEvent.click(screen.getByRole('button',{name:/A have/}));expect(screen.getByText('Has agrees with each.')).toBeVisible();expect(screen.getByRole('button',{name:/B has/})).toBeDisabled();fireEvent.click(screen.getByRole('button',{name:'Finish'}));expect(finish).toHaveBeenCalledWith(expect.objectContaining({answers:[0],correct:0}));});
 it('keeps explanations hidden in exam mode and permits answer changes',()=>{const finish=vi.fn();render(<QuizRunner questions={questions} feedback="none" onFinish={finish}/>);fireEvent.click(screen.getByRole('button',{name:/A have/}));fireEvent.click(screen.getByRole('button',{name:/B has/}));expect(screen.queryByText('Has agrees with each.')).toBeNull();fireEvent.click(screen.getByRole('button',{name:'Finish'}));expect(finish).toHaveBeenCalledWith(expect.objectContaining({answers:[1],correct:1}));});
});
