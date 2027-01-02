const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/index.html','utf8')
const {github,linkedin,email,resume}=require('./content')
const links=[...html.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1])
for(const s of links){
 if(s.startsWith('#'))assert(html.includes('id="'+s.slice(1)+'"'))
 else if(s.includes(':'))assert([github,linkedin,'mailto:'+email,github+'/insurer-disclosures-event-study',github+'/handshake-apply-assist','https://handshake-apply-assist.vercel.app/',github+'/finpulse',github+'/readworks-read-along'].includes(s))
 else assert(fs.existsSync('dist/'+s))
}
assert.deepEqual(fs.readFileSync('dist/'+resume),fs.readFileSync('public/'+resume))
assert.equal(html.match(/download=""/g).length,2)
assert.equal(html.match(/class="project"/g).length,7)
assert.equal(html.match(/class="project-date"/g).length,7)
assert(!html.includes('More projects'))
console.log('Verified',links.length,'references, 7 cards and PDF integrity')
const widths=[320,375,430,768,820,1024,1280,1440]
fs.writeFileSync('responsive.html',`<!doctype html><html lang="en"><meta charset="utf-8"><title>Layout checks</title>
<style>body{font:16px system-ui;color:#14223d}iframe{display:block;border:1px solid #bbb;margin:12px 0}</style>
<h1>Portfolio layout checks</h1><p id="results"></p>`+widths.map(w=>'<iframe title="'+w+'px" width="'+w+'" height="800" srcdoc="'+html.replace('<head>','<head><base href=&quot;dist/&quot;>').replaceAll('&quot;','"').replaceAll('&','&amp;').replaceAll('"','&quot;')+'"></iframe>').join('')+`<script>
onload=()=>document.getElementById('results').textContent=Array.from(document.querySelectorAll('iframe'),f=>{
 const d=f.contentDocument
 return f.width+'px '+(d.documentElement.scrollWidth<=Number(f.width)&&d.querySelector('img').naturalWidth&&d.styleSheets.length?'PASS':'CHECK')
}).join(' / ')
</script></html>`)
