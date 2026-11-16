import { useEffect, useState } from 'react';
import { readHistory, subscribeHistory, validStudyAttempt, type StudyAttempt } from '@/lib/study-history';
import { useAuth } from '@/hooks/use-auth';
import { supabase, isSupabaseConfigured } from '@/integrations/supabase/client';
export function useStudyHistory() {
 const {user}=useAuth();const [history,setHistory]=useState<StudyAttempt[]>([]);
 useEffect(()=>{
  let alive=true,remote:StudyAttempt[]=[];
  const update=()=>{if(!alive)return;const local=readHistory();const merged=[...local,...remote.filter(r=>!local.some(l=>l.source===r.source&&Math.abs(new Date(l.at).getTime()-new Date(r.at).getTime())<15000))].sort((a,b)=>b.at.localeCompare(a.at)).slice(0,60);setHistory(merged)};
  update();const unsub=subscribeHistory(update);
  if(user&&isSupabaseConfigured())void supabase.from('study_results').select('id,source,items,created_at').eq('user_id',user.id).order('created_at',{ascending:false}).limit(60).then(({data})=>{if(data){remote=data.map(r=>({id:r.id,source:r.source,at:r.created_at,items:r.items as unknown as StudyAttempt['items']})).filter(validStudyAttempt);update()}});
  return()=>{alive=false;unsub()};
 },[user?.id]);
 return history;
}
