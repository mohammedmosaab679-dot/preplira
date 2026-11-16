// Temporary setup page on this computer only. Never logs or returns API keys.
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { connectionSettings } from './CONNECT-SUPABASE.mjs';

const token = randomBytes(32).toString('hex');
const nonce = randomBytes(18).toString('base64');
let origin;
let saved = false;
const page = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Connect Preplira</title>
<style nonce="${nonce}">*{box-sizing:border-box}body{margin:0;background:#f5eddb;color:#26372e;font:17px/1.6 system-ui,sans-serif;padding:36px 20px}main{max-width:570px;margin:0 auto;background:#fffdf7;padding:32px;border:1px solid #d9d5c8;border-radius:22px}small{color:#687266}h1{font:700 36px Georgia,serif;margin:12px 0}p{margin:12px 0 22px}label{display:block;font-weight:700;margin:25px 0 8px}input{width:100%;padding:15px;border:2px solid #b8c2b6;border-radius:10px;font:15px monospace;background:white;color:#17271e}input:focus{outline:3px solid #efb187;border-color:#9b4a22}button{width:100%;padding:16px;margin-top:26px;border:0;border-radius:12px;background:#c95024;color:white;font:700 18px system-ui;cursor:pointer}button:disabled{opacity:.5;cursor:wait}.note{font-size:14px;color:#667365}.message{padding:15px;border-radius:10px;background:#e4eddf;margin-top:20px;white-space:pre-line}.error{background:#ffe6dd;color:#84361d}a{color:#9e411f}.help{font-weight:400;font-size:14px;margin:0 0 12px;color:#667365}#secret{letter-spacing:2px}</style>
<main><small>PREPLIRA · PRIVATE SETUP ON YOUR COMPUTER</small><h1>Connect your accounts.</h1><p>Copy the two keys from Supabase into these boxes. Your project address is already filled in.</p><p class="note">Your keys are saved privately on this computer. They are not sent to chat.</p>
<a href="https://supabase.com/dashboard/project/qxhlylmtboeqiadtyryy/settings/api-keys" target="_blank" rel="noreferrer">Open your Supabase keys page ↗</a>
<form id="connect" autocomplete="off"><label for="publishable">1. Publishable key</label><p class="help">Find Publishable key in Supabase. Click Copy, then paste here.</p><input id="publishable" name="publishable" placeholder="sb_publishable_…" autocomplete="off" autocapitalize="off" spellcheck="false" required maxlength="5000">
<label for="secret">2. Secret key</label><p class="help">Copy the Secret key. Dots will appear when you paste it here.</p><input id="secret" name="secret" type="password" placeholder="sb_secret_…" autocomplete="new-password" required maxlength="5000">
<button id="save">Save connection</button></form><div id="message" role="status" hidden></div><p class="note">This saves the connection. Your assistant will create the database tables and check login next.</p></main>
<script nonce="${nonce}">const form=document.getElementById('connect'),message=document.getElementById('message'),button=document.getElementById('save');form.addEventListener('submit',async(event)=>{event.preventDefault();button.disabled=true;button.textContent='Saving…';message.hidden=true;try{const response=await fetch('/save',{method:'POST',headers:{'Content-Type':'application/json','X-Setup-Token':'${token}'},body:JSON.stringify({publishable:form.publishable.value.trim(),secret:form.secret.value.trim()})});const result=await response.json();message.hidden=false;message.className='message'+(response.ok?'':' error');message.textContent=result.message;if(response.ok){form.reset();form.hidden=true;}else{button.disabled=false;button.textContent='Save connection';}}catch{message.hidden=false;message.className='message error';message.textContent='The setup page could not save. Tell your assistant so they can check it.';button.disabled=false;button.textContent='Save connection';}});</script></html>`;

const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'nonce-${nonce}'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'`);
  function json(status, message) { res.writeHead(status, {'Content-Type':'application/json'});res.end(JSON.stringify({message})); }
  if (req.headers.host !== new URL(origin).host) return json(403, 'This page only works on your computer.');
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
    return res.end(saved ? '<!doctype html><title>Preplira connection saved</title><h1>Saved.</h1><p>Tell your assistant “saved”. The database tables and login checks still remain.</p>' : page);
  }
  if (req.method !== 'POST' || req.url !== '/save') return json(404, 'Page not found.');
  if (req.headers.origin !== origin || req.headers['x-setup-token'] !== token || req.headers['content-type'] !== 'application/json') return json(403, 'Please use the Save button on this setup page.');
  if (saved) return json(409, 'The connection has already been saved.');
  try {
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 16000) return json(413, 'The pasted values are too long. Copy only the two keys.');
    }
    const data = JSON.parse(body);
    if (typeof data.publishable !== 'string' || typeof data.secret !== 'string') return json(400, 'Paste both keys first.');
    const envFile = new URL('./.env.local', import.meta.url);
    let existing;
    try { existing = await readFile(envFile, 'utf8'); } catch (error) {if (error.code !== 'ENOENT') throw error;existing='';}
    const contents = connectionSettings(existing, data.publishable.trim(), data.secret.trim());
    await writeFile(envFile, contents, {mode:0o600});
    saved = true;
    console.log('Supabase connection saved locally. No keys logged.');
    json(200, 'Saved!\nReturn to chat and tell your assistant “saved”.');
    server.close();
  } catch {
    json(400, 'Could not save. Check that box 1 has the Publishable key and box 2 has the Secret key.');
  }
});
server.listen(0, '127.0.0.1', () => {
  origin = `http://127.0.0.1:${server.address().port}`;
  console.log(`Private setup page: ${origin}`);
});
setTimeout(()=>server.close(), 30*60*1000).unref();
