import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const root=resolve(process.cwd());
const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".webp":"image/webp"};
const server=createServer(async(req,res)=>{
  try{
    const rawPath=new URL(req.url||"/","http://127.0.0.1").pathname;
    const pathname=decodeURIComponent(rawPath==="/" ? "/index.html" : rawPath);
    const file=resolve(root,"."+pathname);
    if(file!==root && !file.startsWith(root+sep)){res.writeHead(403);res.end("Forbidden");return;}
    const info=await stat(file);
    if(!info.isFile()){res.writeHead(404);res.end("Not found");return;}
    const data=await readFile(file);
    res.writeHead(200,{"content-type":types[extname(file)]||"application/octet-stream","cache-control":"no-store"});
    res.end(data);
  }catch(error){
    res.writeHead(404,{"content-type":"text/plain; charset=utf-8"});
    res.end("Not found");
  }
});
const port=Number(process.env.PORT)||4173;
server.listen(port,"127.0.0.1",()=>process.stdout.write("ARQENTRA browser test server on "+port+"\n"));
