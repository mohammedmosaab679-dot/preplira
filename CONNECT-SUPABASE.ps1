# Run locally to save the owner's Supabase configuration. Never prints API keys.
$ErrorActionPreference='Stop'
try {
 Write-Host 'Connect Preplira to Supabase' -ForegroundColor Cyan
 Write-Host 'Your OpenAI settings will be kept. Do not send your secret key in chat.'
 $projectUrl=(Read-Host '1. Paste the Project URL (https://YOUR-PROJECT.supabase.co)').Trim().TrimEnd('/')
 $projectUri=$null
 if (-not [Uri]::TryCreate($projectUrl,[UriKind]::Absolute,[ref]$projectUri) -or $projectUri.Scheme -ne 'https' -or $projectUri.Host -notmatch '^[a-z0-9-]+\.supabase\.co$' -or $projectUri.AbsolutePath -ne '/' -or $projectUri.Query -or $projectUri.UserInfo) {throw 'Use the Project URL from Supabase. It should end with .supabase.co.'}
 $publishableKey=(Read-Host '2. Paste the Publishable key (sb_publishable_... or the older anon key)').Trim()
 $privateValue=Read-Host '3. Paste the Secret key (sb_secret_... or the older service_role key; input is hidden)' -AsSecureString
 $privatePointer=[Runtime.InteropServices.Marshal]::SecureStringToBSTR($privateValue)
 try {$serviceKey=[Runtime.InteropServices.Marshal]::PtrToStringBSTR($privatePointer).Trim()}finally{[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($privatePointer)}
 function Test-LegacyRole([string]$keyValue,[string]$expectedRole){
  try {
   $parts=$keyValue.Split('.')
   if($parts.Length -ne 3){return $false}
   $encoded=$parts[1].Replace('-','+').Replace('_','/')
   $encoded=$encoded.PadRight($encoded.Length+(4-$encoded.Length%4)%4,'=')
   $claims=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($encoded)) | ConvertFrom-Json
   return $claims.role -eq $expectedRole
  } catch {return $false}
 }
 if($publishableKey -match '[\r\n]' -or (-not $publishableKey.StartsWith('sb_publishable_') -and -not (Test-LegacyRole $publishableKey 'anon'))) {throw 'That is not a Publishable or anon key. Find it in Settings > API Keys.'}
 if($serviceKey -match '[\r\n]' -or (-not $serviceKey.StartsWith('sb_secret_') -and -not (Test-LegacyRole $serviceKey 'service_role'))) {throw 'That is not a server Secret or service_role key. Find it in Settings > API Keys.'}
 $projectRef=$projectUri.Host.Split('.')[0]
 $envFile=Join-Path $PSScriptRoot '.env.local'
 $content=if(Test-Path -LiteralPath $envFile){[IO.File]::ReadAllText($envFile)}else{''}
 $values=[ordered]@{SUPABASE_PROJECT_ID=$projectRef;SUPABASE_URL=$projectUrl;SUPABASE_PUBLISHABLE_KEY=$publishableKey;SUPABASE_SERVICE_ROLE_KEY=$serviceKey;VITE_SUPABASE_PROJECT_ID=$projectRef;VITE_SUPABASE_URL=$projectUrl;VITE_SUPABASE_PUBLISHABLE_KEY=$publishableKey}
 foreach($setting in $values.GetEnumerator()){
  $pattern='(?m)^\s*'+[regex]::Escape($setting.Key)+'\s*=.*(?:\r?\n|$)'
  $content=[regex]::Replace($content,$pattern,'')
 }
 $newLines=($values.GetEnumerator() | ForEach-Object {$_.Key+'='+$_.Value}) -join "`r`n"
 [IO.File]::WriteAllText($envFile,$content.TrimEnd()+"`r`n"+$newLines+"`r`n",[Text.UTF8Encoding]::new($false))
 Write-Host 'Saved. Your keys were not printed. Restart the website preview next.' -ForegroundColor Green
} catch {
 Write-Host 'The Supabase connection was not saved. Check the Project URL and key types, then try again.' -ForegroundColor Yellow
} finally {
 $serviceKey=$null;$publishableKey=$null;$content=$null;$newLines=$null;$values=$null
 if($privateValue){$privateValue.Dispose()}
 [void](Read-Host 'Press Enter to close')
}
