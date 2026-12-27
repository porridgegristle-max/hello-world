import {topics, regions, SAFETY} from './content.js';
import {diagram} from './diagrams.js';
import {robot} from './robot.js';
import {ask} from './bot.js';
import {videoDurations} from './video-data.js';

const main=document.querySelector('#main');
const messages=document.querySelector('#messages');
const assistant=document.querySelector('#assistant');
const toggle=document.querySelector('#ask-toggle');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>`${Math.floor((n||0)/60)}:${String((n||0)%60).padStart(2,'0')}`;
let state={view:'home'};
let tour=false;
let pending=null;
let completed=new Set();
try{completed=new Set(JSON.parse(localStorage.getItem('bright-home-completed')||'[]').filter(id=>topics.some(t=>t.id===id)));}catch{}
const save=()=>{try{localStorage.setItem('bright-home-completed',JSON.stringify([...completed]));}catch{}};
let quizIndex=0, quizScore=0, quizAnswered=false;
let region='England';

const warning=()=>`<div class="lesson-warning"><span aria-hidden="true">⚠</span><p><strong>Use a qualified electrician.</strong> ${esc(SAFETY.replace('Always use a qualified electrician for electrical installation, alteration and repair. ',''))}</p></div>`;
const botSays=(text)=>`<div class="narrator"><div class="narrator-avatar">${robot()}</div><div><strong>Sparky says</strong><p>${esc(text)}</p></div></div>`;

