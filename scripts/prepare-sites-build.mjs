import {cp,mkdir,writeFile,realpath,rm} from 'node:fs/promises';
import {resolve} from 'node:path';

const workspace = await realpath('.');
for (const directory of ['dist/client', 'dist/server']) {
  const target = resolve(workspace, directory);
  const existing = await realpath(target).catch((error) => {
    if (error.code === 'ENOENT') return undefined;
    throw error;
  });
  if (existing && existing !== target) throw new Error(`Unexpected build output path: ${target}`);
  if (existing) await rm(target, {recursive:true});
}

await mkdir('dist/server',{recursive:true});
await cp('.output/server','dist/server',{recursive:true});
await cp('.output/public','dist/client',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
await cp('.openai/hosting.json','dist/.openai/hosting.json');
await writeFile('dist/server/index.js',`let handler;
export default {async fetch(request,env,context){
 for(const key of ['PREPLIRA_USERNAME_NAMESPACE','SUPABASE_URL','SUPABASE_PUBLISHABLE_KEY','SUPABASE_SERVICE_ROLE_KEY','OPENAI_API_KEY','OPENAI_MODEL','AI_PREVIEW_FREE','PUBLIC_SITE_URL','PAYMOB_SECRET_KEY','PAYMOB_PUBLIC_KEY','PAYMOB_API_KEY','PAYMOB_HMAC_SECRET','PAYMOB_INTEGRATION_ID','PAYMOB_PLAN_ID','PAYMOB_DISCOUNT_PLAN_ID','PAYMOB_PRICE_CENTS','PAYMOB_CURRENCY']){if(typeof env?.[key]==='string')process.env[key]=env[key];}
 handler??=import('./index.mjs').then(m=>m.default);
 return (await handler).fetch(request,env,context);
}};\n`);
console.log('Prepared server-backed Sites artifact.');
