const $=s=>document.querySelector(s),A=n=>`assets/${n}.webp`,wait=t=>new Promise(r=>setTimeout(r,t));
const el=(t,o={},...k)=>{const e=Object.assign(document.createElement(t),o);e.append(...k);return e};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let name='',cur='ramiel',tab=0,shot=1;const open=new Set();
function show(id){document.querySelectorAll('.scr').forEach(s=>{const on=s.id===id;s.classList.toggle('on',on);s.inert=!on});document.body.dataset.s=id}
document.body.dataset.s='s_env';
const has=n=>HAVE.includes(n);
if(has('letter'))document.querySelectorAll('.letter').forEach(l=>{l.classList.add('img');l.style.backgroundImage=`url(${A('letter')})`});
$('#env').onclick=async()=>{if($('#s_env').classList.contains('open'))return;$('#s_env').classList.add('open');play();await wait(calm?100:2700);show('s_letter');$('#nm').focus({preventScroll:true})};
$('.letter').onsubmit=async e=>{e.preventDefault();name=$('#nm').value.trim();if(!name){$('#nm').value='';$('#nm').focus();return}
 $('#nm').blur();$('#cn').textContent=$('#sg').textContent=name;idno();show('s_card');
 await wait(calm?300:4200);$('#cw').textContent='확인 불가';$('#cw').classList.add('no');$('#idc').classList.add('hit');await wait(calm?100:1100);document.body.classList.add('told');$('#warn').classList.add('on')};
/* 학생증 */
function idno(){let h=7;for(const c of name)h=(h*31+c.codePointAt(0))>>>0;const no='신입 제'+String(h%9000+1000)+'호';$('#cno').textContent=no;let x=0,b='',r=h||1;while(x<196){r=(r*1103515245+12345)>>>0;const w=1+(r>>>16)%3,g=1+(r>>>20)%3;b+=`<rect x="${x}" width="${w}" height="30"/>`;x+=w+g}$('.code').innerHTML=`<svg viewBox="0 0 ${x} 30" preserveAspectRatio="none" fill="#1b1d3c" aria-hidden="true">${b}</svg>`}
$('#cr').append(...CARD_RULES.map(t=>el('li',{textContent:t})));
const flip=()=>{const b=$('#idc').classList.toggle('back');$('.face').inert=b;$('.rear').ariaHidden=!b;$('#flip').textContent=b?'앞면 보기':'카드 뒤집기'};
$('#flip').onclick=flip;$('#idc').onclick=e=>{if(!e.target.closest('.photo'))flip()};
const setPhoto=u=>{$('#photo').style.backgroundImage=`url(${u})`;$('#photo').classList.add('has')};if(has('id_photo'))setPhoto(A('id_photo'));
$('#pf').onchange=e=>{const f=e.target.files[0];if(f&&f.type.startsWith('image/'))setPhoto(URL.createObjectURL(f))};
$('#s_card').onpointermove=e=>$('#idc').style.setProperty('--a',Math.round(e.clientX/innerWidth*140-20));
$('#toRec').onclick=()=>{render();show('s_rec')};
/* 생활기록부 */
const TS=[1,2,7,3,1],tabsOf=k=>['인적 사항',REC[k].tab,'종합 의견','지워진 기록','사진'];
const table=a=>{const t=el('table');for(const r of a)t.append(el('tr',{},el('th',{textContent:r[0],scope:'row'}),el('td',{textContent:r[1]})));return t};
const h3=t=>el('h3',{className:'n',textContent:t}),hand=t=>el('p',{className:'hand',textContent:t});
function grades(a){const t=el('table'),h=el('thead');h.append(el('tr',{},...['과목','평정','비고'].map(x=>el('th',{textContent:x,scope:'col'}))));t.append(h);for(const [s,g,n] of a)t.append(el('tr',{},el('th',{textContent:s,scope:'row'}),el('td',{className:'c',textContent:g}),el('td',{textContent:n})));return t}
function head(){const g=cur==='guide',r=REC[cur],d=el('div',{className:'dh'}),l=el('div',{},el('h2',{textContent:g?BOOK[tab].h:r.form}),el('p',{textContent:g?'천사 아카데미 학생 수첩':PEOPLE[cur].job+' '+PEOPLE[cur].name}));d.append(l);
 if(!g){const s=el('div',{className:'sign',ariaHidden:'true'});for(const [a,b] of [['담당','확인'],['학과장','승인'],['교장','']])s.append(el('span',{textContent:a},el('i',{},b?el('em',{textContent:b}):'')));d.append(s)}$('#head').replaceChildren(d)}
