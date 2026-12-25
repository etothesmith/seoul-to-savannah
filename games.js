// Three kitchen games. Each play(el) draws into el and returns a function that stops it.
window.KG=(()=>{
const {esc,load,save,dish,alb,by}=Kitchen,$=(s,e=document)=>e.querySelector(s),rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- sound
let ac,mute=load('mute',false);
const tone=(f,t=0,d=.09,type='triangle',v=.13)=>{if(mute)return;try{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume?.();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}};
const snd={tap:()=>tone(520),good:()=>[523,659,784].forEach((f,i)=>tone(f,i*.07,.14)),bad:()=>tone(150,0,.25,'sawtooth',.08),win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.24)),pop:n=>tone(440+n*70,0,.12)};
const head=(g,extra='')=>`<div class="ghead"><h1>${g.name}</h1>${extra}<button class="btn alt" data-mute aria-pressed="${mute}">${mute?'Sound off':'Sound on'}</button><a class="btn alt" href="#games">Games</a></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-mute]');if(b){mute=!mute;save('mute',mute);b.textContent=mute?'Sound off':'Sound on';b.setAttribute('aria-pressed',mute);snd.tap()}});
const best=(id,v)=>{const b=load('best-'+id,0);if(v>b){save('best-'+id,v);return true}return false};
const bake=(id,t)=>by[id]?`<a class="btn alt" href="#${id}">${t} ${esc(by[id].name.toLowerCase())}</a>`:'';

// ================= Order Up! : build the bowl on the ticket before the customer gives up
const BASE=[['rice','Rice bowl','rice'],['ramen','Miso ramen','base #d59a48;noodle #f5dc98'],['spicy','Spicy ramen','base #c5331d;noodle #f0c987']];
const TOP=[['greens','Spinach','leaf #3e8a3a'],['tofu','Tofu','sq2 #fff6e6'],['beef','Beef','slice #7a4327'],['carrot','Carrot','slice #ee7a2c'],['corn','Corn','seed #ffc81f'],['shrimp','Shrimp','shrimp'],['nori','Nori','seed #16281d'],['egg','Fried egg','egg'],['onion','Scallion','ring']];
const bowl=(b,t,v='b')=>dish({id:'game',game:1,art:[v,...(b?[BASE.find(x=>x[0]==b)[2]]:[]),...TOP.filter(x=>t.includes(x[0])).map(x=>x[2])].join(';')},'g'+rnd(1e9));
const orderUp={id:'order-up',name:'Order Up!',c:'--j',blurb:'A ticket comes in. Build that exact bowl before the customer runs out of patience.',unit:'points',
 art:()=>`<svg viewBox="0 0 220 220"><rect width="220" height="220" fill="#28529c"/><g transform="translate(20 34) scale(.82)">${bowl('ramen',['egg','greens','shrimp','onion']).replace('<svg','<svg width="220" height="220"')}</g><g transform="rotate(8 170 50)"><path d="M128 10h74v84l-9-6-9 6-10-6-9 6-10-6-9 6-9-6-9 6z" fill="#fff"/><path d="M140 28h48M140 44h36M140 60h42" stroke="#1f4582" stroke-width="6" stroke-linecap="round"/></g></svg>`,
 play(el){let base,tops,order,score=0,n=0,hp=3,combo=0,left=0,max=1,on=false,last=0,raf,wait=0;
  el.innerHTML=`<div class="game">${head(this)}<div class="hud"><span id="ou-s"></span><span class="hp" id="ou-h"></span><span id="ou-c"></span></div><div class="panel ou"><div class="pat"><i id="ou-p"></i></div><div class="two"><div class="tick" id="ou-t"></div><div class="mine" id="ou-m"></div></div><div class="keys" id="ou-k"></div><button class="btn go" id="ou-go">Serve it!</button><div id="ou-o"></div></div><p class="small" style="margin-top:10px">Pick a base, add every topping on the ticket, then serve. Tap a topping again to take it off.</p></div>`;
  const q=i=>$('#ou-'+i,el),hud=()=>{q('s').textContent=score+' points';q('h').textContent='♥'.repeat(hp)+'♡'.repeat(3-hp);q('h').setAttribute('aria-label',hp+' of 3 lives left');q('c').textContent=combo>1?combo+' in a row':'Order '+n};
  const mine=()=>{q('m').innerHTML='<b>Your bowl</b>'+bowl(base,tops);q('k').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b==base||tops.includes(b.dataset.a)))};
  const next=()=>{n++;const k=Math.min(6,2+Math.floor(n/3)),pool=TOP.map(x=>x[0]).sort(()=>Math.random()-.5);order={b:pick(BASE)[0],t:pool.slice(0,k)};base='';tops=[];max=left=Math.max(6.5,15-n*.45)+k*.9;
   q('t').innerHTML=`<b>${BASE.find(x=>x[0]==order.b)[1]}</b>${bowl(order.b,order.t)}<ul>${TOP.filter(x=>order.t.includes(x[0])).map(x=>`<li>${x[1]}</li>`).join('')}</ul>`;mine();hud()};
  q('k').innerHTML=BASE.map(b=>`<button data-b="${b[0]}">${bowl(b[0],[]).replace('-110 -110 220 220','-84 -84 168 168')}${b[1]}</button>`).join('')+TOP.map(t=>`<button data-a="${t[0]}">${bowl('',[t[0]],t[0]=='tofu'||t[0]=='corn'||t[0]=='egg'?'p #1f4582':'p').replace('-110 -110 220 220','-62 -62 124 124')}${t[1]}</button>`).join('');
  const lose=m=>{combo=0;hp--;snd.bad();const p=$('.panel',el);p.classList.remove('shake');void p.offsetWidth;p.classList.add('shake');hud();if(hp<1)end();else{wait=.5;next()}};
  const end=()=>{on=false;const nb=best('order-up',score);q('o').innerHTML=`<div class="over">${alb(nb?'champ':'korea')}<h2>${nb?'New best score!':'Kitchen closed'}</h2><p>${score} points from ${n-1} order${n==2?'':'s'}. Best: ${load('best-order-up',0)}.</p><button class="btn" data-start>Play again</button>${bake('bibimbap','Cook the real')}</div>`;if(nb)snd.win()};
  const start=()=>{score=n=combo=0;hp=3;on=true;q('o').innerHTML='';last=0;next()};
  const serve=()=>{if(!on)return;if(!base)return lose();if(base==order.b&&tops.length==order.t.length&&order.t.every(x=>tops.includes(x))){combo++;score+=order.t.length*10+Math.round(left*2)+Math.min(combo-1,5)*5;snd.good();next()}else lose()};
  const click=e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;if('start'in b.dataset)return start();if(b.id=='ou-go')return serve();if(!on)return;if(b.dataset.b)base=b.dataset.b;else if(b.dataset.a)tops=tops.includes(b.dataset.a)?tops.filter(x=>x!=b.dataset.a):[...tops,b.dataset.a];else return;snd.tap();mine()};
  el.addEventListener('click',click);
  const loop=t=>{raf=requestAnimationFrame(loop);const d=last?Math.min(.1,(t-last)/1000):0;last=t;if(!on)return;left-=d;q('p').style.transform=`scaleX(${Math.max(0,left/max)})`;q('p').style.background=left/max<.3?'#ff7a6b':'';if(left<=0)lose()};raf=requestAnimationFrame(loop);
  n=0;next();n=0;hud();q('o').innerHTML=`<div class="over">${alb('japan')}<h2>Order Up!</h2><p>Match the ticket: one base, every topping, nothing extra. Three mistakes and the kitchen closes.</p><button class="btn" data-start>Open the kitchen</button></div>`;
  return()=>{cancelAnimationFrame(raf);el.removeEventListener('click',click)}}};

// ================= Cake Stack : drop each layer as straight as you can
const FL=[['#f7a8bb','#fff'],['#a9c46a','#f3f7dc'],['#6b4030','#e9c9a6'],['#ffd98a','#fff8e6'],['#8b8790','#f1eff4'],['#e8604f','#ffe9e2'],['#c58a55','#fff3df']];
const cakeStack={id:'cake-stack',name:'Cake Stack',c:'--d',lt:1,blurb:'Tap to drop each layer. Line it up perfectly and the cake keeps its size. Miss, and it gets trimmed.',unit:'layers',
 art:()=>`<svg viewBox="0 0 220 220"><rect width="220" height="220" fill="#f7bccb"/><ellipse cx="110" cy="196" rx="84" ry="10" fill="#fff"/>${[[34,152,152,0],[44,112,134,1],[52,72,122,2]].map(([x,y,w,k])=>`<rect x="${x}" y="${y}" width="${w}" height="42" rx="7" fill="${FL[k][0]}"/><path d="M${x-3} ${y+3}q0-7 8-7h${w-10}q8 0 8 7v9q-7 10-14 0t-14 2-14-1-14 2-14-2-14 2-14-2${w>125?'-14 2':''}${w>140?'-14-2':''}L${x-3} ${y+11}z" fill="${FL[k][1]}"/>`).join('')}<path d="M113 70C88 52 94 34 113 36 132 34 138 52 113 70Z" fill="#dc2a35"/><path d="M102 37l11 7 11-7-11-8z" fill="#4c9a3f"/></svg>`,
 play(el){el.innerHTML=`<div class="game">${head(this)}<div class="hud"><span id="cs-s">0 layers</span><span id="cs-m">Best: ${load('best-cake-stack',0)}</span></div><div class="panel cs"><canvas id="cs-c" width="520" height="600" tabindex="0" role="img" aria-label="Cake stacking game. Press space to drop a layer."></canvas><div id="cs-o"></div></div><p class="small" style="margin-top:10px">Tap the cake, or press the space bar.</p></div>`;
  const cv=$('#cs-c',el),x=cv.getContext('2d'),k=Math.min(2,devicePixelRatio||1);cv.width=520*k;cv.height=600*k;x.scale(k,k);
  const H=38,Y0=520;let st,mv,bits=[],cam=0,on=false,done=false,perf=0,last=0,raf,flash=0,sprk=[];
  const layer=(l,y)=>{const[a,b]=l.f;x.fillStyle=a;x.beginPath();x.roundRect(l.x,y,l.w,H-1,Math.min(7,l.w/2));x.fill();x.fillStyle='#0000001c';x.beginPath();x.roundRect(l.x+l.w*.72,y,l.w*.28,H-1,Math.min(7,l.w/2));x.fill();x.fillStyle=b;x.beginPath();x.roundRect(l.x-2,y-4,l.w+4,12,6);x.fill();for(let i=6;i<l.w-6;i+=16){x.beginPath();x.roundRect(l.x+i-2,y,9,14+((i*7)%10),5);x.fill()}};
  const spawn=()=>{const t=st[st.length-1],n=st.length;mv={w:t.w,x:n%2?-t.w:520,f:FL[n%FL.length],v:(n%2?1:-1)*Math.min(430,170+n*9)}};
  const start=()=>{st=[{x:150,w:220,f:FL[0]}];bits=[];sprk=[];cam=0;perf=0;on=true;done=false;$('#cs-o',el).innerHTML='';hud();spawn();cv.focus({preventScroll:true})};
  const hud=()=>{$('#cs-s',el).textContent=(st.length-1)+' layer'+(st.length==2?'':'s')};
  const drop=()=>{if(!on)return;const t=st[st.length-1],y=Y0-st.length*H;let d=mv.x-t.x;
   if(Math.abs(d)<6){perf++;mv.x=t.x;if(perf>=3&&mv.w<220){const g=Math.min(14,220-mv.w);mv.w+=g;mv.x-=g/2}flash=1;snd.pop(Math.min(perf,12));for(let i=0;i<14;i++)sprk.push({x:mv.x+Math.random()*mv.w,y,vx:(Math.random()-.5)*200,vy:-Math.random()*220,t:.8,c:pick(FL)[0]})}
   else{perf=0;const w=t.w-Math.abs(d);if(w<=0){bits.push({...mv,y,vy:0});return end()}bits.push(d>0?{x:t.x+t.w,w:d,f:mv.f,y,vy:0}:{x:mv.x,w:-d,f:mv.f,y,vy:0});mv.x=Math.max(mv.x,t.x);mv.w=w;snd.tap()}
   st.push({x:mv.x,w:mv.w,f:mv.f});hud();spawn()};
  const end=()=>{on=false;done=true;mv=null;const n=st.length-1,nb=best('cake-stack',n);nb?snd.win():snd.bad();$('#cs-m',el).textContent='Best: '+load('best-cake-stack',0);setTimeout(()=>{const o=$('#cs-o',el);if(o&&done)o.innerHTML=`<div class="over">${alb(nb?'champ':'baker')}<h2>${nb?'New record cake!':n>9?'What a tower!':'Timber!'}</h2><p>${n} layer${n==1?'':'s'} high. Best: ${load('best-cake-stack',0)}.</p><button class="btn" data-start>Bake another</button>${bake('strawberry-shortcake','Bake the real')}</div>`},900)};
  const loop=t=>{raf=requestAnimationFrame(loop);const d=last?Math.min(.05,(t-last)/1000):0;last=t;const want=Math.max(0,(st.length-7)*H);cam+=(want-cam)*Math.min(1,d*6);
   if(on&&mv){mv.x+=mv.v*d;if(mv.x>520-mv.w*.25&&mv.v>0||mv.x<-mv.w*.75&&mv.v<0)mv.v*=-1}
   x.clearRect(0,0,520,600);x.save();x.translate(0,cam);x.fillStyle='#fff';x.beginPath();x.ellipse(260,Y0+H+6,176,15,0,0,7);x.fill();x.fillStyle='#e9d3da';x.fillRect(238,Y0+H+16,44,80);
   st.forEach((l,i)=>{const y=Y0-i*H;if(y+cam<640&&y+cam>-60)layer(l,y)});
   if(mv)layer(mv,Y0-st.length*H);bits=bits.filter(b=>b.y+cam<700);for(const b of bits){b.vy+=1300*d;b.y+=b.vy*d;layer(b,b.y)}
   if(done){const l=st[st.length-1],cx=l.x+l.w/2,y=Y0-(st.length-1)*H-4;x.fillStyle='#dc2a35';x.beginPath();x.moveTo(cx,y);x.bezierCurveTo(cx-30,y-18,cx-20,y-42,cx,y-34);x.bezierCurveTo(cx+20,y-42,cx+30,y-18,cx,y);x.fill();x.fillStyle='#4c9a3f';x.fillRect(cx-9,y-41,18,7)}
   if(!calm){sprk=sprk.filter(s=>(s.t-=d)>0);for(const s of sprk){s.vy+=500*d;s.x+=s.vx*d;s.y+=s.vy*d;x.fillStyle=s.c;x.fillRect(s.x,s.y,7,4)}}
   x.restore();if(flash>0){flash-=d*1.4;x.globalAlpha=Math.max(0,Math.min(1,flash*2));x.fillStyle='#2b0f1e';x.font="38px 'Dela Gothic One',sans-serif";x.textAlign='center';x.fillText(perf>1?'Perfect ×'+perf:'Perfect!',260,90);x.globalAlpha=1}};
  st=[{x:150,w:220,f:FL[0]}];raf=requestAnimationFrame(loop);
  $('#cs-o',el).innerHTML=`<div class="over">${alb('baker')}<h2>Cake Stack</h2><p>Drop every layer on top of the last. Three perfect drops in a row and the cake starts growing back.</p><button class="btn" data-start>Start baking</button></div>`;
  const dn=e=>{e.preventDefault();drop()},ky=e=>{if(e.code=='Space'&&on){e.preventDefault();if(!e.repeat)drop()}},ck=e=>{if(e.target.closest('[data-start]'))start()};cv.addEventListener('pointerdown',dn);addEventListener('keydown',ky);el.addEventListener('click',ck);
  this.dbg=()=>({st,mv,drop,on});
  return()=>{cancelAnimationFrame(raf);done=false;removeEventListener('keydown',ky);el.removeEventListener('click',ck)}}};

// ================= Sweet Swap : match three to gather what a real recipe needs
const G=(b,d)=>`<svg viewBox="0 0 48 48"><rect x="2" y="2" width="44" height="44" rx="13" fill="${b}"/>${d}</svg>`;
const TI=[['strawberry',G('#ffd5dc','<path d="M24 41C8 31 10 14 24 16 38 14 40 31 24 41Z" fill="#dc2a35"/><path d="M14 17l10 6 10-6-10-8z" fill="#3f8f3a"/><path d="M19 26v2M29 26v2M24 31v2" stroke="#ffd9a0" stroke-width="2.500" stroke-linecap="round"/>')],
 ['egg',G('#ffe9a8','<path d="M24 7c8 0 14 12 14 20s-6 14-14 14S10 35 10 27 16 7 24 7Z" fill="#fff"/><path d="M34 20c2 9-1 16-9 19 9 1 13-5 13-12 0-3-1-6-4-7Z" fill="#ead9b8"/>')],
 ['butter',G('#cfe3ff','<path d="M8 23l7-8h25v14l-7 8H8z" fill="#ffc928"/><path d="M8 23h25l7-8H15z" fill="#ffe27a"/><path d="M33 23v14l7-8V15z" fill="#e6a50f"/>')],
 ['chocolate',G('#f6d3b0','<rect x="10" y="8" width="28" height="32" rx="3" fill="#5b2f22"/><path d="M13 11h9v8h-9zM26 11h9v8h-9zM13 22h9v8h-9zM26 22h9v8h-9zM13 33h9v4h-9zM26 33h9v4h-9z" fill="#7d4632"/>')],
 ['matcha',G('#d3ecb4','<path d="M7 20h34c0 11-6 18-17 18S7 31 7 20Z" fill="#3b2d3a"/><ellipse cx="24" cy="20" rx="17" ry="6.500" fill="#6fa53a"/><path d="M15 20q4-4 9 0t9 0" stroke="#cfe9a2" stroke-width="2.500" fill="none"/>')],
 ['milk',G('#e2d2f5','<path d="M14 18l5-8h11l5 8v22H14z" fill="#fff"/><path d="M14 25h21v9H14z" fill="#3f74d1"/><path d="M19 10h11V6H19z" fill="#3f74d1"/><path d="M30 10l5 8v22h-5z" fill="#0002"/>')]];
const NM=TI.map(t=>t[0]),LV=[['strawberry-shortcake',{strawberry:10,egg:8,milk:8},20],['matcha-cookies',{matcha:12,butter:10,egg:8},20],['nama-chocolate',{chocolate:14,milk:12,butter:8},20],['purin',{egg:16,milk:16},20],['ultimate-choc-chip',{chocolate:16,butter:14,egg:12},22],['basque-cheesecake',{egg:16,milk:18,butter:12},22],['souffle-pancakes',{egg:18,strawberry:16,milk:14},22],['tres-leches',{milk:26,egg:16,strawberry:14},24]];
const sweetSwap={id:'sweet-swap',name:'Sweet Swap',c:'--w',blurb:'Match three to gather the ingredients for a real dessert, then go bake it.',unit:'level',
 art:()=>`<svg viewBox="0 0 220 220"><rect width="220" height="220" fill="#2b8c7e"/>${[0,1,5,3,0,4,2,4,0].map((t,i)=>`<g transform="translate(${20+(i%3)*62} ${20+Math.floor(i/3)*62}) scale(1.18)">${TI[t][1].replace('<svg viewBox="0 0 48 48">','').replace('</svg>','')}</g>`).join('')}</svg>`,
 play(el){const W=7,H=8;let lv=Math.min(load('sweet-lv',0),9999),b,need,moves,sel=null,busy=true,alive=true,idle,foc=0;const zz=t=>new Promise(r=>setTimeout(r,calm?t/3:t));
  el.innerHTML=`<div class="game">${head(this)}<div class="hud"><span id="sw-l"></span><span id="sw-m"></span></div><div class="panel sw"><div class="goals" id="sw-g"></div><div class="brd" id="sw-b" role="grid" aria-label="Sweets board"></div><div id="sw-o"></div></div><p class="small" style="margin-top:10px">Swipe a sweet, or tap two neighbors. Match four or more to make a glowing one that clears its whole row and column.</p></div>`;
  const q=i=>$('#sw-'+i,el),at=(x,y)=>b[y*W+x],cfg=()=>{const c=LV[lv%LV.length],r=Math.floor(lv/LV.length);return{id:c[0],need:Object.fromEntries(Object.entries(c[1]).map(([k,v])=>[k,v+r*3])),moves:c[2]}};
  const mk=(t,x,y,fy)=>{const e=document.createElement('button');e.innerHTML=TI[t][1];const o={t,x,y,e,sp:0};e.style.transform=`translate(${x*100}%,${(fy??y)*100}%)`;q('b').append(e);return o};
  const put=o=>{o.e.style.transform=`translate(${o.x*100}%,${o.y*100}%)`;o.e.setAttribute('aria-label',`${NM[o.t]}, row ${o.y+1}, column ${o.x+1}${o.sp?', glowing':''}`);o.e.classList.toggle('sp',!!o.sp);o.e.tabIndex=o.y*W+o.x==foc?0:-1};
  const runs=()=>{const out=[];const scan=(n,m,get)=>{for(let i=0;i<n;i++){let s=0;for(let j=1;j<=m;j++){const p=get(i,s),c=j<m?get(i,j):null;if(!c||!p||c.t!=p.t){if(p&&j-s>=3)out.push(Array.from({length:j-s},(_,k)=>get(i,s+k)));s=j}}}};scan(H,W,(i,j)=>at(j,i));scan(W,H,(i,j)=>at(i,j));return out};
  const swap=(a,c)=>{const i=a.y*W+a.x,j=c.y*W+c.x;b[i]=c;b[j]=a;[a.x,c.x]=[c.x,a.x];[a.y,c.y]=[c.y,a.y]};
  const canMove=()=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)for(const[dx,dy]of[[1,0],[0,1]]){if(x+dx>=W||y+dy>=H)continue;const a=at(x,y),c=at(x+dx,y+dy);swap(a,c);const ok=runs().length;swap(a,c);if(ok)return[a,c]}return null};
  const fill=()=>{do{b=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t;do t=rnd(6);while((x>1&&b[y*W+x-1].t==t&&b[y*W+x-2].t==t)||(y>1&&b[(y-1)*W+x].t==t&&b[(y-2)*W+x].t==t));b.push({t,x,y})}}while(!canMove());q('b').innerHTML='';b=b.map(o=>mk(o.t,o.x,o.y,o.y-H));q('b').offsetWidth;b.forEach(put)};
  const hud=()=>{q('l').textContent='Level '+(lv+1)+': '+by[cfg().id].name;q('m').textContent=moves+' move'+(moves==1?'':'s')+' left';q('g').innerHTML=Object.entries(need).map(([k,v])=>`<span class="${v?'':'ok'}" aria-label="${v} ${k} to go">${TI[NM.indexOf(k)][1]}${v||'Done'}</span>`).join('')};
  const settle=async(moved=[])=>{let ch=0;while(alive){const rs=runs();if(!rs.length)break;const kill=new Set,keep=new Set;for(const r of rs){r.forEach(o=>kill.add(o));if(r.length>3){const s=r.find(o=>moved.includes(o))||r[1];if(!s.sp)keep.add(s)}}
    let grew=1;while(grew){grew=0;for(const o of[...kill])if(o.sp&&!o.boom){o.boom=1;grew=1;b.forEach(z=>{if(z&&(z.x==o.x||z.y==o.y))kill.add(z)})}}
    ch++;snd.pop(ch);for(const o of kill){const k=NM[o.t];if(need[k]>0)need[k]--;if(keep.has(o)&&!o.boom){o.sp=1;put(o)}else{o.e.classList.add('gone');b[o.y*W+o.x]=null}}hud();await zz(190);if(!alive)return;
    for(const o of kill)if(o.e.classList.contains('gone'))o.e.remove();
    for(let x=0;x<W;x++){let y=H-1;for(let k=H-1;k>=0;k--){const o=at(x,k);if(o){if(k!=y){b[k*W+x]=null;b[y*W+x]=o;o.y=y;put(o)}y--}}const n=y+1;for(;y>=0;y--)b[y*W+x]=mk(rnd(6),x,y,y-n)}
    q('b').offsetWidth;b.forEach(put);moved=[];await zz(230)}
   if(alive&&!canMove())fill()};
  const over=w=>{const c=cfg();if(w){lv++;save('sweet-lv',lv);best('sweet-swap',lv);snd.win()}else snd.bad();q('o').innerHTML=`<div class="over">${alb(w?'baker':'cozy')}<h2>${w?'Ready to bake!':'So close'}</h2><p>${w?`You gathered everything for ${esc(by[c.id].name.toLowerCase())}.`:'Out of moves. The pantry restocks every time, so give it another go.'}</p><button class="btn" data-start>${w?'Next dessert':'Try again'}</button>${w?bake(c.id,'Bake the real'):''}</div>`};
  const go=async(a,c)=>{if(busy||!a||!c||Math.abs(a.x-c.x)+Math.abs(a.y-c.y)!=1)return;busy=true;clearTimeout(idle);unsel();swap(a,c);put(a);put(c);await zz(200);if(!alive)return;if(!runs().length){swap(a,c);put(a);put(c);snd.bad();await zz(200);busy=false;return}
   moves--;hud();await settle([a,c]);if(!alive)return;if(!Object.values(need).some(v=>v>0))return over(1);if(!moves)return over(0);busy=false;hint()};
  const unsel=()=>{sel?.e.classList.remove('sel');sel=null},hint=()=>{clearTimeout(idle);idle=setTimeout(()=>{if(busy||!alive)return;canMove()?.forEach(o=>{o.e.classList.remove('hint');void o.e.offsetWidth;o.e.classList.add('hint')});hint()},7000)};
  const start=async()=>{const c=cfg();need={...c.need};moves=c.moves;q('o').innerHTML='';busy=true;fill();hud();await zz(260);busy=false;hint()};
  const of=e=>b?.find(o=>o&&o.e==e.target.closest('.brd button'));let dn=null;
  const pd=e=>{const o=of(e);if(!o||busy)return;dn={o,x:e.clientX,y:e.clientY};foc=o.y*W+o.x},pm=e=>{if(!dn)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y,s=q('b').clientWidth/W*.4;if(Math.max(Math.abs(dx),Math.abs(dy))<s)return;const o=dn.o;dn=null;const h=Math.abs(dx)>Math.abs(dy),x=o.x+(h?Math.sign(dx):0),y=o.y+(h?0:Math.sign(dy));if(x>=0&&x<W&&y>=0&&y<H)go(o,at(x,y))},pu=()=>{if(!dn)return;const o=dn.o;dn=null;tap(o)};
  const tap=o=>{if(busy)return;snd.tap();if(sel&&sel!=o&&Math.abs(sel.x-o.x)+Math.abs(sel.y-o.y)==1)return go(sel,o);const s=sel;unsel();if(s!=o){sel=o;o.e.classList.add('sel')}};
  const ky=e=>{const o=of(e);if(!o)return;const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(m){e.preventDefault();const x=o.x+m[0],y=o.y+m[1];if(x>=0&&x<W&&y>=0&&y<H){foc=y*W+x;b.forEach(put);at(x,y).e.focus()}}else if(e.key=='Enter'||e.key==' '){e.preventDefault();tap(o)}};
  const B=q('b');B.addEventListener('pointerdown',pd);addEventListener('pointermove',pm);addEventListener('pointerup',pu);B.addEventListener('keydown',ky);const ck=e=>{if(e.target.closest('[data-start]'))start()};el.addEventListener('click',ck);
  {const c=cfg();need={...c.need};moves=c.moves;fill();hud();q('o').innerHTML=`<div class="over">${alb('baker')}<h2>Sweet Swap</h2><p>Level ${lv+1}: gather what you need for ${esc(by[c.id].name.toLowerCase())} before you run out of moves.</p><button class="btn" data-start>Start matching</button></div>`}
  this.dbg=()=>({b,go,canMove,at,swap,runs,need,moves,busy,W,H});
  return()=>{alive=false;clearTimeout(idle);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);el.removeEventListener('click',ck)}}};

const games=[orderUp,cakeStack,sweetSwap];
const hub=el=>{el.innerHTML=`<div class="arc"><div class="arch"><h1>Kitchen arcade</h1><p>Three quick games for while the oven preheats.</p>${alb('champ')}</div><div class="gcards">${games.map(g=>{const s=load('best-'+g.id,0);return`<a class="gcard${g.lt?' lt':''}" style="--c:var(${g.c})" href="#${g.id}">${g.art()}<div><h2>${g.name}</h2><p>${g.blurb}</p><span class="best">${s?`Best: ${g.unit=='level'?`${s} dessert${s==1?'':'s'}`:s+' '+g.unit}`:'Not played yet'}</span></div></a>`}).join('')}</div></div>`;return null};
return{games,hub}})();
