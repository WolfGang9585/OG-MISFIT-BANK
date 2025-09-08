// OG MISFITS — Complete Server
const http = require('http'), fs=require('fs'), path=require('path'), url=require('url');
const PORT = process.env.PORT || 5000, HOST='0.0.0.0';

const serve=(req,res)=>{ let p=url.parse(req.url).pathname; if(p==='/') p='/front-end.html';
  const f=path.join(__dirname,p); if(!f.startsWith(__dirname)) return res.end('Forbidden');
  fs.readFile(f,(e,c)=>{ if(e) return res.end('Not found'); 
    const map={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png'};
    res.writeHead(200,{'Content-Type':map[path.extname(f)]||'application/octet-stream'});
    res.end(c); });
};

const server=http.createServer((req,res)=>{
  if (req.url==='/health'){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify({ok:true}));return;}
  serve(req,res);
});
server.listen(PORT,HOST,()=>console.log(`OG MISFITS live on http://${HOST}:${PORT}`));