function pic(n){shot=n;const p=PEOPLE[cur],i=$('#pic');i.classList.remove('whole');i.style.opacity=0;const m=new Image,key=cur+n;m.onload=()=>{if(cur+shot!==key)return;i.src=m.src;i.alt=p.name;i.style.opacity=1};m.src=A(cur+'_'+n);$('#cap').textContent=p.cap[n-1]}
function plate(n,t){const i=$('#pic');shot=0;i.src=A(n);i.alt=t||'';i.style.opacity=1;i.classList.toggle('whole',n==='feather');$('#cap').textContent=t||BOOK[tab].cap}
const doneOf=k=>PEOPLE[k].rec.every((_,i)=>open.has(k+i));
function nav(){$('#who').replaceChildren(...[...ORDER,'guide'].map(k=>{const b=el('button',{textContent:k==='guide'?'학교':PEOPLE[k].name,className:k!=='guide'&&doneOf(k)?'done':''});b.setAttribute('aria-current',k===cur);
 b.onclick=()=>{const f=document.activeElement===b;cur=k;tab=0;render();$('#view').scrollTop=0;if(f)$('#who [aria-current=true]').focus()};return b}));$('#drawer').hidden=!ORDER.every(doneOf)}
function render(){const g=cur==='guide';$('#view').classList.toggle('guide',g);nav();g?plate(BOOK[tab].im):pic(TS[tab]);body()}
function body(){const g=cur==='guide',p=PEOPLE[cur],r=REC[cur],B=$('#body');head();$('#txt').scrollTop=0;
 $('#tabs').replaceChildren(...(g?BOOK.map(x=>x.t):tabsOf(cur)).map((t,i)=>{const b=el('button',{textContent:t});b.setAttribute('role','tab');b.setAttribute('aria-selected',i===tab);b.onclick=()=>{const L=$('#tabs').scrollLeft;tab=i;g?plate(BOOK[i].im):pic(TS[i]);body();$('#tabs').scrollLeft=L;const n=$('#tabs').children[i];n.focus({preventScroll:true});n.scrollIntoView({block:'nearest',inline:'nearest'});if(g)$('#view').scrollTop=0};return b}));
 if(g){const k=BOOK[tab];if(k.rules)return B.replaceChildren(...k.rules.flatMap(([t,a])=>[el('h3',{className:'g',textContent:t}),...a.map(([n,x,m])=>el('div',{className:'rule'},el('b',{textContent:n}),el('div',{},x,m?el('small',{textContent:m}):'')))]));
  if(k.secs)return B.replaceChildren(...k.secs.flatMap(([t,a])=>[el('h3',{className:'g',textContent:t}),table(a)]));
  if(k.rows.some(x=>x[2]))return B.replaceChildren(...k.rows.map(([t,x,n])=>{const d=el('div',{className:'pt'});if(has(n)){const b=el('button',{className:'place',ariaLabel:t+' 크게 보기'},el('img',{src:A(n),alt:'',loading:'lazy'}));b.onclick=()=>{plate(n,t);if(innerWidth<=760)$('#view').scrollTo({top:0,behavior:calm?'auto':'smooth'})};d.append(b)}d.append(el('b',{textContent:t}),x);return d}));
  return B.replaceChildren(table(k.rows))}
 if(tab===0)B.replaceChildren(table([['성명',p.name],['학적 번호',r.no],['소속',p.job],['나이',p.age],['날개',p.wing],['머무는 곳',r.room],['지상 기록',r.from]]),h3('생활 태도'),table(p.info),h3('본인이 남긴 말'),hand(p.line));
 if(tab===1)B.replaceChildren(h3(cur==='barkiel'?'근태':'출결'),table(r.att),h3(cur==='barkiel'?'평정':'학업 성적'),grades(r.gr),h3('수상과 표창'),table([['내용',r.award]]));
 if(tab===2)B.replaceChildren(h3(cur==='barkiel'?'교장 의견':'담임 의견'),hand(r.op),h3('행동 특성'),el('p',{textContent:p.about,style:'margin-bottom:20px'}),h3('신입생과의 접촉 관찰'),table(p.you));
 if(tab===3){const t=el('table');p.rec.forEach(([b,x],i)=>{const k=cur+i,y=el('button',{className:'bar'+(open.has(k)?' o':''),textContent:x});if(!open.has(k))y.setAttribute('aria-label',b+', 지워진 기록 읽기');
   y.onclick=()=>{if(open.has(k))return;open.add(k);y.classList.add('o');y.removeAttribute('aria-label');nav();ev()};t.append(el('tr',{},el('th',{textContent:b,scope:'row'}),el('td',{},y)))});
  B.replaceChildren(h3('열람 제한'),el('p',{textContent:'누군가 먹으로 덮어 두었다. 문지르면 지워질 것 같다.',style:'margin-bottom:12px'}),t);const ev=()=>{const n='ev_'+cur;if(doneOf(cur)&&has(n)&&!B.querySelector('.ev'))B.append(el('div',{className:'ev'},el('img',{src:A(n),alt:''}),el('p',{textContent:r.ev})))};ev()}
 if(tab===4)B.replaceChildren(el('div',{className:'grid'},...p.cap.map((c,i)=>{const b=el('button',{},el('img',{src:A(cur+'_'+(i+1)),alt:c,loading:'lazy'}));b.setAttribute('aria-pressed',i+1===shot);
  b.onclick=()=>{pic(i+1);b.parentNode.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y===b));if(innerWidth<=760)$('#view').scrollTo({top:0,behavior:calm?'auto':'smooth'})};return b})))}
