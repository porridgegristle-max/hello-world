const ink = '#252447';
const C = {brown:'#8b4a2b', blue:'#2878e8', green:'#3c9d4e', yellow:'#ffcf33', purple:'#8b7cf6', pink:'#f56f9f', orange:'#ff8a65', teal:'#2ec4b6'};

function t(x,y,s,size=16,fill=ink,weight=700,anchor='middle'){
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}" font-family="Inter, Arial, sans-serif">${s}</text>`;
}
function r(x,y,w,h,fill='#fff',rx=12,stroke=ink,sw=3,extra=''){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
}
function p(d,color=ink,w=5,extra=''){
 return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
}
function c(x,y,rad,fill,stroke=ink,sw=3){return `<circle cx="${x}" cy="${y}" r="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;}
function flow(d,color=C.brown,w=6){return p(d,ink,w+4)+p(d,color,w)+p(d,'#fff8d6',2,'class="flow" stroke-dasharray="3 15"');}
function g(i,body){return `<g class="part" data-part="${i}" role="button" tabindex="0">${body}</g>`;}
function box(x,y,w,h,fill,lines,size=16){
 const arr=Array.isArray(lines)?lines:[lines];
 return r(x,y,w,h,fill)+arr.map((s,i)=>t(x+w/2,y+h/2+(i-(arr.length-1)/2)*(size+4)+size*.35,s,size)).join('');
}
function bolt(x,y,s=1,fill=C.yellow){return `<path transform="translate(${x} ${y}) scale(${s})" d="M5 -30 L-18 5 H-3 L-9 30 L20 -9 H4 Z" fill="${fill}" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>`;}
function lamp(x,y,s=1,fill='#ffe066'){
 return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="34" fill="${fill}" opacity=".3"/><path d="M-13 17 C-13 5 -25 2 -25 -12 A25 25 0 1 1 25 -12 C25 2 13 5 13 17Z" fill="${fill}" stroke="${ink}" stroke-width="3"/>${r(-12,17,24,13,'#fff',3)}${p('M-6 0 L0 -10 L6 0',ink,2.5)}</g>`;
}
function socket(x,y,s=1,fill='#fff'){
 return `<g transform="translate(${x} ${y}) scale(${s})">${r(-34,-32,68,64,fill,10)}${r(-4,-21,8,15,ink,2,ink,1)}${r(-20,5,14,8,ink,2,ink,1)}${r(7,5,14,8,ink,2,ink,1)}</g>`;
}
function earth(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${p('M0 -25 V0 M-22 0 H22 M-14 9 H14 M-6 18 H6',ink,4)}</g>`;}
function earthLine(d,w=6){return p(d,ink,w+4)+p(d,C.green,w)+p(d,C.yellow,w,'stroke-dasharray="8 8" stroke-linecap="butt"');}
function sw(x,y,fill='#fff'){return r(x-23,y-30,46,60,fill,8)+r(x-9,y-17,18,34,'#e7e5f5',4,ink,2);}
function house(x,y,w,h,fill='#fff'){return `<path d="M${x} ${y+55} L${x+w/2} ${y} L${x+w} ${y+55} V${y+h} H${x}Z" fill="${fill}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>`;}

const diagrams = {
supply: () => `
 ${flow('M125 150 H245')}${flow('M365 150 H465')}${flow('M585 150 H640',C.orange)}${flow('M640 150 H640 V85 H680',C.orange)}${flow('M640 150 V225 H680',C.teal)}${flow('M680 350 H610 V270 H585',C.purple)}
 ${g(0,box(25,95,110,110,'#ffcf33',['Service','cut-out'])+bolt(80,245,.65))}
 ${g(1,r(245,85,120,130,'#bfe8ff')+r(260,105,90,43,ink,6)+t(305,133,'01245',21,'#9ff5d5')+c(305,180,19,'#fff')+p('M305 180 L315 170',ink,3)+t(305,245,'Meter'))}
 ${g(2,r(465,65,120,175,'#ffb39b')+t(525,92,'Consumer',16)+t(525,111,'unit',16)+[0,1,2,3].map(i=>r(478+i*25,130,19,65,'#fff',3,ink,2)+r(483+i*25,140,9,20,ink,2,ink,1)).join('')+t(525,222,'230 V',17))}
 ${g(3,box(680,50,100,70,'#ffe066',['Lights'])+box(680,190,100,70,'#a8eee5',['Sockets'])+box(680,315,100,70,'#d5ceff',['Shower']))}
 ${r(25,300,535,105,'#fff',16,ink,2)}
 ${t(45,326,'Modern UK conductor colours',15,ink,800,'start')}
 ${p('M48 354 H110',C.brown,9)}${t(123,359,'Line',15,ink,600,'start')}
 ${p('M220 354 H282',C.blue,9)}${t(295,359,'Neutral',15,ink,600,'start')}
 ${earthLine('M405 354 H467',9)}${t(480,359,'Earth',15,ink,600,'start')}
 ${t(45,388,'Older wiring: red = line, black = neutral',14,ink,500,'start')}
`,
'consumer-units': () => `
 ${r(40,25,720,365,'#fff',24)}
 ${r(60,45,680,325,'#e9e7f4',14,ink,2)}
 ${g(0,r(80,100,100,145,'#ff8a65')+t(130,126,'Main',17)+t(130,146,'switch',17)+r(108,163,44,60,'#fff',6)+r(116,171,28,25,ink,3))}
 ${g(1,r(195,100,90,145,'#ffcf33')+t(240,126,'SPD',18)+bolt(240,180,.9))}
 ${p('M130 270 H680',ink,12)}${p('M130 270 H680','#d99b52',6)}
 ${g(2,[0,1,2].map(i=>r(305+i*90,100,76,145,['#a8eee5','#bfe8ff','#d5ceff'][i])+t(343+i*90,126,'RCBO',15)+r(328+i*90,143,30,43,'#fff',5,ink,2)+r(335+i*90,148,16,17,ink,2)+t(343+i*90,211,['6 A','32 A','40 A'][i],16)+t(343+i*90,232,['Lights','Sockets','Shower'][i],12)).join(''))}
 ${g(3,r(580,100,140,145,'#ffd0df')+t(650,126,'MCB + RCD',17)+r(600,145,40,60,'#fff',5,ink,2)+r(660,145,40,60,'#fff',5,ink,2)+c(680,160,7,'#ffcf33',ink,2)+t(650,230,'Alternative',13))}
 ${g(4,r(100,300,270,45,'#c9efd0',8)+t(235,328,'Protective earth bar',16)+r(420,300,280,45,'#bfe8ff',8)+t(560,328,'Neutral bar',16))}
 ${t(400,76,'Simplified consumer unit',17)}
`,
rewiring: () => `
 ${house(35,20,730,385,'#fff')}
 ${p('M38 220 H762',ink,5)}${p('M400 110 V402',ink,3,'stroke-dasharray="8 8"')}
 ${g(2,`<rect x="48" y="112" width="704" height="25" fill="#fff0a8"/>`+`<rect x="285" y="112" width="28" height="285" fill="#fff0a8"/>`+`<rect x="555" y="112" width="28" height="285" fill="#fff0a8"/>`+t(680,132,'Cable zone',13))}
 ${g(1,flow('M130 340 V160 H299 V300',C.brown)+flow('M299 160 H569 V300',C.orange)+flow('M299 160 V110',C.purple,4)+t(475,150,'First-fix cables',15))}
 ${g(0,box(65,285,120,95,'#ffb39b',['New','consumer','unit'],16))}
 ${g(3,socket(299,320,.8,'#a8eee5')+socket(569,320,.8,'#a8eee5')+lamp(299,105,.55)+t(665,380,'Second-fix sockets',15))}
 ${t(190,205,'Upstairs',15,ink,600)}${t(650,250,'Downstairs',15,ink,600)}
`,
lighting: () => `
 ${r(25,20,750,375,'#fff',22)}
 ${p('M50 65 H750',ink,8)}
 ${g(0,box(50,165,125,100,'#ffcf33',['Lighting','circuit','6 A typical'],15)+flow('M175 195 H220 V110 H400 V113',C.brown))}
 ${g(3,p('M400 65 V105',ink,4)+`<path d="M345 155 Q400 80 455 155Z" fill="#ffcf33" stroke="${ink}" stroke-width="3"/>`+`<path d="M355 160 L315 230 H485 L445 160Z" fill="#fff3b0" opacity=".8"/>`+t(400,255,'Ceiling pendant',16))}
 ${g(1,flow('M175 245 H220 V325 H300',C.orange)+sw(323,325,'#ffd0df')+t(323,378,'Switch 1',15))}
 ${g(2,flow('M346 315 H535',C.purple,4)+flow('M346 337 H535',C.teal,4)+sw(558,325,'#d5ceff')+t(558,378,'Switch 2',15)+flow('M558 295 V110 H435',C.purple,4)+t(440,300,'Two-way control',15))}
 ${g(4,r(585,65,65,15,'#8b7cf6',4)+`<path d="M590 82 H645 L675 155 H560Z" fill="#fff3b0"/>`+t(650,185,'Downlight',16)+r(665,65,65,15,'#8b7cf6',4)+`<path d="M670 82 H725 L750 155 H650Z" fill="#fff3b0"/>`)}
`,
sockets: () => `
 ${r(20,20,500,375,'#fff',22)}${r(540,20,240,375,'#fff',22)}
 ${g(0,t(320,48,'Ring final circuit',17)+flow('M145 80 H455 V155 H145',C.brown)+box(40,65,105,105,'#ffcf33',['Consumer','unit'],15)+socket(245,80,.5,'#a8eee5')+socket(365,80,.5,'#a8eee5'))}
 ${g(2,flow('M455 155 H485 V205 H400',C.pink,4)+box(270,187,130,36,'#ffd0df','Fused spur',14))}
 ${g(1,t(300,253,'Radial circuit',17)+flow('M145 310 H455',C.blue)+box(40,270,105,80,'#d5ceff',['Consumer','unit'],15)+socket(245,310,.5)+socket(350,310,.5)+socket(455,310,.5))}
 ${t(300,375,'Simplified circuit layouts',14,ink,500)}
 ${g(3,socket(660,115,1.35,'#a8eee5')+t(660,185,'BS 1363 socket',17))}
 ${g(4,r(652,207,16,25,'#aaa8bb',3)+r(624,213,12,22,'#aaa8bb',3)+r(684,213,12,22,'#aaa8bb',3)+r(610,230,100,95,'#fff',20)+r(638,260,44,22,'#ffcf33',5)+t(660,276,'Fuse',13)+p('M660 325 V345',ink,8)+t(660,375,'Fused UK plug',17))}
`,
earthing: () => `
 ${r(20,20,760,375,'#fff',22)}
 ${g(0,box(315,165,170,90,'#ffcf33',['Main earthing','terminal'],17))}
 ${g(1,earthLine('M400 165 V105 H265')+box(95,55,170,75,'#ffb39b',['Consumer unit'],17)+earthLine('M400 105 H535')+box(535,55,170,75,'#bfe8ff',['Metal appliance'],17))}
 ${g(2,p('M65 210 H220', '#9ed8ff',22)+p('M65 210 H220',ink,2,'opacity=".2"')+earthLine('M315 210 H190')+r(175,192,25,36,'#65b741',4)+t(140,255,'Water pipe',16))}
 ${g(3,p('M580 210 H735','#ffcf33',22)+earthLine('M485 210 H610')+r(600,192,25,36,'#65b741',4)+t(660,255,'Gas pipe',16))}
 ${g(4,earthLine('M400 255 V320')+p('M400 315 V375',ink,9)+p('M300 340 H500', '#8b4a2b',4)+earth(400,375,.01)+t(400,310,'',12)+t(590,365,'TT earth electrode',16))}
 ${t(160,340,'TN-S and TN-C-S use',14,ink,500)}${t(160,360,'an earth from the supply',14,ink,500)}
`,
bathrooms: () => `
 ${r(20,20,760,375,'#fff',22)}
 ${g(2,r(180,75,440,285,'#fff0a8',0,'#d6b94c',2)+t(225,105,'Zone 2',16)+t(575,105,'Zone 2',16))}
 ${g(1,r(270,75,260,285,'#ccecff',0,'#3fa7f5',2)+t(400,105,'Zone 1',18))}
 ${g(0,`<path d="M275 275 H525 V310 Q525 355 480 355 H320 Q275 355 275 310Z" fill="#8b7cf6" stroke="${ink}" stroke-width="3"/>`+t(400,320,'Zone 0',18,'#fff',800))}
 ${p('M300 275 V145 Q300 125 325 125 H350',ink,7)}${p('M335 132 H370 L360 143 H343Z',ink,3)}
 ${[340,350,360].map((x,i)=>p(`M${x} 155 l${(i-1)*5} 18`,C.blue,3)).join('')}
 ${g(3,box(650,155,110,90,'#ffd0df',['Outside','the zones'],16)+t(705,275,'Shaver unit',13)+t(705,292,'restrictions',13)+t(705,309,'apply',13))}
 ${g(4,box(485-65,155,95,65,'#ffb39b',['Electric','shower'],13))}
 ${p('M40 360 H760',ink,5)}
 ${p('M145 75 V360',ink,2)}${p('M135 75 H155 M135 360 H155',ink,2)}
 ${t(90,215,'2.25 m',16)}${t(90,235,'or higher',13,ink,500)}
 ${t(400,385,'Zone 2 extends 0.6 m on each side of Zone 1',15)}
`,
kitchens: () => `
 ${r(20,20,760,375,'#fff',22)}
 ${box(40,165,105,100,'#ffcf33',['Consumer','unit'],15)}
 ${g(0,flow('M145 190 H190 V100 H285',C.brown)+r(285,45,190,145,'#ffd0df')+c(335,90,25,'#fff')+c(425,90,25,'#fff')+c(335,145,25,'#fff')+c(425,145,25,'#fff')+t(380,215,'Induction hob',16))}
 ${g(1,box(535,65,205,65,'#ffb39b',['Cooker control switch'],16)+p('M535 100 H475',ink,4,'stroke-dasharray="6 6"'))}
 ${g(2,flow('M145 220 H220 V295 H285',C.purple)+box(285,260,190,100,'#d5ceff',['Fused connection','unit','Dishwasher'],15))}
 ${g(3,flow('M145 240 H170 V375 H600 V332',C.teal,4)+socket(600,305,.85,'#a8eee5')+t(690,310,'Worktop socket',15))}
 ${g(4,flow('M95 165 V32 H505 V197 H535',C.blue,3)+box(535,155,205,85,'#bfe8ff',['Boiler or heater','Dedicated supply'],16))}
`,
outdoors: () => `
 ${r(20,20,760,375,'#e9f7ff',22)}
 ${r(20,310,760,85,'#ccebb5',0,'none',0)}
 ${house(45,100,220,220,'#fff')}
 ${g(3,`<path d="M75 145 L155 100 L235 145 L215 158 L155 124 L95 158Z" fill="#5c6bc0" stroke="${ink}" stroke-width="3"/>`+c(720,70,30,'#ffcf33')+t(155,90,'Solar panels',15))}
 ${g(4,box(85,205,140,85,'#a8eee5',['Home','battery'],16))}
 ${g(1,p('M265 285 H310 V350 H650 V285',ink,13)+p('M265 285 H310 V350 H650 V285','#ffcf33',6,'stroke-dasharray="12 5"')+t(480,382,'Buried armoured cable',15))}
 ${g(0,box(300,190,125,85,'#ffd0df',['Weatherproof','socket'],15)+p('M360 275 V350',ink,5))}
 ${g(2,r(455,145,90,150,'#8b7cf6',14)+bolt(500,195,.8)+p('M545 235 H575 Q600 235 600 270',ink,5)+t(500,265,'EV',20,'#fff',800)+t(500,130,'EV charger',16)+p('M500 295 V350',ink,5))}
 ${house(620,190,135,125,'#ffcf33')}${r(665,250,45,65,'#ff8a65',4)}${t(687,235,'Shed',14)}
`,
testing: () => `
 ${r(20,20,760,375,'#fff',22)}
 ${flow('M170 120 H300')}${flow('M470 120 H610')}${p('M750 120 H768 V250 H170 V270 M400 250 V270',ink,4)}
 ${g(0,c(110,120,65,'#ffcf33')+c(100,110,25,'#fff')+p('M119 129 L140 150',ink,9)+t(110,210,'Inspection',16))}
 ${g(1,r(300,45,170,150,'#d5ceff',18)+r(320,65,130,50,ink,8)+t(385,99,'∞ MΩ',25,'#9ff5d5')+c(385,150,27,'#fff')+p('M385 150 L400 135',ink,4)+t(385,220,'Dead tests',16))}
 ${g(2,r(610,45,140,150,'#ffb39b',18)+bolt(680,115,1.4)+t(680,220,'Live tests',16))}
 ${g(3,r(80,270,200,105,'#a8eee5')+t(180,305,'Certificate',18)+p('M110 325 H250 M110 343 H220',ink,3)+t(180,365,'EIC / MEIWC',14))}
 ${g(4,r(310,270,200,105,'#ffd0df')+t(410,305,'Condition report',17)+t(410,335,'C1 · C2 · C3 · FI',16)+t(410,360,'EICR',14))}
 ${box(550,285,200,75,'#fff0a8',['Keep documents','for future work'],16)}
`
};

export function diagram(id, interactive=true){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 415" class="diagram" ${interactive?'role="group" aria-label="Interactive diagram"':'aria-hidden="true"'}>${diagrams[id]()}</svg>`;
}
