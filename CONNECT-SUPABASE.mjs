// Local setup only. Never serves credentials over HTTP or prints them.
import { readFile, writeFile } from 'node:fs/promises';
import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const projectRef = 'qxhlylmtboeqiadtyryy';
const projectUrl = `https://${projectRef}.supabase.co`;

function keyHasRole(value, role) {
  try {
    const parts = value.split('.');
    if (parts.length !== 3) return false;
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    return claims.role === role && (!claims.ref || claims.ref === projectRef);
  } catch {
    return false;
  }
}

export function connectionSettings(existing, publishable, secret) {
  if (!/^[A-Za-z0-9_.-]+$/.test(publishable) ||
      !(publishable.startsWith('sb_publishable_') || keyHasRole(publishable, 'anon'))) {
    throw new Error('Use the Publishable key from Settings > API Keys.');
  }
  if (!/^[A-Za-z0-9_.-]+$/.test(secret) ||
      !(secret.startsWith('sb_secret_') || keyHasRole(secret, 'service_role'))) {
    throw new Error('Use the server Secret key from Settings > API Keys.');
  }
  const settings = {
    SUPABASE_PROJECT_ID: projectRef,
    SUPABASE_URL: projectUrl,
    SUPABASE_PUBLISHABLE_KEY: publishable,
    SUPABASE_SERVICE_ROLE_KEY: secret,
    VITE_SUPABASE_PROJECT_ID: projectRef,
    VITE_SUPABASE_URL: projectUrl,
    VITE_SUPABASE_PUBLISHABLE_KEY: publishable,
  };
  let updated = existing;
  for (const key of Object.keys(settings)) {
    updated = updated.replace(new RegExp(`^[ \\t]*${key}[ \\t]*=.*(?:\\r?\\n|$)`, 'gm'), '');
  }
  return updated.trimEnd() + '\r\n' +
    Object.entries(settings).map(([key, value]) => `${key}=${value}`).join('\r\n') + '\r\n';
}

async function main() {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    console.log('Open this helper in your own PowerShell window to paste the keys privately.');
    process.exitCode = 1;
    return;
  }
  let hidden = false;
  const output = new Writable({
    write(chunk, encoding, callback) {
      if (!hidden) process.stdout.write(chunk, encoding);
      callback();
    },
  });
  const input = createInterface({ input: process.stdin, output, terminal: true, historySize: 0 });
  async function privateInput(prompt) {
    process.stdout.write(prompt);
    hidden = true;
    try {
      return (await input.question('')).trim();
    } finally {
      hidden = false;
      process.stdout.write('\n');
    }
  }
  try {
    console.log('\nConnect Preplira to Supabase');
    console.log(`Project: ${projectRef}`);
    console.log('The project URL is filled in. Existing OpenAI settings will be kept.');
    console.log('Pasted keys stay hidden. Press Enter after pasting each one.\n');
    const publishable = await privateInput('Paste the Publishable key, then press Enter: ');
    const secret = await privateInput('Paste the Secret key, then press Enter: ');
    const envFile = fileURLToPath(new URL('./.env.local', import.meta.url));
    let existing;
    try {
      existing = await readFile(envFile, 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      existing = '';
    }
    await writeFile(envFile, connectionSettings(existing, publishable, secret), { mode: 0o600 });
    console.log('\nSaved. Tell your assistant "saved". Do not send the keys.');
    console.log('The database tables and login setup still need to be completed.');
  } catch (error) {
    if (error.name === 'AbortError') return;
    console.log('\nSetup did not finish. Check that you copied the correct key types.');
    process.exitCode = 1;
  } finally {
    input.close();
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
