// Regenerates the narrated videos. Requires ffmpeg, espeak-ng and playwright-core.
// Set PLAYWRIGHT_MODULE to the installed playwright-core module if it is not local.
import {createRequire} from 'node:module';
import {execFileSync, spawn} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {topics} from '../public/content.js';
import {diagram} from '../public/diagrams.js';
import {robot} from '../public/robot.js';

const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright-core');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'public','videos');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bright-home-'));
fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || undefined,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:960,height:540}});
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const run=(cmd,args)=>execFileSync(cmd,args,{stdio:['ignore','pipe','pipe']}).toString();
const duration=f=>parseFloat(run('ffprobe',['-v','error','-show_entries','format=duration','-of','default=nw=1:nk=1',f]));
const stamp=n=>{const ms=Math.round(n*1000);return new Date(ms).toISOString().slice(11,23);};
const metadata={};

const selected=process.argv.slice(2);
for(const topic of topics.filter(t=>!selected.length||selected.includes(t.id))){
 const scenes=[
   ...topic.video.map((text,i)=>({text,heading:['The overview','Understanding the system','What the electrician does','Checks and completion'][i],part:i})),
   {text:'This video is for education only. Always use a qualified electrician to carry out electrical work in your home.',heading:'Safety first',part:4,safety:true}
 ];
 // Use topic-specific headings for the middle scenes.
 scenes[0].heading='The overview';
 const clips=[];
 let elapsed=0;
 let vtt='WEBVTT\n\n';
 for(let i=0;i<scenes.length;i++){
   const sc=scenes[i];
   const wav=path.join(tmp,`${topic.id}-${i}.wav`);
   run('espeak-ng',['-v','en-gb','-s','158','-p','55','-w',wav,sc.text]);
   const dur=duration(wav)+0.8;
   await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
   *{box-sizing:border-box}body{margin:0;width:960px;height:540px;overflow:hidden;background:${topic.tint};font-family:Inter,Arial,sans-serif;color:#252447}
   header{height:82px;background:#252447;color:white;display:flex;align-items:center;padding:0 30px;gap:18px}
   .brand{background:#ffcf33;color:#252447;border-radius:10px;padding:8px 12px;font-weight:800;font-size:16px}
   h1{font-size:27px;margin:0;flex:1}.count{font-size:16px;color:#fff}
   main{display:flex;padding:18px 26px 0;gap:18px;height:350px}
   .visual{flex:1;background:white;border:3px solid #252447;border-radius:20px;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:8px}
   .visual svg{width:100%;height:100%}
   aside{width:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:8px}
   aside .robot{width:125px;height:135px}aside h2{font-size:23px;line-height:1.15;margin:0}
   .safe{background:#ffcf33;border:3px solid #252447;border-radius:18px;padding:45px;text-align:center;margin:20px}
   .safe h2{font-size:48px;margin:0 0 18px}.safe p{font-size:25px;margin:0;line-height:1.4}
   footer{position:absolute;bottom:0;left:0;right:0;height:94px;background:#fff;border-top:3px solid #252447;padding:12px 30px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:21px;font-weight:600;line-height:1.35}
   .progress{position:absolute;top:0;left:0;height:5px;background:${topic.color}}
   @keyframes flow{to{stroke-dashoffset:-36}}
   </style></head><body>
   <header><span class="brand">Bright Home</span><h1>${esc(topic.title)}</h1><span class="count">${i+1} / ${scenes.length}</span></header>
   <main><div class="visual">${sc.safety?'<div class="safe"><h2>Use a qualified electrician</h2><p>UK mains electricity can cause fatal electric shock and fire.</p></div>':diagram(topic.id,false)}</div>
   <aside>${robot()}<h2>${esc(sc.heading)}</h2></aside></main>
   <footer>${esc(sc.text)}<div class="progress"></div></footer></body></html>`);
   // Highlight relevant diagram components in sequence.
   const fps=6;
   const frames=Math.ceil(dur*fps);
   const clip=path.join(tmp,`${topic.id}-${i}.mp4`);
   const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-i','pipe:0','-i',wav,
     '-vf','fps=24,format=yuv420p','-af','apad','-t',dur.toFixed(3),'-c:v','libx264','-preset','veryfast','-crf','27','-tune','animation',
     '-c:a','aac','-b:a','64k','-ar','44100','-ac','1',clip],{stdio:['pipe','inherit','inherit']});
   const done=new Promise((resolve,reject)=>ff.on('close',code=>code===0?resolve():reject(new Error('ffmpeg failed '+code))));
   for(let f=0;f<frames;f++){
     await page.evaluate(({f,i,frames})=>{
       document.querySelectorAll('.flow').forEach(el=>el.style.strokeDashoffset=String(-f*3));
       const parts=[...document.querySelectorAll('.part')].sort((a,b)=>a.dataset.part-b.dataset.part);
       const active=Math.min(parts.length-1,Math.floor(i*parts.length/4)+ (f>frames/2?1:0));
       parts.forEach((el,j)=>{
         el.style.opacity=(j===active||j===Math.max(0,active-1))?'1':'.48';
       });
       const bot=document.querySelector('.robot');
       bot.style.transform=`translateY(${Math.sin(f/3)*4}px)`;
       document.querySelector('.progress').style.width=((i+f/frames)/5*100)+'%';
     },{f,i,frames});
     const buf=await page.screenshot({type:'jpeg',quality:85});
     if(i===0&&f===0) fs.writeFileSync(path.join(out,topic.id+'.jpg'),buf);
     if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once('drain',r));
   }
   ff.stdin.end();
   await done;
   clips.push(clip);
   const actual=duration(clip);
   vtt+=`${i+1}\n${stamp(elapsed)} --> ${stamp(elapsed+actual)}\n${sc.text}\n\n`;
   elapsed+=actual;
 }
 const list=path.join(tmp,topic.id+'.txt');
 fs.writeFileSync(list,clips.map(c=>`file '${c}'`).join('\n'));
 run('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',list,'-c','copy','-movflags','+faststart',path.join(out,topic.id+'.mp4')]);
 fs.writeFileSync(path.join(out,topic.id+'.vtt'),vtt);
 metadata[topic.id]=Math.round(duration(path.join(out,topic.id+'.mp4')));
 console.log(topic.id,metadata[topic.id]+'s',Math.round(fs.statSync(path.join(out,topic.id+'.mp4')).size/1024)+' KB');
}
await browser.close();
const metaPath=path.join(root,'public','video-data.js');
let previous={};
if(fs.existsSync(metaPath)) previous=(await import(pathToFileURL(metaPath))).videoDurations;
fs.writeFileSync(metaPath,'export const videoDurations = '+JSON.stringify({...previous,...metadata},null,2)+';\n');
fs.rmSync(tmp,{recursive:true,force:true});
