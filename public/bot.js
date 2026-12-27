import {topics, regions, SAFETY} from './content.js';

export const BOT_NAME = 'Sparky';

const stop = new Set('a an the is are was were be to of in on for and or do does did i me my you your can could would should please tell about what how why when where which who it this that with show explain want need have has at as from by will there some any give get know more'.split(' '));

function normalise(s){
 return s.toLowerCase().replace(/[’']/g,"'").replace(/consumer-unit/g,'consumer unit').replace(/[^a-z0-9£.\-\s]/g,' ').replace(/\s+/g,' ').trim();
}
function stem(w){
 if(w.length>4 && w.endsWith('ies')) return w.slice(0,-3)+'y';
 if(w.length>3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0,-1);
 return w;
}
function words(s){return normalise(s).split(/[\s-]+/).filter(w=>w && !stop.has(w)).map(stem);}

const safetyAction={label:'Read safety advice',view:'safety'};
const findActions=(topic)=>[
 {label:'Explore '+topic.short.toLowerCase(),view:'topic',topic:topic.id},
 {label:'Watch video',view:'topic',topic:topic.id,section:'video'}
];

function topicScore(q, topic){
 const title=new Set(words(topic.title+' '+topic.short));
 const keys=new Set(words(topic.keywords));
 let score=0;
 for(const w of new Set(words(q))){
   if(title.has(w)) score+=5;
   if(keys.has(w)) score+=4;
 }
 return score;
}

export function ask(input, context={}){
 const q=normalise(input).slice(0,500);
 if(!q) return {text:'Ask me about any part of your home\'s electrical system, or choose a topic to explore.',actions:[]};

 if(/\b(fire|flames|smoke|smoking|burning|burnt|burning smell|sparks?|sparking|electric shock|electrocut\w*|shocked|tingling|scorch\w*|emergency)\b/.test(q)){
   return {text:`If there is a fire, someone has been injured, or a person is still in contact with electricity, call 999. Do not touch a person who is in contact with an electrical source. Keep away from the affected equipment and switch off the power only if you can do so safely. For a damaged network cable or a power cut in England, Scotland or Wales, call 105; in Northern Ireland, contact NIE Networks. Leave damaged electrical equipment unused and contact a qualified electrician.`,actions:[safetyAction],urgent:true};
 }
 if(/^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(q)){
   return {text:"Hello! I'm Sparky, your guide to UK home electrics. I can explain a procedure, open a diagram, play a video or take you on a guided tour.",actions:[{label:'Start a guided tour',command:'tour'}]};
 }
 if(/\b(who are you|what are you|your name|help|what can you do)\b/.test(q) && !/\b(shower|socket|light)\b/.test(q)){
   return {text:"I'm Sparky. I run this guide using a fixed set of educational lessons. Ask me a question, say \"show me the bathroom diagram\", or say \"play the rewiring video\". I can also start a guided tour or quiz you.",actions:[{label:'Start a guided tour',command:'tour'},{label:'Quiz me',command:'quiz'}]};
 }
 if(/\b(tour|guide me|walk me through)\b/.test(q)) return {text:"Let's start a guided tour of your home's electrical system.",command:'tour',actions:[]};
 if(/^(next|next lesson|continue|go on)[.! ]*$/.test(q)) return {text:'Moving to the next lesson.',command:'next',actions:[]};
 if(/^(back|previous|previous lesson)[.! ]*$/.test(q)) return {text:'Going back to the previous lesson.',command:'previous',actions:[]};
 if(/^(home|start again|homepage)[.! ]*$/.test(q)) return {text:'Taking you back to the home page.',actions:[],navigate:{view:'home'}};
 if(/\b(quiz|test my knowledge)\b/.test(q)) return {text:"Let's check what you've learned.",command:'quiz',actions:[]};
 if(/^(thanks|thank you|cheers)\b/.test(q)) return {text:"You're welcome. Ask me whenever you'd like to explore another topic.",actions:[]};

 const ranked=topics.map(topic=>({topic,score:topicScore(q,topic)})).sort((a,b)=>b.score-a.score);
 const current=topics.find(t=>t.id===context.topic);
 let best=ranked[0].score>0?ranked[0].topic:null;

 if(/\b(cost|costs|price|prices|pricing|quote|quotes|expensive|how much|cheaper)\b/.test(q)){
   const target=best||current;
   return {text:`The cost depends on the size and condition of your home, access to the wiring, the equipment chosen and any making-good work. Ask at least two or three qualified electricians for written, itemised quotes${target?' for '+target.short.toLowerCase():''}. Check whether testing, certification, notification and redecoration are included. I don't have live local prices.`,actions:target?findActions(target):[{label:'Find a qualified electrician',view:'safety'}]};
 }

 const region=Object.keys(regions).find(k=>q.includes(k.toLowerCase()));
 if(region || /\b(part p|regulations?|rules|legal|notify|notification|notifiable|building control|building regulations|bs ?7671)\b/.test(q)){
   if(region){
     return {text:`${regions[region].text} ${SAFETY}`,actions:[{label:'Compare UK regions',view:'rules'}]};
   }
   return {text:`BS 7671 is the UK standard for electrical installations. Building control procedures differ across England, Wales, Scotland and Northern Ireland. In England, for example, new circuits and consumer unit replacements are notifiable. ${SAFETY}`,actions:[{label:'Compare UK regions',view:'rules'}]};
 }

 if(/\b(find|hire|choose|check|registered|qualified)\b/.test(q) && /\b(electrician|electricians|installer)\b/.test(q)){
   return {text:"Check an electrician directly on the register of a recognised scheme, such as NICEIC, NAPIT, ELECSA or SELECT in Scotland. Confirm that their registration covers the work you need, ask for proof of insurance, and get a written quote that includes testing and certification.",actions:[{label:'Safety and finding an electrician',view:'safety'}]};
 }

 if(/\b(video|watch|film|animation)\b/.test(q)){
   const target=best||current;
   if(target) return {text:`Here's my video about ${target.title.toLowerCase()}. Remember to use a qualified electrician for the actual work.`,navigate:{view:'topic',topic:target.id,section:'video',play:true},actions:[]};
   return {text:'I have a narrated video for every lesson. Which would you like to watch?',navigate:{view:'videos'},actions:[]};
 }
 if(/\b(diagram|picture|illustration)\b/.test(q)){
   const target=best||current||topics[0];
   return {text:`Opening the diagram for ${target.title.toLowerCase()}. Select any numbered part to learn what it does.`,navigate:{view:'topic',topic:target.id,section:'diagram'},actions:[]};
 }

 const diy=/\b(myself|diy|do it yourself|can i (install|replace|change|rewire|wire|add|fit|fix)|how (do|can|should) i (install|replace|change|rewire|wire|add|fit|fix))\b/.test(q);

 // Search individual passages for specific questions.
 const qw=[...new Set(words(q))];
 let passages=[];
 for(const topic of topics){
   const base=topicScore(q,topic);
   const items=[
     ...topic.parts.map((x,i)=>({title:x.name,text:x.text,section:'diagram',part:i})),
     ...topic.details.map(x=>({title:x.title,text:x.text,section:'details'})),
     ...topic.steps.map((x,i)=>({title:x[0],text:x[1],section:'steps',step:i}))
   ];
   for(const item of items){
     const tw=new Set(words(item.title)), bw=new Set(words(item.text));
     let s=0;
     for(const w of qw){if(tw.has(w))s+=3; if(bw.has(w))s+=1;}
     if(s>0) passages.push({topic,item,s:s+base*.35+(current?.id===topic.id?.6:0)});
   }
 }
 passages.sort((a,b)=>b.s-a.s);

 if(diy){
   const target=best||current;
   return {text:`${SAFETY} ${target?`I can explain how a professional approaches ${target.short.toLowerCase()}. ${target.intro}`:'I can explain what a professional does during each stage of the work.'}`,actions:target?findActions(target):[safetyAction]};
 }

 if(/\b(safe|safety|danger|dangerous|warning)\b/.test(q) && !best){
   return {text:`${SAFETY} Warning signs include scorch marks, burning smells, buzzing, damaged cables and breakers that repeatedly trip. Stop using affected equipment and contact a qualified electrician.`,actions:[safetyAction]};
 }

 if(best){
   const top=passages[0];
   const specific=/\b(difference|what is|what's|what does|what are|why|which|colou?rs?|mean|means)\b/.test(q);
   if(specific && top && top.s>=4){
     // Prefer a passage from the highest-ranked topic unless another is substantially better.
     const chosen=passages.find(x=>x.topic.id===best.id && x.s>=top.s-3)||top;
     return {text:`${chosen.item.title}: ${chosen.item.text}\n\n${SAFETY}`,actions:[{label:'Open '+chosen.topic.short.toLowerCase(),view:'topic',topic:chosen.topic.id,section:chosen.item.section,part:chosen.item.part},{label:'Watch video',view:'topic',topic:chosen.topic.id,section:'video'}]};
   }
   return {text:`${best.intro}\n\nThe electrician starts by ${lowerFirst(best.steps[0][0])}: ${best.steps[0][1]}\n\n${SAFETY}`,actions:findActions(best)};
 }

 if(passages.length && passages[0].s>=3){
   const {topic,item}=passages[0];
   return {text:`${item.title}: ${item.text}\n\n${SAFETY}`,actions:findActions(topic)};
 }
 if(/\b(this|that|it|more)\b/.test(q) && current){
   return {text:`${current.intro}\n\n${SAFETY}`,actions:findActions(current)};
 }
 return {text:"I can only answer questions about the UK household electrical topics in this guide. Try asking about consumer units, rewiring, lighting, sockets, earthing, bathrooms or electrical certificates.",actions:[{label:'Browse all lessons',view:'home'},safetyAction]};
}
function lowerFirst(s){return s.charAt(0).toLowerCase()+s.slice(1);}