$('#drawer').onclick=()=>{const r=(a,...b)=>el('div',{},el('dt',{textContent:a}),el('dd',{},...b)),k=t=>el('span',{className:'blk',textContent:t,ariaHidden:'true'});
 $('#ld').replaceChildren(r('이름',name),r('날개',el('s',{textContent:'없음'}),' ',el('em',{textContent:'보관 중'})),r('맡긴 날','입학식 전날 밤'),r('맡긴 사람',k('가려진 이름')),r('서명',ORDER.map(o=>PEOPLE[o].name).join(', ')));
 $('#lm').textContent='본인에게 알리지 말 것. 다섯 명 모두 동의함.';show('s_last')};
$('#back').onclick=()=>show('s_rec');if(CRACK_URL){$('#go').href=CRACK_URL;$('#go').hidden=false}
/* 소리와 깃털 */
const bgm=$('#bgm');bgm.volume=.45;let mute=false;const play=()=>{if(!mute)bgm.play().catch(()=>{})};
$('#snd').onclick=()=>{mute=!mute;mute?bgm.pause():play();$('#snd').textContent=mute?'소리 켜기':'소리 끄기';$('#snd').ariaPressed=!mute};
document.addEventListener('visibilitychange',()=>{if(document.hidden)bgm.pause();else if(document.body.dataset.s&&document.body.dataset.s!=='s_env')play()});
if(has('feather')&&!calm)[[12,46,19,0,20],[78,34,24,-9,140],[58,26,28,-17,60],[31,30,26,-21,200]].forEach(([x,w,d,l,r])=>{const f=el('img',{src:A('feather'),alt:''});f.style.cssText=`--x:${x}vw;--w:${w}px;--d:${d}s;--l:${l}s;--r:${r}deg`;$('#fall').append(f)});
for(const [k,n] of [['s_rec','bg_record'],['s_last','place_vault']])if(has(n))document.head.append(el('style',{textContent:`[data-s=${k}] .desk{background-image:linear-gradient(#0a0b1a26,#0a0b1a26),url(${A(n)})!important}`}));
/* 떠다니는 빛 */
const cv=$('#dust'),x=cv.getContext('2d');let P=[];const size=()=>{cv.width=innerWidth;cv.height=innerHeight;P=Array.from({length:innerWidth<760?26:54},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,r:.5+Math.random()*1.5,v:.08+Math.random()*.22,a:Math.random()*6}))};
const draw=()=>{x.clearRect(0,0,cv.width,cv.height);x.fillStyle='#f0d9a8';for(const p of P){p.y-=p.v;p.a+=.012;if(p.y<-4)p.y=cv.height+4;x.globalAlpha=.25+.3*Math.sin(p.a)**2;x.beginPath();x.arc(p.x+Math.sin(p.a)*8,p.y,p.r,0,7);x.fill()}if(!calm)requestAnimationFrame(draw)};
addEventListener('resize',size);size();draw();
