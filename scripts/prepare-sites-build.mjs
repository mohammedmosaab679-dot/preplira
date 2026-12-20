import {cp,mkdir,writeFile,realpath,rm,readFile,readdir,copyFile} from 'node:fs/promises';
import {constants} from 'node:fs';
import {resolve} from 'node:path';

const privateFile = /(?:^|\/)(?:\.env(?:\.[^/]*)?|\.git|node_modules|\.openai|src|supabase|drizzle|scripts|\.preview|\.output)(?:\/|$)|\.(?:map|pdf|ts|tsx|jsx|mts|cts|pem|pfx|key|sql|zip|tar|gz)$/i;
const secretPattern = /sk-(?:proj-)?[a-zA-Z0-9_-]{30,}|sb_secret_[a-zA-Z0-9_-]{12,}|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/;
const jwtPattern = /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g;

async function auditPublicFiles(path, prefix = '') {
  for (const entry of await readdir(path, {withFileTypes: true})) {
    const name = prefix + entry.name;
    if (entry.isSymbolicLink() || privateFile.test(name)) {
      throw new Error(`Refusing to publish a private file or link: ${name}`);
    }
    const file = resolve(path, entry.name);
    if (entry.isDirectory()) {
      await auditPublicFiles(file, `${name}/`);
      continue;
    }
    if (!/\.(?:html|js|mjs|css|json|txt|svg)$/i.test(name)) continue;
    const content = await readFile(file, 'utf8');
    if (/sourceMappingURL\s*=\s*data:/i.test(content)) {
      throw new Error(`Refusing to publish an embedded source map in ${name}`);
    }
    const privilegedJwt = [...content.matchAll(jwtPattern)].some(([token]) => {
      try {
        const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));
        return ['service_role', 'supabase_admin'].includes(payload.role);
      } catch {
        return false;
      }
    });
    if (secretPattern.test(content) || privilegedJwt) {
      throw new Error(`Refusing to publish a possible server credential in ${name}`);
    }
  }
}

// Content-hashed files from the previous public release keep existing tabs working
// when they request a lazy-loaded route or stylesheet after a deploy.
const previousAssets = process.env.PREPLIRA_PREVIOUS_PUBLIC_ASSETS;
if (previousAssets) {
  const destination = resolve('.output/public/assets');
  await mkdir(destination, {recursive: true});
  let retained = 0;
  for (const entry of await readdir(previousAssets, {withFileTypes: true})) {
    if (!entry.isFile() || !/-[A-Za-z0-9_-]{8}\.[A-Za-z0-9]+$/.test(entry.name)) continue;
    try {
      await copyFile(resolve(previousAssets, entry.name), resolve(destination, entry.name), constants.COPYFILE_EXCL);
      retained++;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
    }
  }
  console.log(`Retained ${retained} previous release assets for open browser tabs.`);
}

await auditPublicFiles('.output/public');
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
await cp('src/worker/reminders.mjs','dist/server/reminders.mjs');
await mkdir('dist/.openai',{recursive:true});
await cp('.openai/hosting.json','dist/.openai/hosting.json');
await writeFile('dist/server/index.js',`let handler;
export default {async fetch(request,env,context){
 for(const key of ['PREPLIRA_USERNAME_NAMESPACE','SUPABASE_URL','SUPABASE_PUBLISHABLE_KEY','SUPABASE_SERVICE_ROLE_KEY','OPENAI_API_KEY','OPENAI_MODEL','PUBLIC_SITE_URL','PAYMOB_SECRET_KEY','PAYMOB_PUBLIC_KEY','PAYMOB_API_KEY','PAYMOB_HMAC_SECRET','PAYMOB_INTEGRATION_ID','PAYMOB_PLAN_ID','PAYMOB_DISCOUNT_PLAN_ID','PAYMOB_PRICE_CENTS','PAYMOB_CURRENCY']){if(typeof env?.[key]==='string')process.env[key]=env[key];}
 handler??=import('./index.mjs').then(m=>m.default);
 return (await handler).fetch(request,env,context);
},async scheduled(event,env,context){
 context.waitUntil(import('./reminders.mjs').then(m=>m.sendStreakReminders(env)));
}};\n`);
console.log('Prepared server-backed Sites artifact.');
