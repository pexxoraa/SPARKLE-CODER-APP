// The full browser app is built from the same UI as the Python engine.
// Keep the standalone scratch editor available for existing browser-only files.
import {readFile,writeFile,copyFile} from 'node:fs/promises';
const source=new URL('../sparkle_coder/ui/',import.meta.url);
const target=new URL('../gateway/public/',import.meta.url);
for(const name of ['app.js','app.css','qrcode.js'])await copyFile(new URL(name,source),new URL(name==='app.js'?'agent.js':name==='app.css'?'agent.css':name,target));
let html=await readFile(new URL('index.html',source),'utf8');
html=html.replace('<html lang="en">','<html lang="en" data-runtime="cloud">')
  .replace('/app.css','/agent.css')
  .replace('<link rel="stylesheet" href="/agent.css">','<link rel="stylesheet" href="/agent.css">\n  <link rel="stylesheet" href="/cloud-features.css">')
  .replace('<script src="/app.js" defer></script>','<link rel="manifest" href="/manifest.webmanifest">\n  <meta name="theme-color" content="#0b0f14">\n  <script src="/cloud-adapter.js" defer></script>\n  <script src="/agent.js" defer></script>\n  <script src="/cloud-features.js" defer></script>')
  .replace('Build, inspect, and verify software on your own computer.','Build, inspect, and verify software in your cloud project.')
  .replace('<meta name="description" content="SPARKLE CODER, your personal coding agent with SPARKLE AI. Build, inspect, and verify software in your cloud project.">', '<meta name="description" content="SPARKLE CODER, your personal coding agent with SPARKLE AI. Build, inspect, and verify software in your cloud project.">\n  <link rel="canonical" href="https://sparklecoder.premmacharla.me/">');
await writeFile(new URL('index.html',target),html);
console.log('Gateway UI built from the shared full agent interface.');
