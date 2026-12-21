import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
http.createServer((req,res)=>{
 const file=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
 const type={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml'}[path.extname(file)]
 if(!type||!/^[-\w.]+$/.test(file)||!fs.existsSync('site/'+file)){res.writeHead(404).end();return}
 res.setHeader('Content-Type',type)
 fs.createReadStream('site/'+file).pipe(res)
}).listen(4173,'127.0.0.1')

