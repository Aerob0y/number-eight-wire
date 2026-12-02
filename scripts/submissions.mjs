import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { validateSubmission } from '../src/submission-schema.js';
export function submissionHandler({directory,now=()=>Date.now()}={}){
 const requests=new Map();
 return async function(req,res){
  const reply=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
  if(req.method!=='POST'){reply(405,{error:'Use POST to submit a question.'});return;}
  if(!String(req.headers['content-type']||'').startsWith('application/json')){reply(415,{error:'Send JSON.'});return;}
  if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)throw Error();}catch{reply(403,{error:'Submit from this game’s own page.'});return;}}
  const key=req.socket.remoteAddress,stamp=now();
  for(const [ip,times] of requests){const recent=times.filter(t=>stamp-t<3600000);if(recent.length)requests.set(ip,recent);else requests.delete(ip);}
  const recent=requests.get(key)||[];
  if(recent.length>=10){reply(429,{error:'Ten suggestions per hour is the limit. Please try again later.'});return;}
  recent.push(stamp);requests.set(key,recent);
  try{
   const chunks=[];let bytes=0;
   for await(const chunk of req){bytes+=chunk.length;if(bytes>12000){reply(413,{error:'Suggestion is too large.'});return;}chunks.push(chunk);}
   let input;try{input=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{reply(400,{error:'The suggestion could not be read.'});return;}
   const checked=validateSubmission(input);
   if(!checked.ok){reply(400,{error:checked.errors.join(' ')});return;}
   const entry={id:randomUUID(),submittedAt:new Date(stamp).toISOString(),status:'pending-review',...checked.value};
   await mkdir(directory,{recursive:true});
   await appendFile(path.join(directory,'questions.jsonl'),JSON.stringify(entry)+'\n',{encoding:'utf8',flush:true});
   reply(201,{id:entry.id,status:entry.status});
  }catch{if(!res.headersSent)reply(500,{error:'Could not save your suggestion. Please try again or download a draft.'});}
 };
}
