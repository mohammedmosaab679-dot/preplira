import {describe,it,expect,beforeEach} from 'vitest';
import {recordAttempt,readHistory,summarizeHistory} from '@/lib/study-history';
describe('Study history',()=>{
 beforeEach(()=>localStorage.clear());
 const item={skill:'Standard English',question:'test',picked:'A',correct:'B',ok:false};
 it('keeps multiple sessions without overwriting the previous attempt',()=>{recordAttempt({id:'a',source:'Practice',at:'2026-10-09T12:00:00Z',items:[item]});recordAttempt({id:'b',source:'Practice',at:'2026-10-09T13:00:00Z',items:[{...item,ok:true}]});expect(readHistory()).toHaveLength(2);expect(summarizeHistory(readHistory())).toMatchObject({count:2,accuracy:50});});
 it('deduplicates the same exam and caps history',()=>{for(let i=0;i<70;i++)recordAttempt({id:String(i),source:'Mock',at:new Date(i).toISOString(),items:[item]});expect(readHistory()).toHaveLength(60);recordAttempt({id:'69',source:'Mock',at:new Date(69).toISOString(),items:[item]});expect(readHistory()).toHaveLength(60)});
 it('brings forward the last legacy practice result',()=>{localStorage.setItem('sat:last-results',JSON.stringify({source:'Practice',at:'2026-10-09T12:00:00Z',items:[item]}));expect(readHistory()).toHaveLength(1);expect(summarizeHistory(readHistory()).count).toBe(1)});
 it('rejects malformed question records without crashing the dashboard',()=>{localStorage.setItem('sel:study-history:v2',JSON.stringify([{id:'a',source:'test',at:'today',items:[null]}]));expect(readHistory()).toEqual([])});
 it('continues with empty history when storage is malformed',()=>{localStorage.setItem('sel:study-history:v2','{broken');expect(readHistory()).toEqual([]);localStorage.setItem('sel:study-history:v2',JSON.stringify([{id:'a',items:null}]));expect(readHistory()).toEqual([])});
});
