const $=s=>document.querySelector(s),KEY='yumeno-v3';
let S={...structuredClone(SEED),favs:[],vol:7,mode:'소리',alarm:true,q:{}};try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const P={alarm:'M12 6a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 10v4l3 2M3 7l4-4M21 7l-4-4',mic:'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM6 11a6 6 0 0 0 12 0M12 17v4',back:'M15 5l-7 7 7 7',phone:'M6 3h3l2 5-3 2a11 11 0 0 0 6 6l2-3 5 2v3c0 2-2 3-4 3C9 20 4 13 3 7c0-2 1-4 3-4',chat:'M4 5h16v11H10l-5 4v-4H4z',send:'M4 12l16-8-6 17-3-7z',plus:'M12 5v14M5 12h14',play:'M8 5l11 7-11 7z',pause:'M8 5v14M16 5v14',prev:'M18 6l-9 6 9 6zM6 6v12',next:'M6 6l9 6-9 6zM18 6v12',heart:'M12 20C-4 10 6-1 12 7c6-8 16 3 0 13',img:'M3 5h18v14H3zM3 16l5-5 8 8M15 9h.1',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',search:'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2',bell:'M6 17V10a6 6 0 0 1 12 0v7l2 1H4zM10 21h4',vib:'M8 3h8v18H8zM3 9v6M21 9v6',mute:'M4 9h4l5-4v14l-5-4H4zM16 9l5 6M21 9l-5 6',sound:'M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6',wifi:'M3 9q9-8 18 0M6 13q6-5 12 0M12 18h.1',bt:'M7 7l10 10-5 4V3l5 4L7 17',moon:'M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10',light:'M8 3h8l-2 6v12h-4V9z',sig:'M4 20v-3M9 20v-7M14 20V9M19 20V4',trash:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
const W='fill="#fff"',APP={contacts:['꿈결','#8e72e8','#5b21d6',`<path ${W} d="M12 30c0-10 9-17 20-17s20 7 20 17-9 17-20 17l-8-1-10 6 3-10c-3-3-5-7-5-12"/><path fill="#7c3aed" d="M38 36a10 10 0 0 1-9-15 11 11 0 1 0 14 13z"/>`],
gallery:['갤러리','#f5efe6','0','<circle cx="42" cy="22" r="8" fill="#ffb84d"/><path fill="#8b5cf6" d="M7 50l18-25 18 25z"/><path fill="#ec6fae" d="M25 50l14-18 18 18z"/>'],
memo:['메모','#fdf8ec','#f2ead8','<path fill="#8b5cf6" d="M0 0h64v17H0z"/><path stroke="#b9ad92" stroke-width="3" d="M12 28h40M12 38h40M12 48h24"/>'],
calendar:['캘린더','#fff','#eee','<text x="32" y="19" text-anchor="middle" font-size="12" font-weight="700" fill="#8b3dff">목요일</text><text x="32" y="50" text-anchor="middle" font-size="32" font-weight="300" fill="#17111f">31</text>'],
music:['음악','#d9628c','0',`<path ${W} d="M25 17l24-6v30a7 7 0 1 1-4-6V21l-16 4v22a7 7 0 1 1-4-6z"/>`],
internet:['인터넷','#4f6bd8','#3451d1','<circle cx="32" cy="32" r="18" fill="#fff"/><path fill="#ff5c7a" d="M43 21L36 36l-8-8z"/><path fill="#3451d1" d="M21 43l7-15 8 8z"/>'],
diary:['일기장','#4a3a66','#35183f','<path fill="#f4e9d8" d="M17 12h32v40H17z"/><path fill="#d94f70" d="M38 12h7v22l-3.5-4-3.5 4z"/><path stroke="#b89ac4" stroke-width="5" d="M17 12v40"/>']};
const icon=k=>{const a=APP[k];return`<svg viewBox="0 0 64 64"><path fill="${a[1]}" d="M0 0h64v64H0z"/>${a[3]}</svg>`};
const apps=ks=>ks.map(k=>`<button class="app" data-go="${k}">${icon(k)}${APP[k][0]}</button>`).join('');
const btn=(a,html,v='',c='',label='')=>`<button type="button" class="${c}" data-a="${a}" data-v="${v}" ${label!==''?`aria-label="${label}"`:''}>${html}</button>`;
const go=(to,html,c='',label='')=>`<button class="${c}" data-go="${to}" ${label?`aria-label="${label}"`:''}>${html}</button>`;
const ph=(f,label,c='')=>`<span class="ph ${c}">${label}<img src="${IMG+f}" alt="" draggable="false" onerror="if(this.src.endsWith('.jpg'))this.src=this.src.slice(0,-3)+'jpeg';else this.remove()"></span>`;
const av=name=>ph('profile/default.png',name[0],'av');
const head=(title,right='',back=false)=>`<div class="head">${back?btn('back',ic('back')):''}<h1>${title}</h1>${right}</div>`;
const tabs=(list,cur)=>`<div class="tabbar">${list.map(([to,i,t])=>go(to,ic(i)+t,to===cur?'on':'')).join('')}</div>`;
const tag=t=>`<i class="tag g${t}">${t}급</i>`;
const row=(to,left,title,sub,right='')=>go(to,`${left}<span class="t"><b>${title}</b><small>${sub}</small></span>${right}`,'row');
const chips=(a,list,cur)=>`<div class="chips">${list.map(c=>btn(a,esc(c),esc(c),c===cur?'on':'')).join('')}</div>`;
const chatTabs=c=>tabs([['contacts','chat','채팅'],['contacts/calls','phone','통화']],c);
const pl={l:0,t:0,p:0,on:false},track=()=>LISTS[pl.l][2][pl.t],art=(i,c='')=>ph(`albums/0${i+1}.jpg`,LISTS[i][0],c);
const miniBar=()=>`<div class="mini">${go('music/now',art(pl.l,'av'))}<span style="flex:1">${track()}<br><small>${LISTS[pl.l][1]}</small></span>${btn('play',ic(pl.on?'pause':'play'))}${btn('skip',ic('next'),1)}</div>`;
let month=new Date(2026,11),day='2026-12-31',F={tier:'전체',memo:'전체'},timer,pin='',nav=[],recent=[];
const TY={live:['정기 방송','#a56bff'],sp:['특별 방송','#ff6fa8'],t1:['1급 전화','#ffd15c'],t2:['2급 전화','#4cc9f0'],etc:['개인 일정','#999']};
const acc=id=>S.accounts.find(a=>a.id===id);

const V={
'':()=>`<div class="home"><div class="wall">rabbit<img src="${IMG}wallpaper/rabbit.png" alt="" onerror="this.remove()"></div><div class="clock"></div><div class="date"></div><div class="apps top">${apps(['memo','calendar','diary'])}</div><div class="apps dock">${apps(['contacts','gallery','music','internet'])}</div></div>`,
contacts(a){const me=go('profile',ph('profile/yumeno.png','유메','av'),'','내 프로필');
if(a==='calls')return head('통화',me)+`<div class="body">${S.calls.map(c=>{const p=S.accounts.find(x=>x.name===c[0]);return row('chat/'+p.id,av(c[0]),`<span style="color:${c[3]==='부재중'?'#ff6b81':'inherit'}">${c[0]}</span>${tag(c[1])}`,`${c[4]} ${c[3]}`,`<small>${c[2]}</small>`)}).join('')}</div>`+chatTabs('contacts/calls');
return head('꿈결',me)+`<div class="body">${chips('tier',['전체','1급','2급','3급'],F.tier)}${S.accounts.filter(x=>F.tier==='전체'||F.tier===x.tier+'급').map(x=>{const m=x.msgs.at(-1);return row('chat/'+x.id,av(x.name),x.name+tag(x.tier),esc(m[1]),`<span><small>${m[3]||'오늘'}</small>${x.unread?`<b class="num">${x.unread}</b>`:''}</span>`)}).join('')}</div>`+chatTabs('contacts')},
profile:()=>head('',null||'',true)+`<div class="body" style="text-align:center">${ph('profile/yumeno.png','유메노','art')}<h2>유메노</h2><p>…왔어? 늦게까지 있을 거면, 내 방송 보고 가.</p><small>스트리머. ‘유메짱’이라고 불러줘.</small><div class="card" style="margin-top:20px;text-align:left">${[['정성 담은 통화·문자, 유사 연애, 요청 영상'],['통화·문자'],['문자']].map((t,i)=>`<div class="row">${tag(i+1)}<span>${t}</span></div>`).join('')}</div></div>`,
chat(id){const a=acc(id);a.unread=0;save();let d='';return head(a.name+tag(a.tier),a.tier<3?go('call/'+id,ic('phone'),'','전화'):'<small>문자 전용</small>',true)+`<div class="body">${a.msgs.map(m=>{const x=m[3]||'오늘',s=x!==d?`<div class="sep"><small>${d=x}</small></div>`:'';return s+`<div class="msg ${m[0]==='me'?'me':''}"><p>${esc(m[1])}</p><small>${m[2]}</small></div>`}).join('')}</div><form class="send" data-f="msg" data-id="${id}"><input name="t" placeholder="메시지 보내기" autocomplete="off" required><button class="round" aria-label="전송">${ic('send')}</button></form>`},
call(id){const a=acc(id);if(a.tier>2)return V.contacts();let n=-3;timer=setInterval(()=>{if(++n>=0)$('#cs').textContent=`${n/60|0}:${String(n%60).padStart(2,'0')}`},1000);return`<div class="full" style="align-items:center;justify-content:space-around;background:#17141c"><div style="text-align:center"><h1>${a.name}</h1><p id="cs">연결 중…</p></div>${ph('profile/default.png',a.name,'art av')}${btn('end',ic('phone'),id,'round" style="background:#ff3b5c;width:70px;height:70px','통화 종료')}</div>`},
gallery(a){if(a&&!isNaN(a)){const p=PHOTOS[a];return`<div class="full">${head(`<small>2026.${p[0]}</small>`,'',true)}<div class="stage" data-swipe="photo">${ph(`gallery/${String(+a+1).padStart(2,'0')}.jpg`,p[1]+' 사진')}</div><p style="text-align:center">${p[2]}</p><div class="bar">${btn('fav',ic('heart'),a,'','즐겨찾기')}<small>${S.favs.includes(a)?'즐겨찾는 사진':+a+1+' / '+PHOTOS.length}</small></div></div>`}
const thumbs=f=>`<div class="grid">${PHOTOS.map((p,i)=>[p,i]).filter(f).sort((a,b)=>b[0][0].localeCompare(a[0][0])).map(([p,i])=>go('gallery/'+i,ph(`gallery/${String(i+1).padStart(2,'0')}.jpg`,p[1]+'<br>'+p[0]),'',p[2])).join('')}</div>`;
let body;if(a==='albums')body=['일상','방송','장비','정산'].map(c=>`<h3>${c}</h3>${thumbs(([p])=>p[1]===c)}`).join('');else if(a==='fav')body=S.favs.length?thumbs(([,i])=>S.favs.includes(''+i)):'<small>하트를 누른 사진이 여기에 모여요.</small>';else body=thumbs(()=>true);
return head(a==='albums'?'앨범':a==='fav'?'즐겨찾기':'사진')+`<div class="body">${body}</div>`+tabs([['gallery','img','사진'],['gallery/albums','grid','앨범'],['gallery/fav','heart','즐겨찾기']],'gallery'+(a?'/'+a:''))},
memo(id){if(id==='new')return head('새 메모','',true)+`<form class="body" data-f="memo" style="display:flex;flex-direction:column;gap:10px"><input name="title" placeholder="제목" required><input name="cat" value="연락 멘트" aria-label="폴더" required><textarea name="body" placeholder="내용" style="flex:1;min-height:150px;resize:none" required></textarea><button class="round" style="width:100%;border-radius:14px">저장</button></form>`;
if(id){const m=S.memos.find(m=>m.id==id);if(!m)return V.memo();return head('',btn('delm',ic('trash'),id,'','삭제'),true)+`<article class="body"><h2>${esc(m.title)}</h2><small>${esc(m.cat)}</small><p style="white-space:pre-wrap;margin-top:18px;line-height:2">${esc(m.body)}</p></article>`}
return head('메모')+`<div class="body">${chips('memo',['전체',...new Set(S.memos.map(m=>m.cat))],F.memo)}${S.memos.filter(m=>F.memo==='전체'||m.cat===F.memo).map(m=>`<div class="card">${row('memo/'+m.id,'',esc(m.title),`<span class="one">${esc(m.body)}</span>${esc(m.cat)}`)}</div>`).join('')}</div>${go('memo/new',ic('plus'),'fab','새 메모')}`},
calendar(a){const y=month.getFullYear(),m=month.getMonth(),key=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
if(a==='new')return head('새 일정','',true)+`<form class="body" data-f="event" style="display:flex;flex-direction:column;gap:10px"><input name="title" placeholder="일정 제목" required><input type="date" name="date" value="${day}" required aria-label="날짜"><input type="time" name="time" value="22:00" required aria-label="시간"><select name="type" aria-label="종류">${Object.entries(TY).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select><input name="note" placeholder="메모"><button class="round" style="width:100%;border-radius:14px">저장</button></form>`;
let c=[...'일월화수목금토'].map(d=>`<small>${d}</small>`).join('')+'<span></span>'.repeat(month.getDay());for(let d=1;d<=new Date(y,m+1,0).getDate();d++)c+=btn('day',`<em>${d}</em><i>${S.events.filter(e=>e.date===key(d)).map(e=>`<b style="background:${TY[e.type][1]}"></b>`).join('')}</i>`,key(d),key(d)===day?'on':'',key(d));
return head(`${y}년 ${m+1}월`,btn('mon',ic('back'),-1,'','이전 달')+btn('mon','<span style="display:block;rotate:180deg">'+ic('back')+'</span>',1,'','다음 달'))+`<div class="body"><div class="cal">${c}</div><h3 style="margin:16px 0 8px">${+day.slice(5,7)}월 ${+day.slice(8)}일 일정</h3>${S.events.filter(e=>e.date===day).map(e=>`<details class="card" style="border-left:4px solid ${TY[e.type][1]}"><summary class="row"><span class="t"><b>${esc(e.title)}</b><small>${e.time}</small></span></summary><small>${TY[e.type][0]} · ${esc(e.note||'')}</small><div class="chips">${e.acc?go('chat/'+e.acc,'대화 열기')+go('memo/1','멘트 보기'):''}${btn('dele','삭제',e.id)}</div></details>`).join('')||'<small>일정 없음</small>'}</div>${go('calendar/new',ic('plus'),'fab','일정 추가')}`},
music(a){if(a==='now')return head('<small>'+LISTS[pl.l][1]+'</small>','',true)+`<div class="body" style="text-align:center">${art(pl.l,'art')}<h2>${track()}</h2><small>${LISTS[pl.l][0]}</small><input type="range" id="seek" max="180" value="${pl.p}" aria-label="재생 위치" style="margin-top:18px"><div class="bar">${btn('skip',ic('prev'),-1)}${btn('play',ic(pl.on?'pause':'play'),'','round')}${btn('skip',ic('next'),1)}</div></div>`;
if(a)return head(LISTS[a][1],'',true)+`<div class="body">${art(+a,'art')}${LISTS[a][2].map((t,i)=>btn('track',`${art(+a,'av')}<span class="t"><b>${t}</b><small>${LISTS[a][0]}</small></span>${ic('play')}`,a+':'+i,'row',t)).join('')}</div>`+miniBar();
const shelf=(t,cats)=>`<h3 style="margin:8px 0">${t}</h3><div class="shelf">${LISTS.map((l,i)=>cats.includes(l[0])?go('music/'+i,art(i)+l[1]):'').join('')}</div>`;return head('음악')+`<div class="body">${shelf('잠들기 전에',['ASMR'])}${shelf('좋아하는 목소리',['라디오'])}${shelf('방송이랑 음악',['음악'])}</div>`+miniBar()},
internet(a){let q='';try{q=decodeURIComponent(a||'')}catch{}const u=s=>'internet/'+encodeURIComponent(s),box=`<form class="gbox" data-f="search">${ic('search')}<input name="q" value="${esc(q)}" placeholder="검색 또는 URL 입력" autocomplete="off" required>${ic('mic')}</form>`;
if(q)return`<div class="head">${btn('back',ic('back'))}${box}</div><div class="gtabs"><b>전체</b><span>이미지</span><span>동영상</span><span>뉴스</span><span>지도</span></div><div class="body">${(RES[q]||[['검색',q,'‘'+q+'’ 관련 글을 모아봤어요.'],['새벽 게시판',q+' 후기','직접 해본 사람들의 이야기.'],['소리사전',q+' 기초','처음 알아볼 때 읽기 좋은 설명.']]).map(([d,t,x])=>`<div class="hit"><small><i>${esc(d[0])}</i>${esc(d)}</small><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div>`;
return`<div class="body google"><h1 class="logo">search<b>.</b></h1>${box}<div class="tiles">${FAVS.map(f=>go(u(f),`<b>${f[0]}</b>${f}`)).join('')}</div>${[...S.searches.map(s=>[s,'clock']),...S.recent.map(s=>[s,'search'])].map(([s,i])=>row(u(s),ic(i),esc(s),'')).join('')}</div>`},
diary:()=>head('일기장')+'<div class="body"><div class="card"><div class="row"><small>아직 작성한 일기가 없어요.</small></div></div></div>'};

const route=()=>location.hash.slice(1).split('/');
let last;function render(){clearInterval(timer);const[r,a]=route(),same=last===location.hash,y=$('#view .body')?.scrollTop;last=location.hash;$('#view').innerHTML=(V[r]||V[''])(a);const b=$('#view .body');if(b)b.scrollTop=r==='chat'?b.scrollHeight:same?y:0;bars();motion(r,a)}
const NOTES=[['contacts','꿈결','새벽별: 오늘 8시 통화, 잊지 않았지?'],['calendar','캘린더','20:00 1급 멤버십 전화, 22:00 연말 방송']];
const notes=()=>NOTES.map(n=>`<button class="note" data-go="${n[0]}"><small>${n[1]}</small><br>${n[2]}</button>`).join('');
function bars(){const d=new Date(),t=`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`,m={소리:'sound',진동:'vib',무음:'mute'}[S.mode];
$('.status').innerHTML=`<span><b>HIW</b><b>${t}</b>${S.alarm?ic('alarm'):''}</span><span>${ic(m)}${S.q.wifi===false?'':ic('wifi')}${ic('sig')}<i class="batt"></i></span>`;
document.querySelectorAll('.clock').forEach(e=>e.textContent=t);document.querySelectorAll('.date').forEach(e=>e.textContent=d.toLocaleDateString('ko-KR',{month:'long',day:'numeric',weekday:'long'}))}
function shade(open){const e=$('#shade');e.classList.toggle('open',open&&$('#lock').hidden);e.inert=!open;const q=(k,i,t,on)=>btn('q',`<i>${ic(i)}</i>${t}`,k,on?'on':'',t);
e.innerHTML=`<h2 class="date" style="text-align:left"></h2><div class="quick">${q('wifi','wifi','Wi-Fi',S.q.wifi!==false)}${q('bt','bt','블루투스',S.q.bt)}${q('mode',{소리:'sound',진동:'vib',무음:'mute'}[S.mode],S.mode,S.mode==='소리')}${q('alarm','alarm','알람',S.alarm)}${q('dnd','moon','방해금지',S.q.dnd)}${q('light','light','손전등',S.q.light)}</div><div class="vrow">${btn('vol','−',-1,'','음량 작게')}<span>음량</span>${btn('vol','+',1,'','음량 크게')}</div><input type="range" min="40" max="100" value="${S.bright||100}" id="bright" aria-label="밝기">${notes()}${btn('shade','▲ 닫기','','note')}`;bars()}
function lock(keypad){const e=$('#lock');e.hidden=false;e.classList.toggle('pad',!!keypad);$('#phone .nav').inert=$('#view').inert=true;e.innerHTML=keypad?`<p>암호 입력</p><div class="dots">${[0,1,2,3].map(i=>`<b class="${i<pin.length?'f':''}"></b>`).join('')}</div><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>btn('key',n,n,'',n)).join('')}<span></span>${btn('key',0,0,'','0')}${btn('key','⌫','del','','지우기')}</div>`:`<div class="date"></div><div class="clock"></div>${NOTES.map(n=>`<div class="note"><small>${n[1]}</small><br>${n[2]}</div>`).join('')}<div style="margin-top:auto">${btn('pad','위로 밀어서 잠금 해제')}</div>`;bars()}
function recents(show){const e=$('#recents');e.hidden=!show;if(show)e.innerHTML=(recent.length?`<div class="cards">${recent.map(k=>`<button class="task" data-go="${k}" data-swipe="task">${icon(k)}${APP[k][0]}</button>`).join('')}</div>${btn('clear','모두 닫기')}`:'<p style="text-align:center">최근에 연 앱이 없어요.</p>')}
function toast(t){const e=$('#toast');e.textContent=t;clearTimeout(toast.t);toast.t=setTimeout(()=>e.textContent='',1400)}
function skip(n){const l=LISTS[pl.l][2].length;pl.t=(pl.t+n+l)%l;pl.p=0}
const back=()=>{if(!$('#recents').hidden)recents(false);else if(location.hash){const to=nav.pop()??'';nav.skip=true;location.hash=to}};
const A={back,home:()=>{recents(false);location.hash=''},recents:()=>recents($('#recents').hidden),clear:()=>{recent=[];recents(true)},
shade:()=>shade(!$('#shade').classList.contains('open')),pad:()=>lock(true),lock:()=>{pin='';shade(false);recents(false);lock()},
key:v=>{pin=v==='del'?pin.slice(0,-1):pin+v;if(pin==='0203'){pin='';const e=$('#lock');e.animate([{},{opacity:0,transform:'scale(1.12)'}],220).onfinish=()=>{e.hidden=true;$('#view').inert=$('.nav').inert=false;zoom($('#view'),'scale(.86)')};return}const bad=pin.length===4;if(bad)pin='';lock(true);if(bad){toast('암호가 틀렸어요');$('.dots').animate([0,-14,14,-10,10,0].map(x=>({transform:`translateX(${x}px)`})),380)}},
vol:v=>setVol(S.volume+v*6),
q:k=>{if(k==='mode')S.mode={소리:'진동',진동:'무음',무음:'소리'}[S.mode];else if(k==='alarm')S.alarm=!S.alarm;else S.q[k]=k==='wifi'?S.q.wifi===false:!S.q[k];save();shade(true)},
tier:v=>F.tier=v,memo:v=>F.memo=v,day:v=>day=v,mon:v=>{month=new Date(month.getFullYear(),month.getMonth()+ +v);day=month.toLocaleDateString('sv')},
end:id=>{const a=acc(id),n=new Date();S.calls.unshift([a.name,a.tier,`${n.getMonth()+1}.${n.getDate()}`,$('#cs').textContent,'발신']);save();back()},
fav:i=>{S.favs=S.favs.includes(i)?S.favs.filter(x=>x!==i):[...S.favs,i];save()},
delm:id=>{S.memos=S.memos.filter(m=>m.id!=id);save();toast('메모를 삭제했어요');back()},dele:id=>{S.events=S.events.filter(e=>e.id!=id);save()},
play:()=>pl.on=!pl.on,skip:v=>skip(+v),track:v=>{const[l,t]=v.split(':');Object.assign(pl,{l:+l,t:+t,p:0,on:true});location.hash='music/now'},none:()=>{}};
const RERENDER=['tier','memo','day','mon','fav','dele','play','skip'];
let swiped=0;
document.addEventListener('click',e=>{if(Date.now()-swiped<300)return;const b=e.target.closest('[data-go],[data-a]');if(!b)return;const d=b.dataset;
if(d.go!=null){origin=[e.clientX,e.clientY];shade(false);recents(false);location.hash=d.go}else{if(d.a==='vol'&&e.detail)return;origin=[e.clientX,e.clientY];A[d.a](d.v);if(RERENDER.includes(d.a))render()}});
let s;document.addEventListener('pointerdown',e=>s=[e.clientX,e.clientY,e.target]);
document.addEventListener('pointerup',e=>{if(!s)return;const dx=e.clientX-s[0],dy=e.clientY-s[1],t=s[2];s=null;if(Math.max(Math.abs(dx),Math.abs(dy))<40)return;const up=dy<-40,z=q=>t.closest(q);
if(z('#lock,.status,#shade'))return;
if(z('[data-swipe=task]')&&up){recent=recent.filter(k=>k!==z('[data-go]').dataset.go);recents(true)}
else if(z('.nav')&&up){dy<-110?recents(true):A.home()}
else if(z('[data-swipe=photo]')){const n=PHOTOS.length;location.replace('#gallery/'+(+route()[1]+(dx<0?1:n-1))%n)}else return;swiped=Date.now()});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f)),k=f.dataset.f;
if(k==='msg'){if(!d.t.trim())return;acc(f.dataset.id).msgs.push(['me',d.t.trim(),new Date().toTimeString().slice(0,5)]);save();render();$('#view input').focus()}
if(k==='memo'){S.memos.unshift({id:Date.now(),...d});save();back()}
if(k==='event'){S.events.push({id:Date.now(),...d});day=d.date;month=new Date(+day.slice(0,4),day.slice(5,7)-1);save();back()}
if(k==='search'){S.searches=[d.q,...S.searches.filter(x=>x!==d.q)].slice(0,20);save();location.hash='internet/'+encodeURIComponent(d.q)}});
document.addEventListener('input',e=>{if(e.target.id==='seek')pl.p=+e.target.value;if(e.target.id==='bright'){S.bright=e.target.value;$('#phone').style.filter=`brightness(${S.bright}%)`;save()}});
addEventListener('hashchange',e=>{const old=new URL(e.oldURL).hash.slice(1);if(nav.skip)nav.skip=false;else nav.push(old);const r=route()[0];if(APP[r])recent=[r,...recent.filter(k=>k!==r)];render()});
setInterval(()=>{bars();if(pl.on){if(++pl.p>=180){skip(1);if(route()[0]==='music')render()}else if($('#seek'))$('#seek').value=pl.p}},1000);
$('.nav').innerHTML=btn('recents',ic('sig').replace(P.sig,'M7 5v14M12 5v14M17 5v14'),'','','최근 앱')+btn('home',ic('sig').replace(P.sig,'M8 5h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3'),'','','홈')+btn('back',ic('back'),'','','뒤로');
/* 화면 전환 */
let origin,prev=['',''];
function zoom(el,from){el.animate([{transform:from,opacity:0},{transform:'none',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'})}
function motion(r,a=''){const[pr,pa]=prev;prev=[r,a];const v=$('#view');if(r===pr&&a===pa)return;const box=v.getBoundingClientRect();v.style.transformOrigin=origin&&!pr?`${origin[0]-box.left}px ${origin[1]-box.top}px`:'center';zoom(v,!r?'scale(1.12)':r!==pr?'scale(.45)':a?'translateX(40px)':'translateX(-40px)')}
const end=A.end;A.end=id=>{$('#view .full').animate([{},{opacity:0,transform:'scale(.85)'}],{duration:260,fill:'forwards'}).onfinish=()=>end(id)};
/* 전원 버튼: 화면 끄기/켜기 */
const off=document.createElement('div');off.id='off';$('#phone').append(off);const relock=A.lock;
A.lock=()=>{if(off.classList.toggle('on'))setTimeout(relock,300)};off.onclick=()=>off.classList.remove('on');
/* 손가락을 따라오는 잠금 해제·알림창 */
let pull;
document.addEventListener('pointerdown',e=>{const t=e.target,locked=!$('#lock').hidden;if(t.closest('input'))return;let el,mode;
if(locked&&t.closest('#lock,.status')){if($('#lock').classList.contains('pad'))return;el=$('#lock');mode='lock'}else if(t.closest('.status,#shade')){el=$('#shade');mode=el.classList.contains('open')?'close':'open';if(mode==='open')shade(false)}else return;
pull={el,mode,y:e.clientY,t:Date.now(),d:0}});
document.addEventListener('pointermove',e=>{if(!pull)return;const d=e.clientY-pull.y;if(!pull.on&&Math.abs(d)<5)return;pull.on=true;pull.d=d;const{el,mode}=pull;el.style.transition='none';el.style.transform=`translateY(${Math.min(0,mode==='open'?d-el.offsetHeight:d)}px)`});
function release(){if(!pull)return;const{el,mode,d,on,t}=pull;pull=null;if(!on)return;swiped=Date.now();const v=d/(swiped-t||1),dir=mode==='open'?1:-1,ok=d*dir>el.offsetHeight*.25||v*dir>.4,from=el.style.transform;el.style.transition=el.style.transform='';
if(mode==='lock'){if(ok)el.animate([{transform:from},{transform:'translateY(-100%)'}],180).onfinish=()=>{lock(true);zoom(el,'translateY(30px)')};else el.animate([{transform:from},{transform:'none'}],220)}
else{const open=mode==='open'?ok:!ok;el.classList.toggle('open',open);el.inert=!open;el.animate([{transform:from},{transform:open?'none':'translateY(-102%)'}],{duration:220,easing:'ease-out'})}}
document.addEventListener('pointerup',release);document.addEventListener('pointercancel',release);
history.replaceState(null,'',location.pathname);render();shade(false);lock();

S.volume??=60;document.querySelector('#phone').insertAdjacentHTML('beforeend',`<div id="vol"><i></i>${ic('sound')}</div>`);
const hud=$('#vol');let hold,hide,drag;
function setVol(v){S.volume=Math.max(0,Math.min(100,v));save();hud.firstChild.style.height=S.volume+'%';hud.classList.add('on');clearTimeout(hide);hide=setTimeout(()=>hud.classList.remove('on'),1600)}
const stop=()=>{clearInterval(hold);clearTimeout(hold);drag=null};
const level=e=>{const r=hud.getBoundingClientRect();setVol(Math.round((r.bottom-e.clientY)/r.height*100))};
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a=vol]');stop();
if(b){const step=+b.dataset.v;setVol(S.volume+step*6);hold=setTimeout(()=>hold=setInterval(()=>setVol(S.volume+step*2),35),300)}
else if(e.target.closest('#vol')){drag='vol';s=null;level(e)}
else if(e.pointerType==='mouse'){const x=e.target.closest('.shelf,.chips,.cards');if(x)drag={x,from:x.scrollLeft+e.clientX}}});
document.addEventListener('pointermove',e=>{if(drag==='vol')level(e);else if(drag){const to=drag.from-e.clientX;if(Math.abs(to-drag.x.scrollLeft)>3){drag.x.scrollLeft=to;swiped=Date.now()}}});
['pointerup','pointercancel','blur'].forEach(n=>addEventListener(n,stop));
document.addEventListener('dragstart',e=>e.preventDefault());
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});
/* 일기장 (읽기 전용) */
V.diary=i=>{const d=DIARY[i];if(d)return head('','',true)+`<article class="body"><small>2026.${d[0]} · ${d[1]}</small><h2 style="margin:6px 0 18px">${d[2]}</h2><p style="white-space:pre-wrap;line-height:2.1">${esc(d[3])}</p></article>`;
return head('일기장')+`<div class="body">${DIARY.map((d,i)=>`<div class="card">${row('diary/'+i,`<span style="text-align:center;width:40px"><b style="font-size:22px;color:#b7a3f5">${d[0].slice(3)}</b><br><small>12월</small></span>`,d[2],`<span class="one">${esc(d[3])}</span>${d[1]}`)}</div>`).join('')}</div>`};
