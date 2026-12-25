const Kitchen=(()=>{
let GAMES=[],hub=()=>{};
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('sts-'+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('sts-'+k,JSON.stringify(v))}catch{}};
// ---- recipes: "=" header, ">" intro, "-" ingredient, "@" ingredient group, "*" step, "!" tip
const R=[],tick={};
for(const l of BOOK.trim().split('\n')){const t=l.slice(l[0]=='='?1:2).trim(),r=R[R.length-1];
 if(l[0]=='='){const[id,name,nat,reg,type,serves,time,active,level,src,x,art]=t.split('|');R.push({id,name,nat,reg,type,serves,time:+time,active:+active,level,src,rate:/\d/.test(x)?x:'',hot:x=='s'||x=='vs',veg:x=='v'||x=='vs'||type=='dessert',art,ing:[],steps:[]})}
 else if(l[0]=='>')r.intro=t;else if(l[0]=='-')r.ing.push({t});else if(l[0]=='@')r.ing.push({h:t});else if(l[0]=='*')r.steps.push(t);else if(l[0]=='!')r.tip=t}
const by=Object.fromEntries(R.map(r=>[r.id,r])),chap=r=>r.type=='dessert'?'D':r.reg;
const C={K:['Korea','Bubbling stews, sizzling barbecue and plenty of kimchi.','--k'],J:['Japan','Rice bowls, noodles, crisp cutlets and careful, quiet flavors.','--j'],S:['The South','Cast iron, buttermilk and Sunday dinner.','--s'],W:['Around the world','One famous dish at a time, from Naples to Bangkok.','--w'],D:['Dessert','Sweet things, from mochi to peach cobbler.','--d']};
const SRC={H:['','From your own handwritten card. The card lists ingredients and the oven temperature only, so the directions were added for this book.'],
M:['https://maangchi.com/recipes','It is on Maangchi’s all-time most popular list.'],B:['https://www.beyondkimchee.com/best-korean-recipes/','It is one of Beyond Kimchee’s most popular recipes with readers.'],
J:['https://www.justonecookbook.com/tags/most-popular/','It is a reader favorite at Just One Cookbook.'],J2:['https://www.justonecookbook.com/tags/most-popular/','Just One Cookbook names it among its reader favorites.'],
S:['https://www.aol.com/articles/50-southern-recipes-taste-came-111614952.html','It is a top-rated Southern dish on Allrecipes.'],L:['https://www.yahoo.com/lifestyle/souths-most-iconic-recipes-time-011733489.html','Southern Living counts it among the South’s most iconic recipes.'],
E:['https://www.aol.com/articles/20-classic-southern-recipes-taste-130000698.html','Serious Eats includes it in its classic Southern recipes.'],F:['https://www.aol.com/35-essential-southern-recipes-235957398.html','Buttermilk biscuits are on Food & Wine’s essential Southern list.'],
A:['https://www.yahoo.com/lifestyle/55-best-dinner-recipes-time-002433156.html','It is one of Allrecipes’ best dinners of all time.'],D:['https://www.aol.com/youll-want-30-most-saved-111500462.html','It is one of Allrecipes’ 30 most-saved desserts.'],
T:['https://tasteofhome.com/?p=1412507','It is one of Taste of Home’s most popular desserts of all time.'],P:['https://www.spatuladesserts.com/asian-desserts/','It is a pick in Spatula Desserts’ best Asian desserts.']};
const dur=m=>m<60?m+' min':m>=1440?Math.round(m/1440)+' day'+(m>=2160?'s':''):(m/60)%1?Math.floor(m/60)+' hr '+m%60+' min':m/60+' hr';
// ---- dish drawings
const hash=t=>{let s=0;for(const c of t)s=(s*31+c.charCodeAt())>>>0;return s},dish=(r,cls='')=>{let s=hash(r.id);const n=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const parts=r.art.split(';').map(p=>p.trim().split(' ')),[v,vc]=parts.shift(),P='clip'+r.id+cls;
const f=x=>x.toFixed(1),pts=(k,d,R)=>{const o=[];for(let i=0;i<k*25&&o.length<k;i++){const a=n()*6.283,q=Math.sqrt(n())*R,x=Math.cos(a)*q,y=Math.sin(a)*q;if(o.every(p=>Math.hypot(p[0]-x,p[1]-y)>d))o.push([x,y,n()*360])}return o};
const g=(p,h)=>`<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${f(p[2])})">${h}</g>`,ci=(x,y,q,c,e='')=>`<circle cx="${f(x)}" cy="${f(y)}" r="${q}" fill="${c}" ${e}/>`,rc=(x,y,w,h,q,c,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}" ${e}/>`,el=(x,y,a,b,c,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${e}/>`;
const sh='#0002',hi='#fff5',ln=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const berry=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 12C-14 2-11-9 0-8 11-9 14 2 0 12Z" fill="#dc2a35"/><path d="M-6-8L0-4 6-8 0-12Z" fill="#4c9a3f"/>${ci(-3,-1,1,'#ffd9a0')+ci(3,1,1,'#ffd9a0')+ci(0,5,1,'#ffd9a0')}</g>`;
let he=0;const L={
base:c=>ci(0,0,68,c)+ln('M-46-24A54 54 0 0 1-14-50',hi,5),base2:c=>`<path d="M-6-70C18-40-14-10 8 14 20 34 4 54 6 72L74 72 74-72Z" fill="${c}"/>`,base3:c=>rc(-66,-50,132,100,8,c),
rice:()=>ci(-6,0,60,'#fffdf6')+pts(34,8,56).map(p=>g(p,el(0,0,4,1.7,'#e9e0cc'))).join(''),
noodle:c=>{let o=ci(0,0,58,c)+ci(0,0,58,sh);for(let i=0;i<17;i++){const y=-52+i*6.4,w=Math.sqrt(58*58-y*y),b=10*(n()-.5)+8;o+=ln(`M${f(-w)} ${f(y)}C${f(-w/2)} ${f(y-b)} ${f(-w/5)} ${f(y+b)} 0 ${f(y)}S${f(w/2)} ${f(y+b)} ${f(w)} ${f(y)}`,c,4.4)}return o},
slice:c=>pts(11,17,46).map(p=>g(p,rc(-13,-4,26,10,4,sh)+rc(-13,-6,26,10,4,c)+rc(-9,-4,12,2,1,hi))).join(''),
chunk:c=>pts(10,21,46).map(p=>g(p,rc(-10,-7,22,19,8,sh)+rc(-11,-10,22,19,8,c)+rc(-7,-7,9,3.5,2,hi))).join(''),
ball:c=>pts(9,19,48).map(p=>ci(p[0]+1,p[1]+2,8.5,sh)+ci(p[0],p[1],8.5,c)+ci(p[0]-3,p[1]-3,2,hi)).join(''),
disc:c=>pts(11,21,48).map(p=>ci(p[0]+1,p[1]+2,11,sh)+ci(p[0],p[1],11,c)+ci(p[0],p[1],8,hi)).join(''),
coin:c=>[[-32,-20],[4,-36],[36,-10],[-22,22],[14,8],[22,38]].map(p=>ci(p[0]+2,p[1]+4,21,sh)+ci(p[0],p[1],21,c)+ci(p[0],p[1],15,hi,'opacity=".5"')).join(''),
ring:()=>pts(9,16,46).map(p=>ci(p[0],p[1],4,'none','stroke="#5fae3f" stroke-width="2.6"')).join(''),
seed:c=>pts(26,7,50).map(p=>g(p,el(0,0,2.6,1.6,c))).join(''),
leaf:c=>pts(7,24,46).map(p=>g(p,`<path d="M-13 0C-6-11 7-10 14 0 7 10-6 11-13 0Z" fill="${c}"/>`+ln('M-11 0L11 0',hi,1.4))).join(''),
egg:()=>`<path d="M-26-8C-22-30 10-34 22-20 36-8 28 12 14 22-4 32-34 18-26-8Z" fill="#fff"/>`+ci(0,-3,12,'#ffb61f')+ci(-4,-7,3,'#fff9'),
halfegg:()=>{const q=[[-24,-20],[26,-14],[2,28]][he++%3];return g([...q,30*he],el(1,3,20,15,sh)+el(0,0,20,15,'#fff')+ci(2,0,9,'#f79a1b'))},
stick:c=>pts(9,22,44).map(p=>g(p,ln('M-12 2L12 2',sh,11)+ln('M-12 0L12 0',c,10)+ln('M-9-3L4-3',hi,2))).join(''),
sq2:c=>pts(9,25,48).map(p=>g([p[0],p[1],p[2]/9],rc(-10,-8,22,21,3,sh)+rc(-11,-11,22,21,3,c)+rc(-8,-8,16,3,1,hi))).join(''),
shrimp:()=>pts(5,34,40).map(p=>g(p,ln('M-12 8A14 14 0 1 1 11 9','#e8673c',9)+ln('M-12 8A14 14 0 1 1 11 9','#ffa47a',4.5)+ln('M11 9L17 15','#d8391f',5))).join(''),
drizzle:c=>ln('M-42-22L-22 22-6-26 12 26 26-24 42 18',c,6),
cutlet:c=>[-36,-18,0,18,36].map((x,i)=>rc(x-7,-36+Math.abs(i-2)*6,16,76-Math.abs(i-2)*12,6,sh)+rc(x-8,-40+Math.abs(i-2)*6,16,76-Math.abs(i-2)*12,6,c)+rc(x-8,-40+Math.abs(i-2)*6,3,76-Math.abs(i-2)*12,1,'#ffeccb')).join(''),
cutlet2:c=>g([-16,-14,-25],el(2,4,36,21,sh)+el(0,0,36,21,c)+el(-8,-6,14,5,hi))+g([16,20,-15],el(2,4,36,21,sh)+el(0,0,36,21,c)+el(-8,-6,14,5,hi)),
fillet:c=>g([0,0,-18],`<path d="M-48 6C-42-26 20-30 50-6 46 22-20 34-48 6Z" fill="${sh}" transform="translate(2 5)"/><path d="M-48 6C-42-26 20-30 50-6 46 22-20 34-48 6Z" fill="${c}"/>`+[-24,-6,12,30].map(x=>ln(`M${x}-14Q${x+9} 2 ${x} 17`,hi,2.6)).join('')),
omelet:c=>g([0,0,-15],el(2,5,50,30,sh)+el(0,0,50,30,c)+el(-10,-14,24,6,hi)),
roll:c=>[-36,0,36].flatMap(x=>[-24,18].map(y=>ci(x+2,y+4,19,sh)+ci(x,y,19,'#17261c')+ci(x,y,16,'#fffdf6')+rc(x-7,y-7,7,7,2,c)+rc(x,y-7,7,7,2,'#f5c93a')+rc(x-7,y,7,7,2,'#3f8a3f')+rc(x,y,7,7,2,'#7a4327'))).join(''),
dump:c=>[...Array(8)].map((_,i)=>{const a=i*45;return `<g transform="rotate(${a}) translate(0 -36)"><path d="M-17 10A17 17 0 0 1 17 10Q0 16-17 10Z" fill="${sh}" transform="translate(1 4)"/><path d="M-17 10A17 17 0 0 1 17 10Q0 16-17 10Z" fill="${c}"/><path d="M-13 1L-10 6M-6-5L-4 1M4-5L3 1M12 1L9 6" stroke="#8a5a2a88" stroke-width="2"/></g>`}).join(''),
rib:c=>[-28,0,28].map(y=>rc(-50,y-7,100,24,9,sh)+rc(-50,y-12,100,24,9,c)+[-30,0,30].map(x=>el(x,y,8,5,'#f3e2c8')).join('')+rc(-42,y-9,40,3,1,hi)).join(''),
skewer:c=>[-28,0,28].map(y=>ln(`M-62 ${y}L62 ${y}`,'#e3bd80',3)+[-34,-12,10,32].map((x,i)=>i==1&&c=='#a65a28'?rc(x-5,y-9,10,19,3,'#dfe8b4'):rc(x-10,y-9,21,21,6,sh)+rc(x-11,y-11,21,21,6,c)+rc(x-7,y-8,8,3,1,hi)).join('')).join(''),
dango:()=>[-28,0,28].map(y=>ln(`M-62 ${y}L58 ${y}`,'#e3bd80',3)+[-30,-8,14,36].map(x=>ci(x,y,11.5,'#fff3dc')+`<path d="M${x-10} ${y-4}Q${x} ${y-14} ${x+10} ${y-4}Q${x+5} ${y+5} ${x} ${y+1}T${x-10} ${y-4}" fill="#a85a1a"/>`).join('')).join(''),
lemon:(c='#ffd93b')=>g([36,34,-35],`<path d="M-17 0A17 17 0 0 1 17 0Z" fill="${c}"/><path d="M-13-1.500A13 13 0 0 1 13-1.500Z" fill="#fff6c0"/>`+ln('M0-2L0-12M-1-2L-8-9M1-2L8-9',c,2)),
fan:c=>[58,44,30,16].map((q,i)=>ci(0,0,q,'none',`stroke="${i%2?'#e79a94':c}" stroke-width="13" stroke-dasharray="${8+i*2} 2"`)).join('')+[51,37,23].map(q=>ci(0,0,q,'none','stroke="#e58a86" stroke-width="3"')).join(''),
drum:c=>[[-24,-16,20],[24,-20,150],[0,26,-15]].map(p=>g(p,rc(18,-4,26,8,4,'#fff3de')+ci(44,-4,5,'#fff3de')+ci(44,4,5,'#fff3de')+el(1,4,26,18,sh)+el(0,0,26,18,c)+el(-8,-7,9,4,hi)+ci(8,5,2,sh)+ci(-6,6,2.500,sh))).join(''),
corn:()=>[[-30,-26,-20],[34,4,60],[-14,32,10]].map(p=>g(p,rc(-19,-9,38,20,9,'#e09a16')+[-12,-4,4,12].map(x=>[-5,1,7].map(y=>ci(x,y,3.700,'#ffd548')).join('')).join(''))).join(''),
mussel:()=>[[-32,-28,30],[34,-20,110],[-26,32,-40]].map(p=>g(p,`<path d="M-18 0C-10-15 10-14 18 0 8 12-10 12-18 0Z" fill="#232a44"/>`+el(0,0,11,6,'#f59a3e'))).join(''),
taco:c=>[[-34,-18],[34,-18],[0,30]].map(p=>ci(p[0]+2,p[1]+4,30,sh)+ci(p[0],p[1],30,c)+ci(p[0]-10,p[1]-12,3,'#c98a3a')).join(''),
shred:c=>pts(40,6,42).map(p=>g(p,ln('M-10 0Q0-5 10 1',n()>.4?c:'#c98052',4.500))).join(''),
mac:c=>pts(34,13,72).filter(p=>Math.abs(p[1])<40&&Math.abs(p[0])<56).map(p=>g(p,ln('M-7 4A8 8 0 0 1 7 4','#c9761f',7)+ln('M-7 4A8 8 0 0 1 7 4',c,5))).join(''),
bisc:c=>[[-24,-20],[26,-18],[0,24]].map(p=>ci(p[0]+2,p[1]+5,25,sh)+ci(p[0],p[1],25,c)+ci(p[0]-4,p[1]-4,18,hi,'opacity=".5"')).join(''),
loaf:c=>rc(-58,-24,116,60,24,sh)+rc(-58,-30,116,60,24,c)+[28,42].map(x=>ln(`M${x}-26L${x} 26`,'#0004',2.500)).join('')+rc(-46,-24,60,6,3,hi),
loaf2:c=>rc(-58,-26,116,62,6,sh)+rc(-58,-32,116,62,6,'#9a5224')+rc(-58,-20,116,50,4,c)+[-20,18].map(x=>ln(`M${x}-32L${x} 30`,'#7a3d1466',2.500)).join(''),
swirl:c=>[...Array(5)].map((_,i)=>ln(`M-58 ${-38+i*19}q14.500-12 29 0t29 0t29 0t29 0`,c,5)).join(''),
wedge:c=>ln('M0-66L0 66M-57-33L57 33M-57 33L57-33',c,3),
cookie:c=>[[-32,-26],[6,-38],[38,-8],[-34,16],[2,4],[22,36],[-12,44]].map(p=>ci(p[0]+2,p[1]+4,19,sh)+ci(p[0],p[1],19,c)+ci(p[0]-2,p[1]-3,14,hi,'opacity=".45"')+[[-7,-5],[6,-8],[1,3],[9,6],[-8,8]].map(q=>rc(f(p[0]+q[0]-2.500),f(p[1]+q[1]-2.500),5.500,5.500,1.500,'#40211a')).join('')).join(''),
cookie2:c=>[[-32,-26],[6,-38],[38,-8],[-34,16],[2,4],[22,36],[-12,44]].map(p=>ci(p[0]+2,p[1]+4,19,sh)+ci(p[0],p[1],19,'#c9b04a')+ci(p[0],p[1],17,c)+[[-6,-4],[6,-5],[1,7]].map(q=>ci(p[0]+q[0],p[1]+q[1],2.600,'#fffbe8')).join('')).join(''),
cake:c=>ci(3,6,54,sh)+ci(0,0,54,'#fbe3a4')+ci(0,0,52,c)+ln('M-34-24A42 42 0 0 1-8-41',hi,5)+`<path d="M0 0L58-14 48 34Z" fill="#fff"/><path d="M12 6L64-4 56 38Z" fill="${c}"/><path d="M12 6L56 38 55 44 12 12Z" fill="#fbe3a4"/>`,
cream:()=>ci(3,6,54,sh)+ci(0,0,54,'#fffaf3')+[...Array(12)].map((_,i)=>ci(44*Math.cos(i*.5236),44*Math.sin(i*.5236),9,'#fff','stroke="#ecdcd0" stroke-width="1.500"')).join(''),
berry:()=>berry(0,0,1.3)+[0,60,120,180,240,300].map(a=>berry(f(24*Math.cos(a/57.3)),f(24*Math.sin(a/57.3)),1)).join(''),
berry2:()=>berry(-20,6,1.200)+berry(12,-14,1.300)+berry(20,20,1.100),
mochi:c=>[[-28,-24],[26,-26],[-32,22]].map(p=>ci(p[0]+2,p[1]+4,23,sh)+ci(p[0],p[1],23,c)+el(p[0]-7,p[1]-9,8,4,'#fff')).join('')+ci(18,28,27,sh)+ci(16,24,27,c)+ci(16,24,20,'#7a2a30')+`<path d="M16 40C2 30 4 12 16 12 28 12 30 30 16 40Z" fill="#e8303c"/><path d="M16 34C10 28 11 19 16 18 21 19 22 28 16 34Z" fill="#ffd7d4"/>`,
flan:c=>ci(0,3,48,'#8a4214')+ci(0,0,38,c)+ci(0,0,29,'#7a3510')+ln('M-20-12A24 24 0 0 1-4-23',hi,4),
flan2:c=>ci(0,3,58,'#a8561a')+ci(0,0,48,c)+ci(0,0,44,'#b8641c')+ln('M-32-16A36 36 0 0 1-8-35',hi,5)+`<path d="M0 0L46 10 34 34Z" fill="#fff"/><path d="M0 0L46 10 34 34Z" fill="${c}" transform="translate(10 6)"/>`,
stack:c=>[[-26,-18],[26,-14],[-2,26]].map(p=>ci(p[0]+3,p[1]+7,27,'#5a2320')+ci(p[0]+1,p[1]+4,27,'#e9b56a')+ci(p[0],p[1],27,'#e9b56a')+ci(p[0],p[1],23,c)+el(p[0]-7,p[1]-11,9,4,hi)).join(''),
stack2:c=>[[-22,-18],[24,-14],[0,22]].map(p=>ci(p[0]+2,p[1]+8,29,'#c98f3c')+ci(p[0],p[1]+3,29,'#ffe9b0')+ci(p[0],p[1],27,c)+el(p[0]-7,p[1]-12,10,4,hi)).join('')+rc(-9,-14,16,14,3,'#fff0a0'),
pie:c=>ci(3,5,60,sh)+ci(0,0,52,'none','stroke="#c98338" stroke-width="16" stroke-dasharray="9 2"')+ci(0,0,48,c)+ci(0,0,15,'#fffaf0')+[0,72,144,216,288].map(a=>ci(12*Math.cos(a/57.3),12*Math.sin(a/57.3),7,'#fffaf0','stroke="#ecdcc0"')).join(''),
layer:c=>ci(3,6,54,sh)+ci(0,0,54,'#fff6e2')+pts(16,8,40).map(p=>ci(p[0],p[1],2.600,'#9a5a2a')).join('')+`<path d="M4 4L62-8 52 38Z" fill="#fff"/><path d="M14 10L66 0 58 42Z" fill="#fff6e2"/><path d="M14 10L58 42 57 54 14 20Z" fill="${c}"/><path d="M14 14L58 47" stroke="#fff6e2" stroke-width="2.500"/>`,
cakesq:()=>rc(-36,-28,76,72,6,sh)+rc(-38,-34,76,72,6,'#f3d490')+rc(-38,-34,76,58,6,'#fffaf0')+pts(18,7,30).map(p=>ci(p[0],p[1]-6,1.500,'#a8602c')).join(''),
diamond:c=>[[-30,-22],[0,-22],[30,-22],[-15,4],[15,4],[-30,30],[0,30],[30,30]].map(p=>`<g transform="translate(${p[0]} ${p[1]})"><path d="M0-15L18 2 0 19-18 2Z" fill="${sh}"/><path d="M0-17L18 0 0 17-18 0Z" fill="${c}"/><path d="M0-12L12 0 0 12-12 0Z" fill="#e8b45c"/>${el(0,0,5,3,'#6d9a3a')}</g>`).join(''),
mango:()=>g([20,6,20],[-24,-12,0,12,24].map(x=>rc(x-6,-28,13,58,6,'#e8921a')+rc(x-7,-30,12,58,6,'#ffb92e')).join('')),
scoop:c=>[[-20,-8],[22,-12],[2,24]].map(p=>ci(p[0]+2,p[1]+4,26,sh)+ci(p[0],p[1],26,c)+el(p[0]-8,p[1]-9,9,5,hi)).join(''),
ice:()=>ci(0,0,58,'#f4f8fb')+pts(26,12,52).map(p=>ci(p[0],p[1],7,'#fff','stroke="#d5e2ea"')).join('')};
const V={b:()=>ci(0,0,82,vc||'#fff')+ci(0,0,82,'none','stroke="#0001" stroke-width="3"')+ci(0,0,70,'#0002'),p:()=>ci(0,0,86,vc||'#fff')+ci(0,0,66,'none',`stroke="${vc?'#fff3':'#0001'}" stroke-width="3"`),k:()=>rc(-12,60,24,60,10,'#1c1a1b','transform="rotate(-45)"')+ci(0,0,82,'#1c1a1b')+ci(0,0,72,'#383335'),o:()=>rc(-98,-16,196,32,14,vc)+ci(0,0,84,vc)+ci(0,0,84,'none','stroke="#fff3" stroke-width="3"')+ci(0,0,71,'#0004'),w:()=>rc(-84,-66,168,136,18,'#c98f50')+rc(-84,-70,168,134,18,'#e2b073')+[-40,-6,30].map(y=>ln(`M-74 ${y}Q0 ${y+8} 74 ${y-3}`,'#c98f5088',2)).join(''),s:()=>rc(-94,-14,188,28,10,vc)+rc(-82,-66,164,132,16,vc)+rc(-70,-54,140,108,10,'#0004')};
const cl=v=='s'?rc(-68,-52,136,104,8,'#000'):v=='w'?rc(-84,-70,168,134,18,'#000'):ci(0,0,v=='p'?84:69,'#000');
return `<svg class="art" viewBox="-110 -110 220 220" aria-hidden="true"><defs><clipPath id="${P}">${cl}</clipPath></defs><g transform="translate(5 9)" fill="#0003">${v=='w'?rc(-84,-66,168,136,18,'#0003'):v=='s'?rc(-82,-64,164,132,16,'#0003'):ci(0,0,85,'#0003')}</g>${V[v]()}<g clip-path="url(#${P})"><g transform="scale(${v=='p'?1.18:v=='w'?1.12:1})">${parts.map(([t,c])=>{if(r.game)s=hash(t+c+'game');return L[t](c)}).join('')}</g></g></svg>`};
// ---- pictures: her own photo, then a generated picture, then the drawing
const IMG=new Set(PICS.split(' '));
const pic=(r,cls)=>r.photo?`<img class="${cls?'art':''}" src="${esc(r.photo)}" alt="">`:IMG.has(r.id)?`<img class="${cls?'art':''}" src="${window.PD?.[r.id]||`img/${r.id}.jpg`}" alt="" ${cls?'':'loading="lazy" decoding="async"'}>`:dish(r,cls);
// ---- her own recipes
const A0={K:'b;base #c23a1e;chunk #fff6e6;ring',J:'b;rice;slice #8a4a1f;ring',S:'k;base #c9662f;chunk #f0d59a;leaf #4c8a3a',W:'p;noodle #f0d59a;chunk #c5341e;leaf #3e7d3a',D:'p;cookie #c98d4e'};
const own=o=>({nat:'',tip:'',src:'O',rate:'',...o,own:1,hot:!!o.hot,veg:!!o.veg||o.type=='dessert',art:A0[o.type=='dessert'?'D':o.reg]});
let mine=load('mine',[]);const addOwn=o=>{const r=own(o),i=R.findIndex(x=>x.id==o.id);i<0?R.push(r):R[i]=r;by[o.id]=r;tick[o.id]={}};
// ---- amounts
const num=s=>s.split(' ').reduce((a,p)=>a+(p.includes('/')?p.split('/')[0]/p.split('/')[1]:+p),0),FR=[[0,''],[.125,'1/8'],[.25,'1/4'],[.333,'1/3'],[.375,'3/8'],[.5,'1/2'],[.625,'5/8'],[.667,'2/3'],[.75,'3/4'],[.875,'7/8'],[1,'']];
const nice=x=>{if(x<.09)return'a pinch of';let w=Math.floor(x+1e-6),r=x-w,b=FR.reduce((a,q)=>Math.abs(q[0]-r)<Math.abs(a[0]-r)?q:a);if(b[0]==1){w++;b=FR[0]}if(!w&&!b[1])b=FR[1];return[w||'',b[1]].filter(String).join(' ')};
const UN='cup|can|box|sheet|slice|strip|clove|head|tube|bunch|pack|serving|bowl|scoop|rack|fillet|quart|ear|onion|carrot|potato|lemon|egg|lime|orange|shallot|scallion|pepper|stalk|chile|mushroom|mango|tomato|cucumber|skewer|wrapper|wafer|tortilla|bun|steak|breast|thigh|yolk|sprig|dumpling|tortilla|banana|pear|strawberry';
const amt=(t,m)=>{if(m==1)return t;const q=t.match(/^(\d+ \d\/\d|\d+\/\d|\d+)(?= )/);if(!q)return t;let x=num(q[0])*m,rest=t.slice(q[0].length);if(x<.24&&/^ cups? /.test(rest)){x*=16;rest=rest.replace(/^ cups?/,' tbsp')}
 rest=rest.replace(new RegExp('^((?: \\([^)]*\\))?(?: (?:small|large|medium|garlic|celery|green|red|yellow|bell|hard-boiled|firm|ripe|boneless|chicken|cube|corn|shiitake|dried|soft|thyme|Thai|egg|English|Asian|bamboo|gyoza|round|dumpling|lasagna))* )('+UN+')(?:e?s)?(?= |,|$)'),(a,p,u)=>p+u+(x>1.01?(u=='box'||u=='bunch'||u=='potato'||u=='mango'||u=='tomato'?'es':'s'):''));rest=rest.replace(/^ bay lea(f|ves)/,x>1.01?' bay leaves':' bay leaf');return nice(x)+rest};
const TM=/(\d+(?: \d\/\d)?)(?: to (\d+(?: \d\/\d)?))? (second|minute|hour)s?/g;
const tms=s=>[...s.matchAll(TM)].map(m=>[num(m[1])*{second:1,minute:60,hour:3600}[m[3]],m[1]+{second:' sec',minute:' min',hour:' hr'}[m[3]]]).filter((t,i,a)=>t[0]>=30&&t[0]<=14400&&a.findIndex(b=>b[0]==t[0])==i).map(t=>`<button class="tm" data-sec="${t[0]}">Start ${t[1]} timer</button>`).join('');
// ---- state
let fav=load('fav',[]),shop=load('shop',[]),notes=load('notes',{}),scale=1,filt='all',query='',cur=null,step=0,showIng=false,back=null,from='';
mine.forEach(addOwn);
// ---- Albany: one cut-out picture per outfit
const FIT={chef:['Home chef','#f2a3b8','Hungry? Me too. Pick a dish and I’ll grab the pans.',1],korea:['Hanbok','#1f786c','Extra kimchi. Always extra kimchi.'],japan:['Ramen shop','#cf2030','Slurping is a compliment to the cook.'],south:['Sunday dinner','#1f4582','Bless this skillet and everyone near it.'],baker:['Baker','#eeb244','Dessert first. Nobody can stop us.',1],world:['Market day','#ba242e','Passport optional, appetite required.'],cozy:['Cozy night','#2b0f1e','Soup, socks, and one more chapter.'],champ:['Champion','#eeb244','Three games. One golden whisk. Go!',1]},
 OUT={K:'korea',J:'japan',S:'south',W:'world',D:'baker'},ALBS=Object.keys(FIT).filter(k=>ALBANY.split(' ').includes(k));
const alb=(k,c='')=>ALBS.length?`<img class="al ${c}" src="al/${ALBS.includes(k)?k:ALBS[0]}.webp" alt="">`:'';
let fit=load('fit','chef');if(!ALBS.includes(fit))fit=ALBS[0];
const wear=k=>{fit=k;save('fit',k);const s=$('stage');if(s){const h=s.closest('.hero');h.style.setProperty('--h',FIT[k][1]);h.classList.toggle('lt',!!FIT[k][3]);s.innerHTML=stageHTML('pop');document.querySelectorAll('.fits button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fit==k))}};
const stageHTML=c=>fit?`<button id="swapfit" aria-label="Albany in her ${FIT[fit][0]} outfit. Tap to change.">${alb(fit,c)}</button><p class="bubble">${FIT[fit][2]}</p>`:'';
const lt=c=>c=='S'||c=='D'?' lt':'',col=c=>`--c:var(${C[c][2]})`;
const heart=r=>`<button class="heart" data-fav="${r.id}" aria-pressed="${fav.includes(r.id)}" aria-label="Save ${esc(r.name)}"><svg viewBox="0 0 24 24"><path d="M12 20C2 13 3 5 8 5q3 0 4 3 1-3 4-3c5 0 6 8-4 15Z"/></svg></button>`;
const card=r=>`<article class="card"><a href="#${r.id}"><div class="pic" style="background:var(${C[chap(r)][2]})">${pic(r)}</div><h3>${esc(r.name)}</h3><small>${dur(r.time)}, ${r.level.toLowerCase()}${r.hot?', spicy':''}${r.own?', added by me':''}</small></a>${heart(r)}</article>`;
// ---- home
const day=new Date(),dn=day.getFullYear()*400+day.getMonth()*31+day.getDate();let tonight=R[(dn*37)%101];
const tonHTML=()=>`<a class="ph" href="#${tonight.id}" style="background:var(${C[chap(tonight)][2]})">${pic(tonight)}</a><div class="lb"><span>Cook this tonight</span><h2><a href="#${tonight.id}">${esc(tonight.name)}</a></h2><p>${esc(tonight.intro)}</p><div class="row"><a class="btn" href="#${tonight.id}">See the recipe</a><button class="btn alt" id="lucky">Pick another</button></div></div>`;
const FACE={K:'bibimbap',J:'miso-ramen',S:'shrimp-and-grits',W:'paella',D:'strawberry-shortcake'},hasPic=id=>IMG.has(id),face=c=>hasPic(FACE[c])?by[FACE[c]]:R.find(r=>chap(r)==c&&hasPic(r.id))||by[FACE[c]];
const home=()=>{const n=c=>R.filter(r=>c=='D'?r.type=='dessert':r.reg==c).length,q=R.filter(r=>r.time<=30&&!r.own),o=dn%q.length;
 $('v-home').innerHTML=`<div class="bento"><section class="hero${fit&&FIT[fit][3]?' lt':''}" style="--h:${fit?FIT[fit][1]:'#cf2030'}"><div class="say"><h1>What are we cooking, Albany?</h1><p>${R.length} recipes from Seoul to Savannah, three kitchen games, and room for your own.</p><div class="row"><a class="btn" href="#recipes">Browse recipes</a><a class="btn alt" href="#games">Play a game</a></div></div><div class="stage" id="stage">${stageHTML('')}</div>
 ${ALBS.length>1?`<div class="fits"><b>Outfits</b>${ALBS.map(k=>`<button data-fit="${k}" style="--c:${FIT[k][1]}" aria-pressed="${k==fit}" aria-label="${FIT[k][0]}" title="${FIT[k][0]}">${alb(k)}</button>`).join('')}</div>`:''}</section>
 <section class="tonight" id="ton">${tonHTML()}</section>
 ${Object.keys(C).map(c=>`<a class="tile${lt(c)}" style="${col(c)}" href="#recipes" data-go="${c}"><div class="ph">${pic(face(c))}</div><div class="lb"><span class="disp">${C[c][0]}</span><small>${n(c)} recipes</small></div></a>`).join('')}
 <section class="play"><h2>Kitchen arcade</h2><p>Fill orders, stack cakes, swap sweets.</p><div class="g3">${GAMES.map(g=>`<a href="#${g.id}">${g.art()}${g.name}</a>`).join('')}</div></section>
 <section class="hers"><img src="card.jpg" alt="Handwritten card: Ultimate choc chip cookie"><div><h2>Recipe one is yours</h2><p>Your chocolate chip cookie card, stains and all, with full directions.</p><a class="btn dark" href="#ultimate-choc-chip">Bake the cookies</a></div></section>
 <section class="fast"><h2>On the table in 30 minutes</h2><div class="rail">${[...q.slice(o),...q.slice(0,o)].slice(0,12).map(card).join('')}</div></section></div>`};
// ---- recipe list
const F=[['all','All'],['K','Korean'],['J','Japanese'],['S','Southern'],['W','World'],['D','Desserts'],['quick','30 min or less'],['easy','Easy'],['hot','Spicy'],['veg','Meatless'],['own','Added by me']];
const hay=r=>r.hay??=[r.name,r.nat,r.intro,C[r.reg][0],{K:'korean',J:'japanese',S:'southern',W:'international'}[r.reg],r.type,...r.ing.map(i=>i.t||'')].join(' ').toLowerCase();
const list=()=>{const ws=query.toLowerCase().split(/\s+/).filter(Boolean),sv=location.hash=='#saved';
 const rs=R.filter(r=>(!sv||fav.includes(r.id))&&(filt=='all'||(filt=='quick'?r.time<=30:filt=='easy'?r.level=='Easy':filt=='hot'?r.hot:filt=='veg'?r.veg:filt=='own'?r.own:filt=='D'?r.type=='dessert':r.reg==filt))&&ws.every(w=>hay(r).includes(w)));
 $('chips').innerHTML=F.map(f=>`<button data-f="${f[0]}" aria-pressed="${f[0]==filt}">${f[1]}</button>`).join('');
 $('list').innerHTML=rs.length?Object.keys(C).map(k=>{const x=rs.filter(r=>chap(r)==k);return x.length?`<section class="chap"><div class="chead${lt(k)}" style="${col(k)}"><h2>${C[k][0]}</h2><p>${C[k][1]}</p>${alb(OUT[k])}</div><div class="grid">${x.map(card).join('')}</div></section>`:''}).join(''):`<div class="none">${alb('cozy')}<p>${filt=='own'&&!mine.length?'No recipes of your own yet. Tap “+ Add recipe” to write your first one.':sv&&!fav.length?'Nothing saved yet. Tap the heart on any recipe and it will show up here.':'No recipe matches that. Try one ingredient, such as shrimp or tofu, or choose All.'}</p></div>`};
// ---- one recipe
const one=r=>{const c=chap(r),s=SRC[r.src]||['','You added this recipe.'],T=tick[r.id]??={};
 $('v-one').innerHTML=`<div class="tools"><button class="btn alt" id="bk">Back</button><button class="btn alt" data-fav="${r.id}" aria-pressed="${fav.includes(r.id)}">${fav.includes(r.id)?'Saved':'Save'}</button></div>
 <div class="top${lt(c)}" style="${col(c)}"><div class="txt"><h1>${esc(r.name)}</h1>${r.nat?`<span class="nat">${esc(r.nat)}</span>`:''}<p>${esc(r.intro)}</p><div class="facts"><span>${dur(r.time)} total</span><span>${dur(r.active)} hands-on</span><span>${/\D/.test(r.serves)?'Makes '+esc(r.serves):'Serves '+r.serves}</span><span>${r.level}</span>${r.hot?'<span>Spicy</span>':''}</div><button class="btn ${lt(c)?'dark':''}" id="go">Cook step by step</button></div><div class="big">${pic(r,'x')}</div></div>
 <div class="cols"><section class="ibox"><h2>Ingredients</h2><div class="seg" role="group" aria-label="Batch size">${[[.5,'½×'],[1,'1×'],[2,'2×'],[3,'3×']].map(m=>`<button data-m="${m[0]}" aria-pressed="${scale==m[0]}">${m[1]}</button>`).join('')}</div>
 ${scale!=1?`<p class="small">Makes ${esc(String(r.serves).replace(/^\d+/,x=>nice(x*scale)))}${/\D/.test(r.serves)?'':' servings'}. Any amounts and pan sizes named in the steps are for the 1× recipe, and cooking times may change.</p>`:''}
 <ul class="ing">${r.ing.map((i,k)=>i.h?`<li><h3>${esc(i.h)}</h3></li>`:`<li><label><input type="checkbox" id="i${k}" data-i="${k}" ${T[k]?'checked':''}><span>${esc(amt(i.t,scale))}</span></label></li>`).join('')}</ul>
 <button class="btn" id="add" style="margin-top:18px">Add to shopping list</button></section>
 <section><h2>Directions</h2><ol class="steps">${r.steps.map(t=>`<li><div>${esc(t)}<div>${tms(t)}</div></div></li>`).join('')}</ol>${r.tip?`<div class="tip">${alb(OUT[c])}<span><b>Chef’s tip</b>${esc(r.tip)}</span></div>`:''}${r.src=='H'?'<img class="orig" src="card.jpg" alt="The original handwritten recipe card">':''}
 <h2 id="nt" style="margin-top:26px">My notes</h2><textarea id="note" aria-labelledby="nt" placeholder="What did you change? Who loved it?">${esc(notes[r.id]||'')}</textarea>
 ${r.own?`<div class="row" style="margin-top:18px"><a class="btn" href="#add-recipe" data-edit="${r.id}">Edit this recipe</a><button class="btn alt" id="del">Delete</button></div>`:`<p class="why">${s[0]?`Why it made the book: ${s[1]}${r.rate?` Rating there: ${r.rate}.`:''} <a href="${s[0]}">See the list</a>. This version was written for this book.`:s[1]}</p>`}</section></div>`};
// ---- add / edit form
const opt=(a,v)=>a.map(o=>{const[k,t]=Array.isArray(o)?o:[o,o];return`<option value="${esc(k)}" ${String(k)==String(v)?'selected':''}>${esc(t)}</option>`}).join('');
const QT=['','1/8','1/4','1/3','1/2','2/3','3/4','1','1 1/4','1 1/3','1 1/2','1 3/4','2','2 1/2','3','3 1/2','4','5','6','7','8','9','10','12','14','15','16','18','20','24'],
UT=[['','(no unit)'],['tsp','teaspoon'],['tbsp','tablespoon'],'cup','oz','lb','g','ml','pinch','clove','can','package','slice','stick','bunch','piece'],
TT_=[5,10,15,20,25,30,40,45,50,60,75,90,120,150,180,240,300,360,480,720,1440];
let D=null,editing=null;
const blank=()=>({name:'',reg:'K',type:'main',serves:'4',time:30,active:15,level:'Easy',hot:0,veg:0,intro:'',tip:'',rows:[{},{},{}],steps:['',''],photo:''});
const sel=(k,l,o)=>`<label class="f">${l}<select id="f-${k}" data-k="${k}">${opt(o,D[k])}</select></label>`;
const near=(a,v)=>a.includes(v)?a:[...a,v].sort((x,y)=>x-y);
const form=()=>{$('v-form').innerHTML=`<form novalidate><h1>${editing?'Edit recipe':'Add a recipe'}</h1>
 <label class="f">Recipe name<input id="f-name" data-k="name" maxlength="80" placeholder="Grandma’s kimchi pancakes" value="${esc(D.name)}"></label>
 <div class="duo">${sel('reg','Cuisine',[['K','Korean'],['J','Japanese'],['S','Southern'],['W','Around the world']])}${sel('type','Type of dish',[['main','Main dish'],['side','Side dish'],['soup','Soup or stew'],['dessert','Dessert'],['breakfast','Breakfast'],['snack','Snack'],['drink','Drink']])}${sel('serves','Serves',[...new Set(['1','2','3','4','5','6','8','10','12','16','24','36',D.serves])])}
 ${sel('time','Total time',near(TT_,+D.time).map(m=>[m,dur(m)]))}${sel('active','Hands-on time',near(TT_,+D.active).map(m=>[m,dur(m)]))}${sel('level','Difficulty',['Easy','Medium','Tricky'])}${sel('hot','Spicy?',[[0,'Not spicy'],[1,'Spicy']])}${sel('veg','Meatless?',[[0,'Has meat or fish'],[1,'Meatless']])}</div>
 <label class="f">Photo (optional)<input type="file" id="f-photo" accept="image/*"></label>${D.photo?`<div class="row"><img id="ph" src="${esc(D.photo)}" alt="Your photo"><button type="button" class="btn alt" id="nophoto">Remove photo</button></div>`:''}
 <label class="f">Short description (optional)<textarea id="f-intro" data-k="intro" placeholder="What makes it special?">${esc(D.intro)}</textarea></label>
 <section><h2>Ingredients</h2>${D.rows.map((x,i)=>`<div class="li i"><select aria-label="Amount ${i+1}" id="q${i}" data-r="${i}" data-p="q">${opt(QT.concat(x.q&&!QT.includes(x.q)?[x.q]:[]).map(q=>[q,q||'Qty']),x.q||'')}</select><select aria-label="Unit ${i+1}" id="u${i}" data-r="${i}" data-p="u">${opt(UT,x.u||'')}</select><input aria-label="Ingredient ${i+1}" id="t${i}" data-r="${i}" data-p="t" placeholder="Ingredient, such as flour" value="${esc(x.t||'')}"><button type="button" class="x" data-xr="${i}" aria-label="Remove ingredient ${i+1}">×</button></div>`).join('')}<button type="button" class="btn alt" id="morei" style="margin-top:14px">+ Add ingredient</button></section>
 <section><h2>Directions</h2><p class="small">Write a time, such as “bake 20 minutes”, and a timer button appears by itself.</p>${D.steps.map((x,i)=>`<div class="li s"><b>${i+1}</b><textarea aria-label="Step ${i+1}" id="st${i}" data-st="${i}" placeholder="${i?'Then what?':'What do you do first?'}">${esc(x)}</textarea><button type="button" class="x" data-xs="${i}" aria-label="Remove step ${i+1}">×</button></div>`).join('')}<button type="button" class="btn alt" id="mores" style="margin-top:14px">+ Add step</button></section>
 <label class="f">Your tip (optional)<textarea id="f-tip" data-k="tip" placeholder="A secret worth passing on">${esc(D.tip)}</textarea></label>
 <p class="err" id="ferr" role="alert" hidden></p><div class="row"><button class="btn" id="fsave">Save recipe</button><button type="button" class="btn alt" id="fcancel">Cancel</button></div>
 <p class="small">Recipes you add stay in this browser on this device. Copy a backup to move them to another phone or computer.</p></form>
 <section style="margin-top:28px;display:grid;gap:12px"><h2>Backup</h2><div class="row"><button class="btn alt" id="bkup" ${mine.length?'':'disabled style="opacity:.5"'}>Copy backup of my recipes</button></div><label class="f">Restore from a backup<textarea id="rest" placeholder="Paste the backup text here"></textarea></label><div><button class="btn alt" id="dorest">Restore</button></div><p id="rmsg" role="status"></p></section>`};
const keep=()=>{if(!editing)save('draft',{...D,photo:''})};
const fail=(m,id)=>{$('ferr').textContent=m;$('ferr').hidden=false;$(id)?.focus()};
const parseRow=t=>{const m=t.match(/^(\d+ \d\/\d|\d+\/\d|\d+)\s+(.*)$/);if(!m)return{t};const u=m[2].match(/^(tsp|tbsp|cup|oz|lb|g|ml|pinch|clove|can|package|slice|stick|bunch|piece)(?:e?s)?\s+(.*)$/);return u?{q:m[1],u:u[1],t:u[2]}:{q:m[1],t:m[2]}};
const many=(q,u)=>!u||/^(tsp|tbsp|oz|lb|g|ml)$/.test(u)||num(q)<=1?u:u+(/ch$/.test(u)?'es':'s');
const submit=()=>{const ing=D.rows.filter(x=>x.t?.trim()).map(x=>({t:[x.q,x.q?many(x.q,x.u):x.u,x.t.trim()].filter(Boolean).join(' ')})),steps=D.steps.map(x=>x.trim()).filter(Boolean);
 if(!D.name.trim())return fail('Give your recipe a name first.','f-name');if(!ing.length)return fail('Add at least one ingredient.','t0');if(!steps.length)return fail('Add at least one step.','st0');
 const o={id:editing||'mine-'+Date.now().toString(36),name:D.name.trim(),reg:D.reg,type:D.type,serves:D.serves,time:+D.time,active:Math.min(+D.active,+D.time),level:D.level,hot:+D.hot,veg:+D.veg,intro:D.intro.trim(),tip:D.tip.trim(),photo:D.photo,ing,steps};
 const next=mine.filter(x=>x.id!=o.id).concat(o);try{localStorage.setItem('sts-mine',JSON.stringify(next))}catch{return fail(D.photo?'This browser is out of space. Remove the photo and try again.':'This browser would not save the recipe. Check that it is not in private mode.','fsave')}
 mine=next;addOwn(o);if(!editing)save('draft',null);D=null;editing=null;cur=null;location.hash=o.id};
const shrink=f=>new Promise((ok,no)=>{const i=new Image,u=URL.createObjectURL(f);i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(i.width,i.height),z=Math.min(560,k);c.width=c.height=z;c.getContext('2d').drawImage(i,(i.width-k)/2,(i.height-k)/2,k,k,0,0,z,z);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.76))};i.onerror=no;i.src=u});
const shopv=()=>{const g={};shop.forEach((x,i)=>(g[x.r]??=[]).push([x,i]));
 $('v-shop').innerHTML=`<h1 style="font-size:40px;margin-bottom:16px">Shopping list</h1>${shop.length?`<div class="row"><button class="btn" id="copy">Copy list</button><button class="btn alt" id="clr">Clear checked</button><button class="btn alt" id="clrall">Clear all</button></div>${Object.entries(g).map(([n,a])=>`<h2 style="font-size:23px;margin:28px 0 4px">${esc(n)}</h2><ul class="ing">${a.map(([x,i])=>`<li><label><input type="checkbox" id="s${i}" data-s="${i}" ${x.d?'checked':''}><span>${esc(x.t)}</span></label></li>`).join('')}</ul>`).join('')}`:`<div class="none">${alb('world')}<p>Your list is empty. Open a recipe and tap “Add to shopping list”.</p><a class="btn" href="#recipes">Find a recipe</a></div>`}`};
const cook=()=>{const r=cur,n=r.steps.length;document.body.classList.add('cooking');$('cook').hidden=false;document.body.style.overflow='hidden';
 $('cook').innerHTML=`${alb(OUT[chap(r)])}<header><span>${esc(r.name)}</span><button class="btn alt" id="cx">Close</button></header><div class="prog">${r.steps.map((_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div><div id="ctext" aria-live="polite"><div>${showIng?`<ul>${r.ing.map(i=>i.h?`</ul><b>${esc(i.h)}</b><ul>`:`<li>${esc(amt(i.t,scale))}</li>`).join('')}</ul>`:`<p style="font-size:18px;opacity:.9">Step ${step+1} of ${n}</p><p>${esc(r.steps[step])}</p>${tms(r.steps[step])}`}</div></div><button class="btn alt" id="ci" style="margin-bottom:10px">${showIng?'Back to the step':'Show ingredients'}</button><footer><button class="btn alt" id="cp" ${step?'':'disabled style="opacity:.4"'}>Back</button><button class="btn" id="cn">${step<n-1?'Next step':'Finish'}</button></footer>`};
const uncook=()=>{$('cook').hidden=true;document.body.style.overflow='';document.body.classList.remove('cooking');showIng=false;$('go')?.focus()};
// ---- timers
let TT=[],ac;const beep=()=>{try{for(let i=0;i<4;i++){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.2;o.connect(g).connect(ac.destination);o.start(ac.currentTime+i*.4);o.stop(ac.currentTime+i*.4+.2)}}catch{}};
const drawT=()=>{$('timers').innerHTML=TT.map((t,i)=>{const s=Math.max(0,Math.ceil((t.end-Date.now())/1000));return`<button data-t="${i}" class="${s?'':'done'}">${esc(t.n)}: ${s?`${s>=3600?Math.floor(s/3600)+':':''}${String(Math.floor(s/60)%60).padStart(2,'0')}:${String(s%60).padStart(2,'0')} · Cancel`:'done · Dismiss'}</button>`}).join('')};
setInterval(()=>{if(!TT.length)return;for(const t of TT)if(!t.rung&&t.end<=Date.now()){t.rung=1;beep()}drawT()},500);
// ---- routes
const VIEWS=['home','book','one','shop','form','games'];let stop=null;
const route=()=>{let h=location.hash.slice(1);const r=by[h],g=GAMES.find(x=>x.id==h);if(!$('cook').hidden)uncook();if(stop){stop();stop=null}
 const v=r?'one':g||h=='games'?'games':h=='add-recipe'?'form':h=='shopping'?'shop':h=='recipes'||h=='saved'?'book':'home';
 VIEWS.forEach(x=>$('v-'+x).hidden=x!=v);document.body.classList.toggle('ingame',!!g);$('foot').hidden=v=='games'||v=='form';const n=v=='games'?'games':v=='one'?'recipes':v=='shop'?'shopping':v=='book'?h:v;document.querySelectorAll('[data-nav]').forEach(a=>{a.classList.toggle('on',a.dataset.nav==n);a.dataset.nav==n?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(r){if(cur!=r){scale=1;step=0}cur=r;one(r)}else if(v=='form'){if(!D){editing=null;D=load('draft',null)||blank()}form()}else if(v=='shop')shopv();else if(v=='games')stop=g?g.play($('v-games')):hub($('v-games'));else if(v=='book')list();else home();
 if(!r&&back!==null&&location.hash==from){scrollTo(0,back);back=null}else scrollTo(0,0)};
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){if(a.hash=='#add-recipe'){const x=a.dataset.edit&&mine.find(m=>m.id==a.dataset.edit);if(x){editing=x.id;D={...blank(),...x,rows:x.ing.map(i=>parseRow(i.t)),steps:[...x.steps]}}else if(editing){editing=null;D=null}}
 if(by[a.hash.slice(1)]){from=location.hash;back=scrollY}else back=null;if(a.dataset.go){filt=a.dataset.go;query='';$('q').value=''}else if(a.dataset.nav=='recipes'){filt='all';query='';$('q').value=''}if(a.hash==location.hash){e.preventDefault();route()}return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.f){filt=d.f;const x=$('chips').scrollLeft;list();$('chips').scrollLeft=x;$('chips').querySelector(`[data-f=${d.f}]`).focus();scrollTo(0,0)}
 else if(d.fav){const i=fav.indexOf(d.fav);i<0?fav.push(d.fav):fav.splice(i,1);save('fav',fav);b.setAttribute('aria-pressed',i<0);if(b.classList.contains('btn'))b.textContent=i<0?'Saved':'Save';else if(location.hash=='#saved')list()}
 else if(d.xr){D.rows.splice(+d.xr,1);if(!D.rows.length)D.rows=[{}];keep();form();$('morei').focus()}else if(d.xs){D.steps.splice(+d.xs,1);if(!D.steps.length)D.steps=[''];keep();form();$('mores').focus()}
 else if(b.id=='morei'){D.rows.push({});form();$('q'+(D.rows.length-1)).focus()}else if(b.id=='mores'){D.steps.push('');form();$('st'+(D.steps.length-1)).focus()}
 else if(b.id=='nophoto'){D.photo='';form()}else if(b.id=='fcancel'){const e=editing;D=null;editing=null;if(!e)save('draft',null);location.hash=e||'recipes'}
 else if(b.id=='del'){if(b.dataset.sure){mine=mine.filter(x=>x.id!=cur.id);save('mine',mine);fav=fav.filter(x=>x!=cur.id);save('fav',fav);R.splice(R.indexOf(cur),1);delete by[cur.id];location.hash='recipes'}else{b.dataset.sure=1;b.textContent='Tap again to delete for good'}}
 else if(b.id=='bkup')navigator.clipboard.writeText(JSON.stringify(mine)).then(()=>b.textContent='Copied. Paste it into a note or email.',()=>b.textContent='Copying is blocked here')
 else if(b.id=='dorest'){try{const a=JSON.parse($('rest').value).filter(x=>/^mine-[a-z0-9]+$/.test(x.id)&&x.name&&'KJSW'.includes(x.reg)&&Array.isArray(x.ing)&&Array.isArray(x.steps));if(!a.length)throw 0;const ids=a.map(x=>x.id),nx=mine.filter(x=>!ids.includes(x.id)).concat(a);localStorage.setItem('sts-mine',JSON.stringify(nx));mine=nx;a.forEach(addOwn);$('rmsg').textContent=a.length+(a.length==1?' recipe':' recipes')+' restored.'}catch{$('rmsg').textContent='That text is not a complete backup. Copy all of it and try again.'}}
 else if(d.m){scale=+d.m;one(cur);$('v-one').querySelector(`[data-m="${d.m}"]`).focus({preventScroll:true})}
 else if(d.sec){ac??=new(window.AudioContext||webkitAudioContext)();ac.resume?.();TT.push({n:cur.name,end:Date.now()+d.sec*1000});drawT()}
 else if(d.t){TT.splice(+d.t,1);drawT()}
 else if(b.id=='lucky'){tonight=R[Math.floor(Math.random()*R.length)];$('ton').innerHTML=tonHTML()}
 else if(d.fit){wear(d.fit)}else if(b.id=='swapfit'){const k=ALBS;wear(k[(k.indexOf(fit)+1)%k.length])}
 else if(b.id=='bk'){if(back!==null)history.back();else location.hash='recipes'}
 else if(b.id=='go'){step=0;cook();$('cn').focus()}else if(b.id=='cx')uncook();else if(b.id=='ci'){showIng=!showIng;cook();$('ci').focus()}
 else if(b.id=='cp'){if(step)step--;showIng=false;cook();$('cn').focus()}else if(b.id=='cn'){showIng=false;if(++step>=cur.steps.length){step=0;uncook()}else{cook();$('cn').focus()}}
 else if(b.id=='add'){shop=shop.filter(x=>x.r!=cur.name).concat(cur.ing.filter((i,k)=>i.t&&!tick[cur.id][k]).map(i=>({r:cur.name,t:amt(i.t,scale),d:0})));save('shop',shop);b.textContent='Added to your list'}
 else if(b.id=='clr'){shop=shop.filter(x=>!x.d);save('shop',shop);shopv()}else if(b.id=='clrall'){shop=[];save('shop',shop);shopv()}
 else if(b.id=='copy')navigator.clipboard.writeText(shop.filter(x=>!x.d).map(x=>x.t).join('\n')).then(()=>b.textContent='Copied',()=>b.textContent='Copying is blocked here')});
