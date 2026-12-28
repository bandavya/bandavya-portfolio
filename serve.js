const http=require('node:http'),fs=require('node:fs')
http.createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html'
 if(!/^[\w.-]+$/.test(file)||!fs.statSync('dist/'+file,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end()
 res.setHeader('Content-Type',({'pdf':'application/pdf','html':'text/html; charset=utf-8','svg':'image/svg+xml','jpg':'image/jpeg','css':'text/css'})[file.split('.').pop()]||'application/octet-stream')
 fs.createReadStream('dist/'+file).pipe(res)
}).listen(4173,'127.0.0.1')