function parse(){
 const parts=location.hash.replace(/^#\/?/,'').split('/');
 if(parts[0]==='lesson'){
   const topic=topics.find(t=>t.id===parts[1]);
   if(topic)return {view:'topic',topic:topic.id};
 }
 if(['videos','rules','safety','quiz'].includes(parts[0]))return {view:parts[0]};
 return {view:'home'};
}
function urlFor(a){
 if(a.view==='topic')return '#/lesson/'+a.topic;
 return a.view==='home'?'#/':'#/'+a.view;
}
function go(a){
 const url=urlFor(a);
 if(location.hash===url || (url==='#/' && !location.hash)){
   if(a.section||a.part!==undefined) focusSection(a);
   else {render();window.scrollTo({top:0});}
 }else{
   pending=a;
   location.hash=url;
 }
 closeAssistant();
}
function focusSection(a){
 if(a.part!==undefined && a.part!==null) selectPart(Number(a.part));
 const el=document.getElementById(a.section);
 if(el){
   el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
   if(a.play){const v=el.querySelector('video');if(v)v.play().catch(()=>{});}
 }
}

function topicIcon(t){
 const paths={
 supply:'<path d="M27 5 12 27h12l-3 18 17-24H26z"/>',
 'consumer-units':'<rect x="7" y="9" width="34" height="30" rx="4"/><path d="M16 17v14M24 17v14M32 17v14"/>',
 rewiring:'<path d="m6 23 18-15 18 15M11 20v21h26V20M25 22l-7 10h7l-3 7"/>',
 lighting:'<path d="M18 33c0-7-7-8-7-16a13 13 0 0 1 26 0c0 8-7 9-7 16zM19 39h10M21 44h6"/>',
 sockets:'<rect x="7" y="7" width="34" height="34" rx="7"/><path d="M24 14v7M15 29h5M28 29h5"/>',
 earthing:'<path d="M24 6v23M10 29h28M15 36h18M20 43h8"/>',
 bathrooms:'<path d="M24 5S11 22 11 30a13 13 0 0 0 26 0C37 22 24 5 24 5z"/>',
 kitchens:'<path d="M24 5c3 10 13 12 13 24a13 13 0 0 1-26 0c0-7 4-11 7-14 0 6 3 7 4 7 3-6 2-11 2-17z"/>',
 outdoors:'<circle cx="24" cy="24" r="9"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4"/>',
 testing:'<rect x="10" y="6" width="28" height="36" rx="5"/><path d="m17 24 5 5 10-12"/>'
 };
 return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[t.id]}</svg>`;
}

function home(){
 return `
 <section class="hero">
   <div class="hero-copy">
     <span class="eyebrow">THE UK HOME ELECTRICAL GUIDE</span>
     <h1>Understand the power <span>behind your walls.</span></h1>
     <p>From fuse boards to light fittings, I'll show you how your home's electricity works and what a qualified electrician does.</p>
     <div class="actions"><button class="button primary" data-command="tour">Start a guided tour <span aria-hidden="true">→</span></button><a class="button secondary" href="#/videos">Watch the videos</a></div>
     <div class="hero-stats"><span><b>10</b> illustrated lessons</span><span><b>10</b> narrated videos</span><span><b>1</b> friendly guide</span></div>
   </div>
   <div class="hero-art">
     <div class="speech">Hello, I'm Sparky!<br><small>Let me show you around.</small></div>
     ${robot('hero-robot')}
     <span class="spark spark-one" aria-hidden="true">✦</span><span class="spark spark-two" aria-hidden="true">✦</span>
     <div class="hero-wire wire-brown"></div><div class="hero-wire wire-blue"></div><div class="hero-wire wire-green"></div>
   </div>
 </section>
 <section class="section">
   <div class="section-heading"><div><span class="eyebrow">EXPLORE YOUR HOME</span><h2>What would you like to learn?</h2></div>
   <label class="search"><span class="sr-only">Search lessons</span><input type="search" id="search" placeholder="Search lessons…"></label></div>
   <p class="progress-label">${completed.size} of ${topics.length} lessons completed</p>
   <div class="topic-grid" id="topic-grid">${topics.map((t,i)=>`
     <a class="topic-card" href="#/lesson/${t.id}" data-search="${esc((t.title+' '+t.summary+' '+t.keywords).toLowerCase())}" style="--accent:${t.color};--tint:${t.tint}">
       <div class="card-top"><span class="topic-icon">${topicIcon(t)}</span><span class="card-number">${completed.has(t.id)?'✓ Completed':String(i+1).padStart(2,'0')}</span></div>
       <h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p><span class="card-link">Explore lesson <span aria-hidden="true">→</span></span>
     </a>`).join('')}</div>
   <p id="no-results" class="empty" hidden>No lessons match your search. Try another word or ask Sparky.</p>
 </section>
 <section class="home-bottom">
   <div><span class="eyebrow">BEFORE YOU BEGIN</span><h2>Learn here. Leave the work to a professional.</h2><p>UK mains electricity can cause fatal electric shock and fire. Use these lessons to understand a quote, plan a project and ask your electrician informed questions.</p></div>
   <a class="button primary" href="#/safety">Safety and finding an electrician →</a>
 </section>`;
}

function lesson(t){
 const i=topics.indexOf(t), prev=topics[i-1], next=topics[i+1];
 return `<article style="--accent:${t.color};--tint:${t.tint}">
 <a class="back" href="#/">← All lessons</a>
 ${tour?`<div class="tour-bar"><span><strong>Guided tour</strong> · Lesson ${i+1} of ${topics.length}</span><div><button data-command="previous" ${i===0?'disabled':''}>Previous</button><button data-command="next">${next?'Next lesson':'Finish tour'}</button><button data-command="end-tour">End tour</button></div></div>`:''}
 <div class="lesson-hero"><span class="eyebrow">LESSON ${i+1} OF ${topics.length}</span><h1>${esc(t.title)}</h1><p>${esc(t.intro)}</p>
 <div class="actions"><button class="button small primary" data-command="read">Read this lesson aloud</button><button class="button small secondary" data-command="stop-reading">Stop reading</button></div></div>
 ${warning()}
 <nav class="lesson-nav" aria-label="On this page"><button data-scroll="diagram">Diagram</button><button data-scroll="video">Video</button><button data-scroll="steps">The procedure</button><button data-scroll="details">More detail</button><button data-scroll="checklist">Questions to ask</button></nav>
 <div class="facts">${t.facts.map(f=>`<div><strong>${esc(f[0])}</strong><span>${esc(f[1])}</span></div>`).join('')}</div>
 <section class="section panel" id="diagram">
   <div class="section-heading"><div><span class="eyebrow">EXPLORE THE DIAGRAM</span><h2>See how it fits together</h2></div></div>
   <p>Select a numbered component in the diagram or the list below.</p>
   <div class="diagram-wrap" tabindex="0" role="region" aria-label="Scrollable diagram">${diagram(t.id)}</div>
   <p class="mobile-hint">Swipe sideways to see the whole diagram.</p>
   <div class="part-buttons">${t.parts.map((p,j)=>`<button data-select="${j}" aria-pressed="false"><span>${j+1}</span>${esc(p.name)}</button>`).join('')}</div>
   <div class="part-description" id="part-description" aria-live="polite"></div>
   <p class="fine">Simplified educational diagram. Actual installations vary.</p>
 </section>
 <section class="section panel" id="video">
   <span class="eyebrow">WATCH AND LISTEN</span><h2>Sparky explains it on video</h2>
   <video controls playsinline preload="metadata" poster="/videos/${t.id}.jpg" aria-label="${esc(t.title)} video">
     <source src="/videos/${t.id}.mp4" type="video/mp4">
     <track kind="captions" src="/videos/${t.id}.vtt" srclang="en-GB" label="English" default>
     Your browser does not support embedded video.
   </video>
   <p id="video-error" class="empty" hidden>The video could not be loaded. You can read the transcript below.</p>
   <details><summary>Read the video transcript</summary><ol>${t.video.map(v=>`<li>${esc(v)}</li>`).join('')}<li>This video is for education only. Always use a qualified electrician to carry out electrical work in your home.</li></ol></details>
 </section>
 <section class="section" id="steps">
   <span class="eyebrow">STEP BY STEP</span><h2>How a qualified electrician does the work</h2>
   <ol class="steps">${t.steps.map((s,j)=>`<li><span class="step-number">${j+1}</span><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('')}</ol>
 </section>
 <section class="section" id="details"><span class="eyebrow">LOOK A LITTLE CLOSER</span><h2>Good to know</h2>
 <div class="detail-grid">${t.details.map(d=>`<div class="detail"><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div>`).join('')}</div></section>
 <section class="section panel checklist" id="checklist"><span class="eyebrow">PLANNING YOUR PROJECT</span><h2>Questions for your electrician</h2>
 ${t.questions.map(q=>`<label class="check"><input type="checkbox"><span>${esc(q)}</span></label>`).join('')}
 <button class="button small secondary" data-command="print">Print this lesson</button></section>
 <section class="section panel" id="lesson-quiz"><span class="eyebrow">QUICK CHECK</span><h2>${esc(t.quiz.q)}</h2>${quizMarkup(t)}</section>
 ${warning()}
 <div class="lesson-end"><button class="button primary" data-command="complete">${completed.has(t.id)?'✓ Lesson completed':'Mark lesson as completed'}</button></div>
 <nav class="pager" aria-label="Previous and next lessons">
 ${prev?`<a href="#/lesson/${prev.id}"><small>Previous lesson</small>${esc(prev.short)}</a>`:'<span></span>'}
 ${next?`<a href="#/lesson/${next.id}"><small>Next lesson</small>${esc(next.short)} →</a>`:`<a href="#/quiz"><small>All finished?</small>Take the full quiz →</a>`}
 </nav></article>`;
}

function quizMarkup(t){
 return `<div class="quiz-options">${t.quiz.options.map((o,i)=>`<button data-answer="${i}" data-quiz="${t.id}">${esc(o)}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite"></p>`;
}
function videos(){
 return `<div class="page-title"><span class="eyebrow">VIDEO LIBRARY</span><h1>Watch Sparky explain</h1><p>Ten short animated videos with narration and captions.</p></div>${warning()}
 <div class="video-grid">${topics.map(t=>`<a class="video-card" href="#/lesson/${t.id}" data-video="${t.id}"><div class="thumb"><img src="/videos/${t.id}.jpg" alt="" loading="lazy"><span class="play" aria-hidden="true">▶</span><span class="duration">${fmt(videoDurations[t.id])}</span></div><div><h2>${esc(t.title)}</h2><p>${esc(t.summary)}</p></div></a>`).join('')}</div>`;
}
function rules(){
 return `<div class="page-title"><span class="eyebrow">ACROSS THE UNITED KINGDOM</span><h1>Rules where you live</h1><p>BS 7671, the IET Wiring Regulations, sets the standard for electrical installations across the UK. Building control procedures differ between nations.</p></div>
 ${warning()}
 <section class="section panel"><h2>Choose a nation</h2><div class="region-tabs" role="group" aria-label="UK nation">${Object.keys(regions).map(k=>`<button data-region="${k}" aria-pressed="${k===region}">${k}</button>`).join('')}</div>
 <div id="region-content" aria-live="polite">${regionContent()}</div></section>
 <section class="section"><h2>Common documents</h2><div class="table-wrap"><table><thead><tr><th scope="col">Document</th><th scope="col">When you receive it</th></tr></thead><tbody>
 <tr><th scope="row">Electrical Installation Certificate (EIC)</th><td>For a new installation, a new circuit or a consumer unit replacement.</td></tr>
 <tr><th scope="row">Minor Electrical Installation Works Certificate</th><td>For an addition or alteration to an existing circuit that does not extend to a new circuit.</td></tr>
 <tr><th scope="row">Electrical Installation Condition Report (EICR)</th><td>After a periodic inspection of an existing installation.</td></tr>
 <tr><th scope="row">Building regulations compliance certificate</th><td>After notifiable work has been certified through the applicable building control process.</td></tr>
 </tbody></table></div></section>
 <section class="section"><h2>Further reading</h2><ul class="sources">
 <li><a href="https://electrical.theiet.org/bs-7671-18th-edition-wiring-regulations/ensure-you-are-up-to-date-with-bs-7671" target="_blank" rel="noopener noreferrer">IET: current edition of BS 7671</a></li>
 <li><a href="https://www.electricalsafetyfirst.org.uk/" target="_blank" rel="noopener noreferrer">Electrical Safety First</a></li>
 <li><a href="https://www.hse.gov.uk/electricity/" target="_blank" rel="noopener noreferrer">Health and Safety Executive: electricity</a></li>
 </ul><p class="fine">This guide provides general educational information. Regulations and standards change; your electrician should confirm the requirements that apply to your project.</p></section>`;
}
function regionContent(){
 const r=regions[region];
 return `<h3>${esc(region)}</h3><p>${esc(r.text)}</p><a class="text-link" href="${r.url}" target="_blank" rel="noopener noreferrer">${esc(r.label)} ↗</a>`;
}
function safety(){
 return `<div class="page-title safety-title"><span class="eyebrow">SAFETY FIRST</span><h1>Always use a qualified electrician</h1><p>${esc(SAFETY)}</p></div>
 <section class="section emergency"><h2>In an emergency</h2><ul>
 <li><strong>Fire, injury or electric shock:</strong> call 999. Do not touch someone who is still in contact with electricity.</li>
 <li><strong>Burning smells, smoke, sparks or scorching:</strong> keep away from the equipment. Switch off the power only if it is safe to do so, and contact a qualified electrician.</li>
 <li><strong>Power cut or damaged network equipment:</strong> call 105 in England, Scotland or Wales. In Northern Ireland, contact NIE Networks.</li>
 <li><strong>Repeated tripping:</strong> leave the affected circuit off and ask a qualified electrician to investigate.</li>
 </ul></section>
 <section class="section"><h2>Finding and checking an electrician</h2>
 <ol class="steps">
 <li><span class="step-number">1</span><div><h3>Check their registration</h3><p>Search the official register of a recognised organisation, such as NICEIC, NAPIT, ELECSA or SELECT. Confirm that the registration is current and covers your type of work.</p></div></li>
 <li><span class="step-number">2</span><div><h3>Ask for insurance and a written quote</h3><p>Check public liability insurance and agree the scope, cost, testing, certification and any building control notification before work starts.</p></div></li>
 <li><span class="step-number">3</span><div><h3>Keep your certificates</h3><p>Collect the electrical certificate and any building regulations documents when the work is finished.</p></div></li>
 </ol>
 <div class="link-grid">
 <a class="button secondary" href="https://www.niceic.com/" target="_blank" rel="noopener noreferrer">NICEIC ↗</a>
 <a class="button secondary" href="https://www.napit.org.uk/" target="_blank" rel="noopener noreferrer">NAPIT ↗</a>
 <a class="button secondary" href="https://www.elecsa.co.uk/" target="_blank" rel="noopener noreferrer">ELECSA ↗</a>
 <a class="button secondary" href="https://www.select.org.uk/" target="_blank" rel="noopener noreferrer">SELECT ↗</a>
 </div></section>
 <section class="section panel"><h2>Why switching something off is not enough</h2><p>A wall switch or the consumer unit's main switch does not necessarily isolate every conductor. Electricians identify all sources, including solar panels and batteries, secure the isolation and prove that the conductors are dead with suitable test equipment.</p><p>Never remove covers from a consumer unit or break the seals on your meter or service cut-out.</p></section>`;
}
function quiz(){
 if(quizIndex>=topics.length){
   return `<div class="page-title"><span class="eyebrow">QUIZ COMPLETE</span><h1>You scored ${quizScore} out of ${topics.length}</h1><p>${quizScore>=8?'Excellent work! You have a strong understanding of household electrical systems.':'Thanks for taking the quiz. You can revisit any lesson and try again.'}</p></div>
   ${botSays('Whatever your score, always use a qualified electrician for work on your home.')}
   <div class="actions"><button class="button primary" data-command="restart-quiz">Try again</button><a class="button secondary" href="#/">Back to lessons</a></div>`;
 }
 const t=topics[quizIndex];
 return `<div class="page-title"><span class="eyebrow">TEST YOUR KNOWLEDGE</span><h1>Sparky's electrical quiz</h1><p>Question ${quizIndex+1} of ${topics.length} · ${esc(t.short)}</p></div>
 <div class="quiz-progress"><span style="width:${quizIndex/topics.length*100}%"></span></div>
 <section class="panel section" id="full-quiz"><h2>${esc(t.quiz.q)}</h2>${quizMarkup(t)}<button class="button primary" data-command="quiz-next" hidden>${quizIndex===topics.length-1?'See my score':'Next question'} →</button></section>`;
}

function selectPart(index){
 const t=topics.find(t=>t.id===state.topic);
 if(!t||!t.parts[index])return;
 document.querySelectorAll('.diagram .part').forEach(el=>{
   const active=Number(el.dataset.part)===index;
   el.classList.toggle('selected',active);
   el.setAttribute('aria-pressed',String(active));
 });
 document.querySelectorAll('[data-select]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.select)===index)));
 document.querySelector('#part-description').innerHTML=`<span class="part-badge">${index+1}</span><div><h3>${esc(t.parts[index].name)}</h3><p>${esc(t.parts[index].text)}</p></div>`;
}

function stopMedia(){
 if('speechSynthesis' in window) window.speechSynthesis.cancel();
 document.querySelectorAll('video').forEach(v=>v.pause());
}
function render(){
 stopMedia();
 state=parse();
 const t=topics.find(t=>t.id===state.topic);
 const views={home,videos,rules,safety,quiz};
 main.innerHTML=t?lesson(t):views[state.view]();
 document.title=(t?t.title:({home:'UK Home Electrical Guide',videos:'Videos',rules:'UK rules',safety:'Safety',quiz:'Quiz'}[state.view]))+' | Bright Home';
 document.querySelectorAll('[data-nav]').forEach(a=>{
   if(a.dataset.nav===state.view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
 });
 if(t){
   document.querySelectorAll('.diagram .part').forEach(el=>{
     const j=Number(el.dataset.part);
     el.setAttribute('aria-label',`${j+1}. ${t.parts[j].name}`);
   });
   selectPart(0);
   const video=main.querySelector('video');
   video.addEventListener('play',()=>{if('speechSynthesis' in window)speechSynthesis.cancel();});
   video.querySelector('source').addEventListener('error',()=>{document.querySelector('#video-error').hidden=false;});
 }
 const suggestions=t?[
   `Play the ${t.short.toLowerCase()} video`,
   'What are the rules in Wales?',
   'How do I find a qualified electrician?'
 ]:['What is the difference between an RCD and an MCB?','Show me the rewiring diagram','Are bathroom sockets allowed?'];
 document.querySelector('#suggestions').innerHTML=suggestions.map(s=>`<button type="button" data-question="${esc(s)}">${esc(s)}</button>`).join('');
}

function addMessage(text,who='bot',actions=[],urgent=false){
 const div=document.createElement('div');
 div.className=`message ${who}${urgent?' urgent':''}`;
 div.innerHTML=text.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')+
 (actions.length?`<div class="message-actions">${actions.map((a,i)=>`<button data-message-action="${i}">${esc(a.label)} →</button>`).join('')}</div>`:'');
 div.querySelectorAll('[data-message-action]').forEach(b=>b.addEventListener('click',()=>{
   const a=actions[Number(b.dataset.messageAction)];
   if(a.command)command(a.command);else go(a);
 }));
 messages.append(div);
 messages.scrollTop=messages.scrollHeight;
}
function send(text){
 text=text.trim();
 if(!text)return;
 addMessage(text,'user');
 const result=ask(text,{topic:state.topic});
 addMessage(result.text,'bot',result.actions||[],result.urgent);
 if(result.command)command(result.command);
 if(result.navigate)go(result.navigate);
}
function command(c){
 const i=topics.findIndex(t=>t.id===state.topic);
 if(c==='tour'){tour=true;go({view:'topic',topic:topics[0].id});}
 if(c==='end-tour'){tour=false;render();}
 if(c==='next'){
   if(i<topics.length-1)go({view:'topic',topic:topics[i+1].id});
   else {tour=false;go({view:'quiz'});}
 }
 if(c==='previous')go({view:'topic',topic:topics[Math.max(0,i-1)].id});
 if(c==='quiz'){quizIndex=0;quizScore=0;quizAnswered=false;go({view:'quiz'});}
 if(c==='restart-quiz'){quizIndex=0;quizScore=0;quizAnswered=false;render();window.scrollTo({top:0});}
 if(c==='quiz-next'&&quizAnswered){quizIndex++;quizAnswered=false;render();main.focus({preventScroll:true});window.scrollTo({top:0});}
 if(c==='print')window.print();
 if(c==='complete'&&i>=0){
   completed.add(topics[i].id);save();
   const b=main.querySelector('[data-command="complete"]');b.textContent='✓ Lesson completed';
 }
 if(c==='stop-reading'&&'speechSynthesis' in window)speechSynthesis.cancel();
 if(c==='read'&&i>=0){
   if(!('speechSynthesis' in window)){addMessage('Reading aloud is not supported by this browser. You can watch the captioned video instead.','bot');openAssistant();return;}
   stopMedia();
   const t=topics[i];
   const text=[SAFETY,t.title,t.intro,...t.steps.map(s=>s[0]+'. '+s[1]),...t.details.map(d=>d.title+'. '+d.text)].join(' ');
   // Queue short utterances to avoid browsers cutting off long speech.
   for(const sentence of text.match(/[^.!?]+[.!?]*/g)||[]){
     const u=new SpeechSynthesisUtterance(sentence.trim());u.lang='en-GB';speechSynthesis.speak(u);
   }
 }
}
function openAssistant(){
 assistant.classList.add('open');toggle.setAttribute('aria-expanded','true');
 document.querySelector('#chat-input').focus();
}
function closeAssistant(){
 assistant.classList.remove('open');toggle.setAttribute('aria-expanded','false');
}

document.addEventListener('click',e=>{
 const target=e.target.closest('[data-command],[data-scroll],[data-select],.diagram .part,[data-answer],[data-region],[data-question],[data-video]');
 if(!target)return;
 if(target.dataset.command){command(target.dataset.command);return;}
 if(target.dataset.scroll){focusSection({section:target.dataset.scroll});return;}
 if(target.dataset.select!==undefined){selectPart(Number(target.dataset.select));return;}
 if(target.matches('.diagram .part')){selectPart(Number(target.dataset.part));return;}
 if(target.dataset.answer!==undefined){
   const container=target.closest('section');
   if(container.dataset.answered==='true')return;
   container.dataset.answered='true';
   const t=topics.find(t=>t.id===target.dataset.quiz);
   const answer=Number(target.dataset.answer), correct=answer===t.quiz.answer;
   container.querySelectorAll('[data-answer]').forEach(b=>{
     b.disabled=true;
     if(Number(b.dataset.answer)===t.quiz.answer)b.classList.add('correct');
   });
   if(!correct)target.classList.add('incorrect');
   container.querySelector('.quiz-feedback').textContent=(correct?'Correct! ':'Not quite. ')+t.quiz.why;
   if(container.id==='full-quiz'){
     quizAnswered=true;if(correct)quizScore++;
     container.querySelector('[data-command="quiz-next"]').hidden=false;
   }
   return;
 }
 if(target.dataset.region){
   region=target.dataset.region;
   document.querySelectorAll('[data-region]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.region===region)));
   document.querySelector('#region-content').innerHTML=regionContent();return;
 }
 if(target.dataset.question){send(target.dataset.question);return;}
 if(target.dataset.video){e.preventDefault();go({view:'topic',topic:target.dataset.video,section:'video'});}
});
document.addEventListener('keydown',e=>{
 if(e.target.matches('.diagram .part')&&(e.key==='Enter'||e.key===' ')){
   e.preventDefault();selectPart(Number(e.target.dataset.part));
 }
 if(e.key==='Escape'&&assistant.classList.contains('open')){closeAssistant();toggle.focus();}
});
document.addEventListener('input',e=>{
 if(e.target.id!=='search')return;
 const q=e.target.value.toLowerCase().trim();
 let count=0;
 document.querySelectorAll('.topic-card').forEach(card=>{
   const match=!q||q.split(/\s+/).every(w=>card.dataset.search.includes(w));
   card.hidden=!match;if(match)count++;
 });
 document.querySelector('#no-results').hidden=count>0;
});
document.querySelector('#chat-form').addEventListener('submit',e=>{
 e.preventDefault();const input=document.querySelector('#chat-input');send(input.value);input.value='';
});
toggle.addEventListener('click',()=>assistant.classList.contains('open')?closeAssistant():openAssistant());
document.querySelector('#close-assistant').addEventListener('click',()=>{closeAssistant();toggle.focus();});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();});
window.addEventListener('hashchange',()=>{
 render();
 window.scrollTo({top:0,behavior:'instant'});
 main.focus({preventScroll:true});
 if(pending){const a=pending;pending=null;focusSection(a);}
 if(tour&&state.view==='topic'){
   const t=topics.find(t=>t.id===state.topic);
   addMessage(`Tour stop: ${t.title}. ${t.summary} Explore the diagram and video, then say "next" when you're ready.`);
 }
});

document.querySelector('#assistant-avatar').innerHTML=robot();
addMessage("Hello, I'm Sparky! I run this whole guide. Ask me a question, or tell me to open a diagram, play a video or start a tour.");
render();