document.addEventListener('submit',e=>{e.preventDefault();submit()});
const fset=e=>{const d=e.target.dataset,v=e.target.value;if(!D)return;if(d.k)D[d.k]=v;else if(d.p)D.rows[d.r][d.p]=v;else if(d.st)D.steps[d.st]=v;else return;keep()};
document.addEventListener('change',e=>{fset(e);if(e.target.id=='f-photo'&&e.target.files[0])shrink(e.target.files[0]).then(p=>{D.photo=p;form()},()=>fail('That picture could not be read. Try a JPG or PNG.','f-photo'));const d=e.target.dataset;if(d.i)tick[cur.id][d.i]=e.target.checked;if(d.s){shop[d.s].d=e.target.checked?1:0;save('shop',shop)}});
document.addEventListener('input',e=>{fset(e);if(e.target.id=='note'){notes[cur.id]=e.target.value;save('notes',notes)}if(e.target.id=='q'){if(!query)filt='all';query=e.target.value;list()}});
addEventListener('keydown',e=>{if($('cook').hidden)return;if(e.key=='Escape')uncook();if(e.key=='ArrowRight')$('cn').click();if(e.key=='ArrowLeft')$('cp').click();
 if(e.key=='Tab'){const q=[...$('cook').querySelectorAll('button:not(:disabled)')],i=q.indexOf(document.activeElement);if(e.shiftKey?i<=0:i==q.length-1){e.preventDefault();q[e.shiftKey?q.length-1:0].focus()}}});

return{start(){GAMES=window.KG.games;hub=window.KG.hub;route()},R,by,esc,load,save,dish,pic,alb,dur,amt,hasPic}})();
