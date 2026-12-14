'use strict';
/* ===== Biệt đội Công nghệ – app học Công nghệ 4 (tĩnh, lưu tiến độ bằng localStorage) ===== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='cn4_v1';
const GOAL=100;               // số xương để mở "áo choàng siêu anh hùng"
let EXAM_MIN=+(localStorage.getItem('cn4_min')||25); // đồng hồ làm đề: 25 hoặc 35 phút
const EXAM_N=20;              // số câu của đề
const DOG_IMG='assets/cun-bi.jpg';

/* ---------- Lưu trữ ---------- */
let DB=load();
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&Array.isArray(d.learners))return d}catch(e){}return{learners:[],cur:null,voice:true,pin:null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
function newLearner(name){return{id:Date.now().toString(36)+Math.random().toString(36).slice(2,5),name,cap:CAP_COLORS[0],scarf:SCARF_COLORS[0],bones:0,prog:{},exams:[],secs:0,lsecs:{},wrong:{},ok:{},created:Date.now()}}
const L=()=>DB.learners.find(l=>l.id===DB.cur)||null;
function lp(n){const l=L();if(!l.prog[n])l.prog[n]={theory:false,pr:null,tries:0};return l.prog[n]}
const lesson=n=>LESSONS.find(x=>x.id===+n);
const hashPin=p=>btoa(unescape(encodeURIComponent('cn4|'+p)));

/* ---------- Giọng đọc (giọng có sẵn trên máy, ưu tiên vi-VN) ---------- */
const V={ok:'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined',voice:null};
function pickVoice(){if(!V.ok)return;const vs=speechSynthesis.getVoices();V.voice=vs.find(v=>/^vi[-_]/i.test(v.lang))||vs.find(v=>/^vi/i.test(v.lang))||null}
if(V.ok){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
function spoken(t){
  return String(t)
   .replace(/CO₂/g,'các bon đi ô xít').replace(/O₂/g,'ô xi')
   .replace(/carbon dioxide/gi,'các bon đi ô xít').replace(/oxygen/gi,'ô xi').replace(/\boxi\b/gi,'ô xi')
   .replace(/\b8-3\b/g,'tám tháng ba').replace(/\b20-11\b/g,'hai mươi tháng mười một')
   .replace(/(\d+(?:,\d+)?)\s*[–-]\s*(\d+(?:,\d+)?)\s*(cm|m)\b/g,(m,a,b,u)=>a+' đến '+b+' '+(u==='cm'?'xăng ti mét':'mét'))
   .replace(/(\d+(?:,\d+)?)\s*cm\b/g,'$1 xăng ti mét').replace(/(\d+(?:,\d+)?)\s*m\b/g,'$1 mét')
   .replace(/(\d)\s*[–-]\s*(\d)/g,'$1 đến $2')
   .replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').replace(/[+→]/g,' ').replace(/\s+/g,' ').trim();
}
function stopSpeak(){if(V.ok)try{speechSynthesis.cancel()}catch(e){}}
function say(text,force){
  if(!V.ok||(!DB.voice&&!force))return;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(spoken(text));u.lang='vi-VN';if(V.voice)u.voice=V.voice;u.rate=.9;u.pitch=1.12;speechSynthesis.speak(u)}catch(e){}
}
function toggleVoice(){DB.voice=!DB.voice;save();if(!DB.voice)stopSpeak();else say('Giọng đọc đã bật.');syncVoiceBtns()}
function voiceBtn(){return `<button class="chip ${DB.voice?'':'off'}" data-a="voice" aria-label="Bật hoặc tắt giọng đọc">${DB.voice?'🔊 Giọng đọc: bật':'🔇 Giọng đọc: tắt'}</button>`}
function syncVoiceBtns(){document.querySelectorAll('[data-a=voice]').forEach(b=>{b.className='chip '+(DB.voice?'':'off');b.textContent=DB.voice?'🔊 Giọng đọc: bật':'🔇 Giọng đọc: tắt'})}

/* ---------- Cún Bi: dùng nguyên ảnh gốc, chỉ đặt mũ và khăn (SVG) lên trên ---------- */
// Toạ độ theo ảnh gốc "Cún Bi.jpg": vùng đầu cún nằm ở x 30–265, y 350–590
function mix(h,t){const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const f=c=>Math.round(c+(t<0?c*t:(255-c)*t));return'#'+[f(r),f(g),f(b)].map(c=>c.toString(16).padStart(2,'0')).join('')}
function gear(cx,cy,ro,ri,n){let d='';for(let i=0;i<n;i++){const a=i*2*Math.PI/n,s=Math.PI/n,p=[[ri,a-s*.5],[ro,a-s*.3],[ro,a+s*.3],[ri,a+s*.5]];p.forEach(([r,t],j)=>{d+=(i+j?'L':'M')+(cx+r*Math.cos(t)).toFixed(1)+','+(cy+r*Math.sin(t)).toFixed(1)})}return d+'Z'}
const GEAR=gear(117,31,13.5,9.5,8);
function dog(l,px,extra){
  const cap=(l&&l.cap)||CAP_COLORS[0],sc=(l&&l.scarf)||SCARF_COLORS[0];
  return `<div class="dogbox ${extra||''}" style="width:${px}px;height:${px*240/235}px"><svg viewBox="0 0 235 240" role="img" aria-label="Cún Bi">
  <image href="${DOG_IMG}" x="-30" y="-350" width="1438" height="988"/>
  <path d="M60,69C60,34 86,9 117,9C148,9 174,34 174,69Z" fill="${cap}"/>
  <path d="M117,9C86,9 60,34 60,69L74,69C76,40 94,16 117,9Z" fill="#fff" opacity=".13"/>
  <path d="M47,71Q117,55 187,71Q187,78 117,78Q47,78 47,71Z" fill="${mix(cap,-.22)}"/>
  <circle cx="117" cy="31" r="18" fill="#f6cc56"/>
  <path d="${GEAR}" fill="#1b2f54" fill-rule="evenodd"/><circle cx="117" cy="31" r="4.6" fill="#f6cc56"/>
  <path d="M75,156L159,156Q151,177 117,191Q83,177 75,156Z" fill="${sc}"/>
  <path d="M75,156L159,156L156,162Q117,172 78,162Z" fill="#000" opacity=".1"/>
  <circle cx="117" cy="186" r="12.5" fill="#f5c95e"/><circle cx="113" cy="182" r="3.5" fill="#fff" opacity=".5"/>
  </svg></div>`;
}

/* ---------- Tiện ích hiển thị ---------- */
const app=()=>$('#app');
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const fmtT=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const fmtDur=s=>{s=Math.round(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?`${h} giờ ${m} phút`:`${m} phút`};
const fmtD=t=>new Date(t).toLocaleString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
function lessonPct(n){const p=lp(n);return Math.round((p.theory?40:0)+(p.pr?p.pr.best*.6:0))}
function stars(n){const p=lp(n);const b=p.pr?p.pr.best:-1;return b>=90?3:b>=75?2:b>=50?1:0}
function badges(n){const p=lp(n);return(p.theory?1:0)+(p.pr?1:0)+(p.pr&&p.pr.best>=90?1:0)}
function doneLessons(){return LESSONS.filter(x=>{const p=lp(x.id);return p.theory&&p.pr}).length}
function addBones(n){const l=L();l.bones+=n;save()}
function modal(html){const m=$('#modal');m.innerHTML=`<div class="modalbg" data-a="mbg"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;const i=m.querySelector('input');if(i)setTimeout(()=>i.focus(),50)}
function closeModal(){$('#modal').innerHTML=''}
function topbar(opts={}){
  const l=L();
  return `<div class="top row">${opts.back?`<button class="chip" data-a="go" data-h="${opts.back}">← ${opts.backTxt||'Mục lục'}</button>`:''}
   <span class="sp"></span>${voiceBtn()}
   ${l?`<span class="chip" aria-label="Số xương">🦴 ${l.bones}</span><button class="chip" data-a="who">${dog(l,36)} ${esc(l.name)} ▾</button>`:''}
  </div>`;
}

/* ---------- Điều hướng ---------- */
let TH=null,PR=null,E=null,tick=null;
window.addEventListener('hashchange',render);
function go(h){if(location.hash.slice(1)===h)render();else location.hash=h}
function render(){
  stopSpeak();closeModal();
  if(tick&&!(E&&!E.done&&location.hash==='#lam-bai')){clearInterval(tick);tick=null}
  const h=location.hash.slice(1)||'home';
  if(!DB.learners.length||!L()){return DB.learners.length?pickWho():welcome()}
  let m;
  if(h==='home')home();
  else if(m=h.match(/^bai(\d)-ly-thuyet$/)){lesson(m[1])?theory(+m[1]):home()}
  else if(m=h.match(/^bai(\d)-luyen-tap$/)){if(lesson(m[1])){if(!PR||PR.n!==+m[1]||PR.done)PR=null;practice(+m[1])}else home()}
  else if(h==='on-tap')examHome();
  else if(h==='lam-bai')E&&!E.done?examRun():E&&E.done?examResult():examHome();
  else if(h==='on-tap-noi-dung')examContent();
  else if(h==='on-tap-sai')PR&&PR.review?practice(0):examHome();
  else if(h==='on-tap-cau-hoi')examOpen();
  else if(h==='cun-bi')customize();
  else if(h==='bo-me')parentGate();
  else home();
  window.scrollTo(0,0);
}

/* ---------- Chào mừng & người học ---------- */
function welcome(){
  app().innerHTML=`<div class="top row"><span class="sp"></span>${voiceBtn()}</div>
  <div style="max-width:620px;margin:20px auto;text-align:center">
   <h1 class="title">Biệt đội Công nghệ</h1><p class="sub">Công nghệ lớp 4 · Kết nối tri thức</p>
   <div style="display:flex;justify-content:center;margin:20px 0">${dog(null,200)}</div>
   <div class="bubble" style="justify-content:center;text-align:center;margin:0 0 18px"><span>Chào bạn! Mình là Cún Bi. Bạn tên là gì nhỉ?</span><button class="say" data-a="say" data-t="Chào bạn! Mình là Cún Bi. Bạn tên là gì nhỉ?" aria-label="Nghe">🔊</button></div>
   <input id="nm" class="txt" placeholder="Nhập tên của bạn" maxlength="20" autocomplete="off" style="text-align:center">
   <p style="margin:18px 0"><button class="btn" data-a="addlearner">Bắt đầu học thôi! 🚀</button></p></div>`;
}
function pickWho(){
  modal(`<h2>Ai đang học nào?</h2>${DB.learners.map(l=>`<button class="lrow" data-a="pickl" data-id="${l.id}">${dog(l,56)}<span>${esc(l.name)}<br><small style="color:var(--mut)">🦴 ${l.bones} xương</small></span></button>`).join('')}
   <p><button class="btn alt" data-a="newl">➕ Thêm bạn học mới</button></p>`);
}
function whoModal(){
  const c=DB.cur;
  modal(`<h2>Chọn bạn học</h2>${DB.learners.map(l=>`<button class="lrow ${l.id===c?'on':''}" data-a="pickl" data-id="${l.id}">${dog(l,56)}<span>${esc(l.name)}<br><small style="color:var(--mut)">🦴 ${l.bones} xương</small></span></button>`).join('')}
   <p><button class="btn alt" data-a="newl">➕ Thêm bạn học mới</button> <button class="btn alt" data-a="mclose">Đóng</button></p>`);
}
function newLearnerModal(){
  modal(`<h2>Thêm bạn học mới</h2><p>Tên của bạn là gì?</p><input id="nm2" class="txt" maxlength="20" placeholder="Nhập tên" autocomplete="off"><p><button class="btn" data-a="addlearner2">Thêm</button> <button class="btn alt" data-a="mclose">Huỷ</button></p>`);
}
function addLearner(name){
  name=(name||'').trim();if(!name)return false;
  const l=newLearner(name);DB.learners.push(l);DB.cur=l.id;save();return true;
}

/* ---------- Mục lục ---------- */
function home(){
  const l=L(),left=Math.max(0,GOAL-l.bones),pct=Math.min(100,Math.round(l.bones/GOAL*100));
  const msgT=left?`Chào ${l.name}! Hôm nay mình học bài nào nhỉ?`:`Chào ${l.name}! Bạn giỏi quá, Cún đã có áo choàng siêu anh hùng rồi!`;
  const lessonCards=LESSONS.map(x=>{
    const p=lp(x.id),pc=lessonPct(x.id);
    const st=!p.theory&&!p.pr?'Chưa học':`Đã học ${pc}%`;
    return `<div class="lcard" style="--c:${x.color};--bg2:${x.bg}" data-a="go" data-h="bai${x.id}-ly-thuyet" role="button" tabindex="0">
      <div class="top2"><div><span class="pill">Bài ${x.id}</span>${x.extra?' <span class="pill" style="background:#9a8f78">Ngoài đề cương</span>':''}<h3>${x.short}</h3></div><div class="art">${x.emoji}</div></div>
      <div class="bar"><i style="width:${pc}%"></i></div>
      <div class="meta"><span>${st} · ~${x.min} phút</span><span>${stars(x.id)} sao · ${badges(x.id)}/3 huy hiệu</span></div>
      <div class="go"><span data-a="go" data-h="bai${x.id}-ly-thuyet">📖 Lý thuyết</span><span data-a="go" data-h="bai${x.id}-luyen-tap">✏️ Luyện tập</span></div></div>`}).join('');
  const last=l.exams[l.exams.length-1];
  app().innerHTML=`<div class="top row"><span class="sp"></span>${voiceBtn()}<span class="chip">🦴 ${l.bones}</span><button class="chip" data-a="who">${esc(l.name)} ▾</button></div>
  <h1 class="title">Biệt đội Công nghệ</h1>
  <p class="sub">Công nghệ lớp 4 · Kết nối tri thức · ${doneLessons()}/${LESSONS.length} bài đã làm</p>
  <div class="bubbleRow">${dog(l,150)}<div class="bubble"><span>${esc(msgT)}</span><button class="say" data-a="say" data-t="${esc(msgT)}" aria-label="Nghe">🔊</button></div></div>
  <div class="panel"><div style="font-size:21px;font-weight:700;margin-bottom:10px">${left?`Còn ${left} xương 🦴 nữa là Cún có áo choàng siêu anh hùng!`:'🦸 Cún đã có áo choàng siêu anh hùng! Cảm ơn bạn nhé!'}</div><div class="bar"><i style="width:${pct}%"></i></div></div>
  <div class="row" style="margin:6px 0"><button class="btn alt sm" data-a="go" data-h="cun-bi">🎨 Đổi mũ & khăn của Cún</button><button class="btn alt sm" data-a="go" data-h="bo-me">👨‍👩‍👧 Khu vực bố mẹ</button></div>
  <h2 class="chap">Chủ đề 1. Hoa, cây cảnh quanh em</h2>
  <div class="grid">${lessonCards}</div>
  <h2 class="chap">Ôn tập học kì I</h2>
  <div class="grid"><div class="lcard exam" data-a="go" data-h="on-tap" role="button" tabindex="0"><div class="top2"><div><span class="pill">Kiểm tra 25 – 35 phút</span><h3>Ôn tập học kì I (bài 1 – 5)</h3></div><div class="art">📝</div></div>
   <div class="bar"><i style="width:${last?last.score*10:0}%"></i></div><div class="meta"><span>${last?`Lần gần nhất: ${last.score}/10`:'Chưa làm'}</span></div><div class="meta"><span>Đề theo đề cương hoặc ngẫu nhiên</span></div></div></div>`;
}

/* ---------- Thanh chuyển Lý thuyết / Luyện tập ---------- */
function lessonBar(n,tab){
  const x=lesson(n);
  return topbar({back:'home'})+`<div class="lessonhead"><span class="pill" style="background:${x.color};font-size:20px;padding:4px 18px">Bài ${n}</span><h1 style="font-size:clamp(22px,3.6vw,32px);flex:1;min-width:200px">${x.title}</h1></div>
   <div class="seg" role="tablist"><button class="${tab==='t'?'on':''}" data-a="go" data-h="bai${n}-ly-thuyet">📖 Lý thuyết</button><button class="${tab==='p'?'on':''}" data-a="go" data-h="bai${n}-luyen-tap">✏️ Luyện tập</button></div>`;
}

/* ---------- Lý thuyết ---------- */
function theory(n,pg){
  const x=lesson(n);
  if(!TH||TH.n!==n)TH={n,i:0};
  if(pg!==undefined)TH.i=pg;
  const pgs=x.theory,i=TH.i,p=pgs[i],last=i===pgs.length-1;
  const read=p.h+'. '+p.pts.join('. ')+'. '+(p.tip?p.tip:'');
  app().innerHTML=lessonBar(n,'t')+`
  <div class="card" style="--c:${x.color};--bg2:${x.bg}"><div class="tpage"><div class="bigart">${p.e}</div><div>
   <h2>${p.h}</h2><ul>${p.pts.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${p.tip?`<div class="tip">💡 Mẹo nhớ: ${esc(p.tip)}</div>`:''}</div></div>
   ${last?`<div class="mnemo">🧠 <b>Tóm lại:</b> ${esc(x.mnemonic)}</div>`:''}</div>
  <div class="bubbleRow">${dog(L(),110)}<div class="bubble"><span>${esc(p.dog)}</span><button class="say" data-a="say" data-t="${esc(read)}" aria-label="Đọc trang này">🔊</button></div></div>
  <div class="dots">${pgs.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>
  <div class="nav"><button class="btn alt" data-a="tprev" ${i?'':'disabled'}>← Trước</button>
   <span class="hint" style="align-self:center">Trang ${i+1}/${pgs.length} · ~${x.min} phút</span>
   ${last?`<button class="btn ok" data-a="go" data-h="bai${n}-luyen-tap">Sang luyện tập ✏️</button>`:`<button class="btn" data-a="tnext">Tiếp →</button>`}</div>`;
  if(last&&!lp(n).theory){lp(n).theory=true;addBones(10);save()}
  window.scrollTo(0,0);
  if(DB.voice)say(read);
}

/* ---------- Câu hỏi (dùng chung cho luyện tập & đề thi) ---------- */
function initState(q){
  if(q.t==='mcq'||q.t==='tf')return{v:null};
  if(q.t==='multi')return{v:[]};
  if(q.t==='order'){let sh;do{sh=shuffle(q.items.map((_,i)=>i))}while(q.items.length>1&&sh.every((v,i)=>v===i));return{sh,seq:[]}}
  if(q.t==='match')return{rs:shuffle(q.pairs.map((_,i)=>i)),pairs:{},pend:null};
}
function answered(q,s){
  if(q.t==='mcq'||q.t==='tf')return s.v!==null;
  if(q.t==='multi')return s.v.length>0;
  if(q.t==='order')return s.seq.length===q.items.length;
  if(q.t==='match')return Object.keys(s.pairs).length===q.pairs.length;
}
function correct(q,s){
  if(q.t==='mcq')return s.v===q.a;
  if(q.t==='tf')return s.v===q.a;
  if(q.t==='multi')return s.v.length===q.a.length&&q.a.every(i=>s.v.includes(i));
  if(q.t==='order')return s.seq.length===q.items.length&&s.seq.every((v,k)=>v===k);
  if(q.t==='match')return q.pairs.every((_,i)=>s.pairs[i]===i);
}
function userAns(q,s){
  if(!answered(q,s)&&!(q.t==='multi'&&s.v.length)&&!(q.t==='order'&&s.seq.length)&&!(q.t==='match'&&Object.keys(s.pairs).length))return '(chưa trả lời)';
  if(q.t==='mcq')return q.o[s.v];
  if(q.t==='tf')return s.v?'ĐÚNG':'SAI';
  if(q.t==='multi')return s.v.slice().sort().map(i=>q.o[i]).join(' · ');
  if(q.t==='order')return s.seq.map((i,k)=>`${k+1}) ${q.items[i]}`).join('  ');
  if(q.t==='match')return Object.keys(s.pairs).map(k=>`${q.pairs[k][0]} → ${q.pairs[s.pairs[k]][1]}`).join('  ·  ');
}
function qById(id){const[n,i]=String(id).split(':'),x=lesson(n);return x&&x.practice[+i]?{...x.practice[+i],l:+n,id}:null}
function startReview(ids){
  const qs=ids.map(qById).filter(Boolean);
  if(!qs.length){modal('<h2>Không có câu sai nào 🎉</h2><p>Chưa có chi tiết câu sai để ôn lại.</p><p><button class="btn" data-a="mclose">Đóng</button></p>');return}
  PR={n:0,review:true,qs,st:qs.map(initState),i:0,locked:[],res:[],done:false};
  go('on-tap-sai');
}
function answerText(q){
  if(q.t==='mcq')return q.o[q.a];
  if(q.t==='tf')return q.a?'ĐÚNG':'SAI';
  if(q.t==='multi')return q.a.map(i=>q.o[i]).join(' · ');
  if(q.t==='order')return q.items.map((t,i)=>`${i+1}) ${t}`).join('  ');
  if(q.t==='match')return q.pairs.map(p=>`${p[0]} → ${p[1]}`).join('  ·  ');
}
const KEYS='ABCD';
function qBody(q,s,mode){
  // mode: 'live' (đang làm) | 'lock' (đã khoá, hiện đúng/sai)
  const lock=mode==='lock';
  if(q.t==='mcq')return `<div class="opts">${q.o.map((t,i)=>{let c=s.v===i?'sel':'';if(lock){if(i===q.a)c='right';else if(s.v===i)c='wrong'}return `<button class="opt ${c}" data-a="pick" data-v="${i}"><span class="k">${KEYS[i]}</span>${esc(t)}</button>`}).join('')}</div>`;
  if(q.t==='tf')return `<div class="opts tf">${[true,false].map(v=>{let c=s.v===v?'sel':'';if(lock){if(v===q.a)c='right';else if(s.v===v)c='wrong'}return `<button class="opt ${c}" data-a="pick" data-v="${v}">${v?'✅ Đúng':'❌ Sai'}</button>`}).join('')}</div>`;
  if(q.t==='multi')return `<div class="hint">Chọn tất cả đáp án đúng</div><div class="opts">${q.o.map((t,i)=>{const on=s.v.includes(i);let c=on?'sel':'';if(lock){const r=q.a.includes(i);if(r&&on)c='right';else if(r)c='miss';else if(on)c='wrong'}return `<button class="opt ${c}" data-a="mul" data-v="${i}"><span class="k">${on?'✓':''}</span>${esc(t)}</button>`}).join('')}</div>`;
  if(q.t==='order'){
    const rest=s.sh.filter(i=>!s.seq.includes(i));
    return `<div class="hint">Chạm vào từng ô theo đúng thứ tự (chạm lại ô đã chọn để bỏ ra)</div>
     <div class="slot">${s.seq.length?s.seq.map((i,k)=>`<button class="ch seq" data-a="odel" data-v="${k}"><b>${k+1}</b>${esc(q.items[i])}</button>`).join(''):'<span class="hint">Thứ tự của em sẽ hiện ở đây…</span>'}</div>
     <div class="chips">${rest.map(i=>`<button class="ch" data-a="oadd" data-v="${i}">${esc(q.items[i])}</button>`).join('')}</div>`;
  }
  if(q.t==='match'){
    return `<div class="hint">Chạm một ô bên trái, rồi chạm ô bên phải để nối cặp</div><div class="mt">
     <div class="chips" style="flex-direction:column;margin:0">${q.pairs.map((p,i)=>{const pi=s.pairs[i];let c=pi!==undefined?'p'+(i%4):'';if(s.pend===i)c+=' pend';if(lock&&pi!==undefined)c=pi===i?'right':'wrong';return `<button class="ch ${c}" data-a="ml" data-v="${i}">${esc(p[0])}</button>`}).join('')}</div>
     <div class="chips" style="flex-direction:column;margin:0">${s.rs.map(r=>{const li=Object.keys(s.pairs).find(k=>s.pairs[k]===r);let c=li!==undefined?'p'+(li%4):'';if(lock&&li!==undefined)c=(+li===r)?'right':'wrong';return `<button class="ch ${c}" data-a="mr" data-v="${r}">${esc(q.pairs[r][1])}</button>`}).join('')}</div></div>`;
  }
}
function fbLine(q,s,ok){return `<div class="${ok?'ans':'why'}" style="${ok?'':'background:#ffe9e4'}"><b>${ok?'✅ Chính xác!':'💡 Đáp án đúng:'}</b> ${ok?'':esc(answerText(q))}</div><div class="why">📖 ${esc(q.why)}</div>`}

/* thao tác chạm trên câu hỏi */
function qAct(set,i,a,v,s,q){
  if(a==='pick')s.v=(q.t==='tf'?v==='true':+v);
  else if(a==='mul'){v=+v;s.v=s.v.includes(v)?s.v.filter(x=>x!==v):s.v.concat(v)}
  else if(a==='oadd'){s.seq.push(+v)}
  else if(a==='odel'){s.seq.splice(+v,1)}
  else if(a==='ml'){s.pend=(s.pend===+v)?null:+v}
  else if(a==='mr'){v=+v;if(s.pend!==null){Object.keys(s.pairs).forEach(k=>{if(s.pairs[k]===v)delete s.pairs[k]});s.pairs[s.pend]=v;s.pend=null}else{const k=Object.keys(s.pairs).find(k=>s.pairs[k]===v);if(k!==undefined){s.pend=+k;delete s.pairs[k]}}}
}

/* ---------- Luyện tập ---------- */
function practice(n){
  const x=n?lesson(n):null;
  if(!PR||PR.n!==n){PR={n,qs:x.practice,st:x.practice.map(initState),i:0,locked:[],res:[],done:false};}
  if(PR.done)return practiceDone();
  const q=PR.qs[PR.i],s=PR.st[PR.i],lk=PR.locked[PR.i];
  const ok=lk?correct(q,s):false;
  app().innerHTML=(PR.review?topbar({back:'on-tap',backTxt:'Ôn tập'})+`<h1 class="title" style="font-size:clamp(26px,4vw,38px)">🔁 Ôn lại các câu sai</h1>`:lessonBar(n,'p'))+`
  <div class="prog">${PR.qs.map((_,k)=>`<i class="${PR.res[k]===true?'d':PR.res[k]===false?'x':k===PR.i?'c':''}"></i>`).join('')}</div>
  <div class="card" data-ctx="p" data-q="${PR.i}" id="qp">
   <div class="qtitle">${PR.review?`<span class="tag">Bài ${q.l}</span><br>`:''}<span class="qnum">Câu ${PR.i+1}/${PR.qs.length}</span>${esc(q.q)}</div>
   <div id="qb">${qBody(q,s,lk?'lock':'live')}</div>
   <div id="qf">${lk?`<div class="fb ${ok?'ok':'bad'}">${dog(L(),70)}<div>${ok?`<b>Giỏi quá! +1 🦴</b>`:`<b>Chưa đúng rồi, không sao!</b>`}<div>${esc(q.why)}</div>${ok?'':`<div style="margin-top:6px"><b>Đáp án:</b> ${esc(answerText(q))}</div>`}</div><button class="say chip" data-a="say" data-t="${esc((ok?'Giỏi quá! ':'Chưa đúng rồi. ')+q.why)}" style="flex:none">🔊</button></div>`:''}</div>
  </div>
  <div class="nav"><span></span>${lk?`<button class="btn ${PR.i===PR.qs.length-1?'ok':''}" data-a="pnext">${PR.i===PR.qs.length-1?'Xem kết quả 🎉':'Câu tiếp →'}</button>`:`<button class="btn" data-a="pcheck" ${answered(q,s)?'':'disabled'} id="chk">Kiểm tra</button>`}</div>`;
}
function practiceRefresh(){
  const q=PR.qs[PR.i],s=PR.st[PR.i];
  $('#qb').innerHTML=qBody(q,s,'live');
  const b=$('#chk');if(b)b.disabled=!answered(q,s);
}
function practiceCheck(){
  const q=PR.qs[PR.i],s=PR.st[PR.i];if(!answered(q,s))return;
  const ok=correct(q,s);PR.locked[PR.i]=true;PR.res[PR.i]=ok;
  const l=L(),id=PR.review?PR.qs[PR.i].id:`${PR.n}:${PR.i}`;
  if(ok&&!l.ok[id]){l.ok[id]=1;l.bones++}
  if(!ok){l.wrong[id]=(l.wrong[id]||0)+1}
  save();practice(PR.n);
  say((ok?'Giỏi quá! ':'Chưa đúng rồi. ')+q.why);
}
function practiceDone(){
  if(PR.review){
    const tot=PR.qs.length,c=PR.res.filter(Boolean).length,bad=[...new Set(PR.qs.filter((q,i)=>!PR.res[i]).map(q=>q.l))].sort();
    const msg=c===tot?'Tuyệt vời! Em đã sửa được hết các câu sai!':'Em đã tiến bộ rồi! Còn vài câu cần ôn thêm nhé.';
    app().innerHTML=topbar({back:'on-tap',backTxt:'Ôn tập'})+`<div class="card" style="text-align:center"><div class="big">${c}/${tot}</div><p style="font-size:22px;font-weight:700">${msg}</p><div style="display:flex;justify-content:center">${dog(L(),130)}</div>
     ${bad.length?`<p style="font-weight:700">Còn sai ở: ${bad.map(n=>`<button class="btn sm alt" data-a="go" data-h="bai${n}-ly-thuyet">📖 Bài ${n}</button>`).join(' ')}</p>`:''}
     <div class="row" style="justify-content:center"><button class="btn alt" data-a="pretry">🔁 Làm lại</button><button class="btn pur" data-a="go" data-h="on-tap">Về Ôn tập</button></div></div>`;
    return say(msg);
  }
  const n=PR.n,x=lesson(n),tot=PR.qs.length,c=PR.res.filter(Boolean).length,pc=Math.round(c/tot*100);
  if(!PR.saved){PR.saved=true;const p=lp(n);p.tries++;if(!p.pr)p.pr={best:0,last:0};p.pr.last=pc;p.pr.best=Math.max(p.pr.best,pc);save()}
  const s=pc>=90?3:pc>=75?2:pc>=50?1:0;
  const msg=pc>=90?'Xuất sắc! Em đã nắm chắc bài rồi!':pc>=75?'Giỏi lắm! Ôn thêm một chút là hoàn hảo.':pc>=50?'Khá rồi! Em xem lại lý thuyết rồi làm lại nhé.':'Đừng buồn nhé, mình cùng xem lại bài học rồi thử lại!';
  app().innerHTML=lessonBar(n,'p')+`<div class="card" style="text-align:center"><div class="stars">${'⭐'.repeat(s)}${'☆'.repeat(3-s)}</div>
   <div class="big">${c}/${tot}</div><p style="font-size:22px;font-weight:700">${msg}</p><div style="display:flex;justify-content:center">${dog(L(),130)}</div>
   <div class="row" style="justify-content:center;margin-top:14px"><button class="btn alt" data-a="pretry">🔁 Làm lại</button><button class="btn alt" data-a="go" data-h="bai${n}-ly-thuyet">📖 Xem lại lý thuyết</button>
   ${n<LESSONS.length?`<button class="btn" data-a="go" data-h="bai${n+1}-ly-thuyet">Bài ${n+1} →</button>`:''}<button class="btn pur" data-a="go" data-h="home">Mục lục</button></div></div>`;
  say(msg);
}

/* ---------- Ôn tập cuối kì I ---------- */
function examBank(){return EXAM_LESSONS.flatMap(n=>lesson(n).practice.map((q,i)=>({...q,l:n,id:`${n}:${i}`})))}
function examFixed(){return EXAM_LESSONS.flatMap(n=>lesson(n).practice.slice(0,4).map((q,i)=>({...q,l:n,id:`${n}:${i}`})))}
function examHome(){
  const l=L();
  app().innerHTML=topbar({back:'home'})+`<h1 class="title" style="font-size:clamp(30px,5vw,44px)">📝 Ôn tập học kì I</h1><p class="sub">Công nghệ lớp 4 · Bài 1 – 5 · Đề 20 câu · 25 hoặc 35 phút</p>
  <div class="bubbleRow">${dog(l,120)}<div class="bubble"><span>Ôn kĩ nội dung chính rồi thử sức với đề kiểm tra nhé!</span><button class="say" data-a="say" data-t="Ôn kĩ nội dung chính rồi thử sức với đề kiểm tra nhé!">🔊</button></div></div>
  <div class="panel row"><b style="font-size:20px">⏱ Thời gian làm bài:</b><span class="seg"><button class="${EXAM_MIN===25?'on':''}" data-a="mins" data-v="25">25 phút</button><button class="${EXAM_MIN===35?'on':''}" data-a="mins" data-v="35">35 phút</button></span></div>
  <div class="grid">
   <button class="lcard exam" data-a="go" data-h="on-tap-noi-dung" style="--bg2:#fdf0c9"><div class="top2"><div><span class="pill" style="background:#c4953a">Đọc</span><h3>Nội dung ôn tập chính</h3></div><div class="art">📚</div></div><div class="meta"><span>Tóm tắt kiến thức bài 1 – 5 theo đề cương</span></div></button>
   <button class="lcard exam" data-a="go" data-h="on-tap-cau-hoi" style="--bg2:#d6efd9"><div class="top2"><div><span class="pill" style="background:#4a9a5b">Tự luyện</span><h3>Câu hỏi ôn tập</h3></div><div class="art">💬</div></div><div class="meta"><span>Câu hỏi tự luận trong đề cương, có đáp án gợi ý</span></div></button>
   <button class="lcard exam" data-a="startexam" data-m="dc" style="--bg2:#ebe3f7"><div class="top2"><div><span class="pill">Làm đề</span><h3>Đề theo đề cương</h3></div><div class="art">📝</div></div><div class="meta"><span>20 câu · mỗi bài 4 câu</span></div></button>
   <button class="lcard exam" data-a="startexam" data-m="rd" style="--bg2:#ebe3f7"><div class="top2"><div><span class="pill">Làm đề</span><h3>Đề ngẫu nhiên</h3></div><div class="art">🎲</div></div><div class="meta"><span>20 câu rút ngẫu nhiên từ ngân hàng câu hỏi</span></div></button></div>
  ${progressHTML(l,false)}`;
}
function examContent(){
  app().innerHTML=topbar({back:'on-tap',backTxt:'Ôn tập'})+`<h1 class="title" style="font-size:clamp(28px,5vw,40px)">📚 Nội dung ôn tập chính</h1><p class="sub">Theo đề cương cuối học kì I – bài 1 đến bài 5</p>`+
   EXAM_LESSONS.map(n=>{const x=lesson(n);return `<details class="open" ${n===1?'open':''}><summary style="color:${x.color}">${x.emoji} Bài ${n}: ${x.short}</summary><div class="a">${x.theory.map(p=>`<p><b>${p.h}</b></p><ul>${p.pts.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`).join('')}<div class="mnemo">🧠 ${esc(x.mnemonic)}</div><p><button class="btn sm" data-a="go" data-h="bai${n}-ly-thuyet">📖 Học bài này</button> <button class="chip" data-a="say" data-t="${esc(x.theory.map(p=>p.h+'. '+p.pts.join('. ')).join(' '))}">🔊 Nghe cả bài</button></p></div></details>`}).join('');
}
function examOpen(){
  app().innerHTML=topbar({back:'on-tap',backTxt:'Ôn tập'})+`<h1 class="title" style="font-size:clamp(28px,5vw,40px)">💬 Câu hỏi ôn tập</h1><p class="sub">Tự trả lời trước, rồi chạm vào để xem đáp án gợi ý nhé!</p>`+
   OPEN_QS.map((o,i)=>`<details class="open"><summary>Bài ${o.l} · Câu ${i+1}. ${esc(o.q)}</summary><div class="a"><div class="ans"><b>Trả lời:</b> ${esc(o.a)}</div><p><button class="chip" data-a="say" data-t="${esc(o.a)}">🔊 Nghe đáp án</button> <button class="btn sm alt" data-a="go" data-h="bai${o.l}-ly-thuyet">📖 Học lại bài ${o.l}</button></p></div></details>`).join('');
}
function startExam(mode){
  const qs=(mode==='dc'?examFixed():shuffle(examBank()).slice(0,EXAM_N));
  E={mode,qs,st:qs.map(initState),start:Date.now(),limit:EXAM_MIN*60,done:false,res:null};
  go('lam-bai');
}
function examRun(){
  const left=E.limit-Math.floor((Date.now()-E.start)/1000);
  const ans=E.qs.filter((q,i)=>answered(q,E.st[i])).length;
  app().innerHTML=`<div class="examtop"><button class="chip" data-a="quit">✕ Thoát</button><span class="timer ${left<=300?'low':''}" id="tm">⏱ ${fmtT(left)}</span><span class="chip" id="cnt">Đã làm ${ans}/${E.qs.length}</span><span class="sp"></span>${voiceBtn()}<button class="btn pur" data-a="submit">Nộp bài ✔</button></div>
   ${E.qs.map((q,i)=>`<div class="qcard" id="qe${i}" data-ctx="e" data-q="${i}"><div class="qtitle"><span class="qnum">Câu ${i+1}</span>${esc(q.q)}</div><div class="qb">${qBody(q,E.st[i],'live')}</div></div>`).join('')}
   <div style="text-align:center;margin:20px 0"><button class="btn pur" data-a="submit" style="font-size:22px;padding:16px 36px">Nộp bài ✔</button></div>`;
  if(tick)clearInterval(tick);
  tick=setInterval(()=>{
    if(!E||E.done){clearInterval(tick);tick=null;return}
    const r=E.limit-Math.floor((Date.now()-E.start)/1000),t=$('#tm');
    if(t){t.textContent='⏱ '+fmtT(r);t.classList.toggle('low',r<=300)}
    if(r<=0){clearInterval(tick);tick=null;submitExam(true)}
  },500);
}
function examRefresh(i){
  const c=document.querySelector(`#qe${i} .qb`);if(c)c.innerHTML=qBody(E.qs[i],E.st[i],'live');
  const k=$('#cnt');if(k)k.textContent=`Đã làm ${E.qs.filter((q,j)=>answered(q,E.st[j])).length}/${E.qs.length}`;
}
function submitConfirm(){
  const un=E.qs.length-E.qs.filter((q,i)=>answered(q,E.st[i])).length;
  modal(`<h2>Nộp bài?</h2><p>${un?`Em còn <b>${un}</b> câu chưa làm xong. `:'Em đã làm hết các câu. '}Nộp bài bây giờ nhé?</p><p><button class="btn pur" data-a="submitgo">Nộp bài</button> <button class="btn alt" data-a="mclose">Làm tiếp</button></p>`);
}
function submitExam(auto){
  if(!E||E.done)return;
  E.done=true;E.secs=Math.min(E.limit,Math.floor((Date.now()-E.start)/1000));
  const l=L();
  E.res=E.qs.map((q,i)=>correct(q,E.st[i]));
  const c=E.res.filter(Boolean).length;E.c=c;E.score=Math.round(c/E.qs.length*100)/10;E.auto=!!auto;
  const wrongL={},wrongQ=[];
  E.qs.forEach((q,i)=>{if(!E.res[i]){l.wrong[q.id]=(l.wrong[q.id]||0)+1;wrongL[q.l]=(wrongL[q.l]||0)+1;wrongQ.push({id:q.id,l:q.l,a:userAns(q,E.st[i])})}});
  l.exams.push({t:Date.now(),mode:E.mode,score:E.score,c,n:E.qs.length,secs:E.secs,min:E.limit/60,wrongL,wrongQ});
  l.bones+=c;if(E.score>=8)l.bones+=10;
  save();closeModal();
  if(location.hash==='#lam-bai')examResult();else go('lam-bai');
}
function examResult(){
  const sc=E.score,mood=sc>=9?'Tuyệt vời! Em là siêu sao Công nghệ!':sc>=8?'Giỏi lắm! Em làm bài rất tốt!':sc>=6.5?'Khá tốt! Ôn thêm các câu sai là hoàn hảo.':sc>=5?'Đạt rồi! Em xem lại các câu sai để nhớ kĩ hơn nhé.':'Cố gắng lên! Mình cùng ôn lại các bài rồi thử lại nhé.';
  const wl=[...new Set(E.qs.filter((q,i)=>!E.res[i]).map(q=>q.l))].sort();
  app().innerHTML=topbar({back:'on-tap',backTxt:'Ôn tập'})+`<div class="card" style="text-align:center"><div class="row" style="justify-content:center">${dog(L(),130)}<div><div class="big">${sc}<small style="font-size:.4em">/10</small></div><div style="font-size:20px;font-weight:700">Đúng ${E.c}/${E.qs.length} câu · ⏱ ${fmtT(E.secs)}${E.auto?' (hết giờ, bài đã tự nộp)':''}</div></div></div>
   <p style="font-size:22px;font-weight:700">${mood}</p>
   ${E.score>=8?'<p><span class="cape">🦴 +10 xương thưởng!</span></p>':''}
   ${wl.length?`<p style="font-weight:700">Cần củng cố: ${wl.map(n=>`<button class="btn sm alt" data-a="go" data-h="bai${n}-ly-thuyet">📖 Bài ${n}</button>`).join(' ')}</p>`:''}
   <div class="row" style="justify-content:center"><button class="btn" data-a="startexam" data-m="${E.mode}">🔁 Làm đề khác</button><button class="btn alt" data-a="go" data-h="on-tap">Ôn tập</button><button class="btn pur" data-a="go" data-h="home">Mục lục</button></div></div>
   <h2 class="chap">Xem lại bài làm</h2>`+
   E.qs.map((q,i)=>{const ok=E.res[i];return `<div class="qcard ${ok?'res-ok':'res-bad'}" id="qe${i}"><span class="tag">Bài ${q.l}</span> <span class="tag" style="background:${ok?'#e2f6e8':'#fde7e3'}">${ok?'✅ Đúng':answered(q,E.st[i])?'❌ Sai':'⚪ Chưa trả lời'}</span>
    <div class="qtitle"><span class="qnum">Câu ${i+1}</span>${esc(q.q)}</div>${qBody(q,E.st[i],'lock')}
    ${ok?`<div class="why">📖 ${esc(q.why)}</div>`:`<div class="ans"><b>Đáp án đúng:</b> ${esc(answerText(q))}</div><div class="why"><b>Hướng dẫn:</b> ${esc(q.why)}</div><p><button class="btn sm" data-a="go" data-h="bai${q.l}-ly-thuyet">📖 Học lại Bài ${q.l}</button> <button class="chip" data-a="say" data-t="${esc(q.why)}">🔊 Nghe</button></p>`}</div>`}).join('');
  window.scrollTo(0,0);say(mood);
}


/* ---------- Kết quả 15 lần làm đề gần nhất ---------- */
function progressHTML(l,parent){
  const ex=l.exams.slice(-15),n=ex.length;
  if(!n)return `<h2 class="chap">Kết quả 15 lần làm đề gần nhất</h2><div class="panel"><p class="hint">Chưa làm đề nào. Làm đề xong, kết quả sẽ hiện ở đây để xem tiến bộ.</p></div>`;
  const avg=a=>a.length?a.reduce((x,e)=>x+e.score,0)/a.length:0;
  let trend='';
  if(n>=4){const h=Math.floor(n/2),d=avg(ex.slice(h))-avg(ex.slice(0,h));trend=d>0.3?`📈 Tiến bộ: điểm trung bình các lần sau cao hơn các lần đầu ${d.toFixed(1)} điểm.`:d<-0.3?`📉 Các lần gần đây thấp hơn ${Math.abs(d).toFixed(1)} điểm, nên ôn lại các bài hay sai.`:'➡️ Điểm khá ổn định.'}
  const cnt={};ex.forEach(e=>Object.keys(e.wrongL||{}).forEach(k=>cnt[k]=(cnt[k]||0)+e.wrongL[k]));
  const weak=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
  return `<h2 class="chap">Kết quả ${n} lần làm đề gần nhất</h2><div class="panel">
   <div class="kpi"><div><b>${avg(ex).toFixed(1)}</b><span>điểm trung bình</span></div><div><b>${Math.max(...ex.map(e=>e.score))}</b><span>điểm cao nhất</span></div><div><b>${ex[n-1].score}</b><span>lần gần nhất</span></div></div>
   ${trend?`<p style="font-weight:700;font-size:19px">${trend}</p>`:''}
   <div style="display:flex;align-items:flex-end;gap:6px;height:150px;border-bottom:3px solid var(--line);padding-top:8px" role="img" aria-label="Biểu đồ điểm các lần làm đề">${ex.map(e=>`<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%"><small style="font-weight:800">${e.score}</small><div style="width:100%;max-width:44px;height:${Math.max(4,e.score*10)}%;border-radius:8px 8px 0 0;background:${e.score>=8?'var(--ok)':e.score>=5?'var(--gold)':'var(--bad)'}"></div></div>`).join('')}</div>
   <p class="hint">Cột xanh: từ 8 điểm · vàng: từ 5 điểm · đỏ: dưới 5 điểm (cũ → mới, từ trái sang phải)</p>
   ${weak.length?`<p style="font-weight:700">Bài hay sai nhất: ${weak.slice(0,3).map(([k,c])=>`<button class="btn sm alt" data-a="go" data-h="bai${k}-ly-thuyet">📖 Bài ${k} (sai ${c} câu)</button>`).join(' ')}</p>`:''}
   <div class="scroll"><table class="tbl"><tr><th>Lần</th><th>Ngày</th><th>Đề</th><th>Điểm</th><th>Đúng</th><th>Thời gian</th><th>Cần ôn</th></tr>${ex.map((e,k)=>({e,k})).reverse().map(({e,k})=>`<tr><td>${k+1}</td><td>${fmtD(e.t)}</td><td>${e.mode==='dc'?'Đề cương':'Ngẫu nhiên'}${e.min?' · '+e.min+'′':''}</td><td><b>${e.score}</b></td><td>${e.c}/${e.n}</td><td>${fmtT(e.secs)}</td><td>${Object.keys(e.wrongL||{}).map(x=>`<a href="#bai${x}-ly-thuyet" style="color:var(--blued);font-weight:800">Bài ${x}</a>`).join(', ')||'—'}</td></tr>`).join('')}</table></div>
   <h3 style="margin:18px 0 6px">Chi tiết các câu làm sai</h3>
   <p><button class="btn sm pur" data-a="review" data-v="all">🔁 Ôn lại tất cả câu sai (${n} lần gần nhất)</button></p>
   ${ex.map((e,k)=>({e,k})).reverse().map(({e,k})=>{const idx=l.exams.length-n+k,w=e.wrongQ;
     return `<details class="open"><summary>Lần ${k+1} · ${fmtD(e.t)} · <b>${e.score}</b> điểm · sai ${e.n-e.c} câu</summary><div class="a">${
      !w?'<p class="hint">Lần làm này chưa lưu chi tiết câu sai (làm trước khi app có tính năng này).</p>':!w.length?'<p>🎉 Làm đúng hết, không có câu sai!</p>':
      `<p><button class="btn sm pur" data-a="review" data-v="${idx}">🔁 Ôn lại ${w.length} câu sai này</button></p>`+w.map(x=>{const q=qById(x.id);return q?`<div class="qcard" style="margin:10px 0;box-shadow:none;border:3px solid var(--line)"><span class="tag">Bài ${x.l}</span><div class="qtitle" style="font-size:20px">${esc(q.q)}</div>
        <div class="why" style="background:#ffe9e4">❌ <b>Con chọn:</b> ${esc(x.a)}</div><div class="ans">✅ <b>Đáp án đúng:</b> ${esc(answerText(q))}</div><div class="why">📖 ${esc(q.why)}</div>
        <p><button class="btn sm" data-a="go" data-h="bai${x.l}-ly-thuyet">📖 Học lại Bài ${x.l}</button></p></div>`:''}).join('')}</div></details>`}).join('')}</div>`;
}

/* ---------- Tuỳ chỉnh mũ & khăn ---------- */
function customize(){
  const l=L();
  app().innerHTML=topbar({back:'home'})+`<h1 class="title" style="font-size:clamp(28px,5vw,40px)">🎨 Đổi mũ & khăn cho Cún Bi</h1>
  <div class="card"><div class="row" style="align-items:flex-start;justify-content:center;gap:30px"><div id="prev">${dog(l,230)}</div>
  <div style="flex:1;min-width:260px"><h3>Màu mũ bảo hộ ⚙️</h3><div class="sw">${CAP_COLORS.map(c=>`<button style="background:${c}" class="${l.cap===c?'on':''}" data-a="cap" data-c="${c}" aria-label="Màu mũ ${c}"></button>`).join('')}</div>
  <h3>Màu khăn quàng</h3><div class="sw">${SCARF_COLORS.map(c=>`<button style="background:${c}" class="${l.scarf===c?'on':''}" data-a="scarf" data-c="${c}" aria-label="Màu khăn ${c}"></button>`).join('')}</div>
  <p class="hint">Màu được lưu riêng cho từng bạn học.</p></div></div></div>`;
}

/* ---------- Khu vực bố mẹ ---------- */
let PARENT=false;
let QZ=null;
function parentGate(){
  if(PARENT)return parentDash();
  const a=11+Math.floor(Math.random()*18),b=3+Math.floor(Math.random()*7),mul=Math.random()<.5;
  QZ=mul?{t:`${a} × ${b}`,r:a*b}:{t:`${a*b+a} − ${a}`,r:a*b};
  modal(`<h2>Khu vực bố mẹ 🔒</h2><p>Để vào, hãy giải phép tính sau:</p><p style="font-size:40px;font-weight:800;text-align:center;margin:8px 0">${QZ.t} = ?</p><input id="pin1" class="txt pin" inputmode="numeric" maxlength="4" placeholder="Đáp số" autocomplete="off" style="letter-spacing:2px"><p id="pinerr" style="color:var(--bad);font-weight:700"></p><p><button class="btn" data-a="checkpin">Mở</button> <button class="btn alt" data-a="go" data-h="home">Huỷ</button></p>`);
}
function parentDash(){
  const lessonsRows=l=>LESSONS.map(x=>{const p=l.prog[x.id]||{};return `<tr><td>Bài ${x.id}: ${x.short}</td><td>${p.theory?'✅':'—'}</td><td>${p.pr?`${p.pr.best}% (lần cuối ${p.pr.last}%)`:'—'}</td><td>${p.tries||0}</td><td>${fmtDur((l.lsecs[x.id]||0))}</td></tr>`}).join('');
  const weak=l=>{const m={};Object.entries(l.wrong).forEach(([id,c])=>{m[id]=c});return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,c])=>{const[n,i]=id.split(':');const q=lesson(n)&&lesson(n).practice[+i];return q?`<li>Bài ${n}: ${esc(q.q)} <b>(sai ${c} lần)</b></li>`:''}).join('')};
  app().innerHTML=topbar({back:'home'})+`<h1 class="title" style="font-size:clamp(28px,5vw,40px)">👨‍👩‍👧 Khu vực bố mẹ</h1><p class="sub">Theo dõi tiến độ học của từng bạn</p>`+
  DB.learners.map(l=>{
    const done=LESSONS.filter(x=>l.prog[x.id]&&l.prog[x.id].theory&&l.prog[x.id].pr).length,ex=l.exams;
    const avg=ex.length?(ex.reduce((a,e)=>a+e.score,0)/ex.length).toFixed(1):'—';
    const w=weak(l);
    return `<div class="panel"><div class="row">${dog(l,64)}<h2 style="font-size:28px">${esc(l.name)}</h2><span class="sp"></span><button class="btn sm alt" data-a="resetl" data-id="${l.id}">Đặt lại tiến độ</button><button class="btn sm bad" data-a="dell" data-id="${l.id}">Xoá bạn học</button></div>
    <div class="kpi"><div><b>${done}/${LESSONS.length}</b><span>bài đã xong</span></div><div><b>${l.bones}</b><span>🦴 xương</span></div><div><b>${fmtDur(l.secs)}</b><span>tổng thời gian học</span></div><div><b>${ex.length}</b><span>lần làm đề</span></div><div><b>${avg}</b><span>điểm đề trung bình</span></div></div>
    <div class="scroll"><table class="tbl"><tr><th>Bài</th><th>Lý thuyết</th><th>Luyện tập (cao nhất)</th><th>Số lần</th><th>Thời gian</th></tr>${lessonsRows(l)}</table></div>
    ${progressHTML(l,true)}<h3 style="margin:16px 0 6px">Câu hay sai (nên ôn lại)</h3>${w?`<ul>${w}</ul>`:'<p class="hint">Chưa có dữ liệu.</p>'}</div>`}).join('')+
  `<div class="row"><button class="btn alt" data-a="lockp">🔒 Khoá lại</button><button class="btn" data-a="go" data-h="home">Về mục lục</button></div>
   <p class="note" style="margin-top:16px">Tiến độ được lưu ngay trên iPad (trong trình duyệt Safari). Nếu xoá dữ liệu trình duyệt thì tiến độ sẽ mất.</p>`;
}

/* ---------- Sự kiện ---------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b)return;
  const a=b.dataset.a,d=b.dataset;
  if(a==='mbg'){if(e.target===b&&L()&&DB.learners.length)closeModal();return}
  if(a==='go'){e.stopPropagation();return go(d.h)}
  if(a==='voice')return toggleVoice();
  if(a==='say')return say(d.t,true);
  if(a==='mclose')return closeModal();
  if(a==='who')return whoModal();
  if(a==='newl')return newLearnerModal();
  if(a==='pickl'){DB.cur=d.id;save();closeModal();return location.hash==='#home'||!location.hash?render():go('home')}
  if(a==='addlearner'){if(addLearner($('#nm').value)){go('home')}else $('#nm').focus();return}
  if(a==='addlearner2'){if(addLearner($('#nm2').value)){closeModal();location.hash==='#home'?render():go('home')}else $('#nm2').focus();return}
  if(a==='tprev')return theory(TH.n,TH.i-1);
  if(a==='tnext')return theory(TH.n,TH.i+1);
  if(a==='pcheck')return practiceCheck();
  if(a==='pnext'){if(PR.i<PR.qs.length-1){PR.i++;practice(PR.n)}else{PR.done=true;practice(PR.n)}return}
  if(a==='pretry'){if(PR.review)return startReview(PR.qs.map(q=>q.id));const n=PR.n;PR=null;practice(n);return}
  if(a==='review'){const ex=d.v==='all'?L().exams.slice(-15):[L().exams[+d.v]];return startReview([...new Set(ex.flatMap(e=>(e.wrongQ||[]).map(w=>w.id)))])}
  if(a==='startexam')return startExam(d.m);
  if(a==='mins'){EXAM_MIN=+d.v;try{localStorage.setItem('cn4_min',d.v)}catch(e){}return examHome()}
  if(a==='submit')return submitConfirm();
  if(a==='submitgo')return submitExam(false);
  if(a==='quit'){modal(`<h2>Thoát bài làm?</h2><p>Bài làm hiện tại sẽ không được lưu.</p><p><button class="btn bad" data-a="quitgo">Thoát</button> <button class="btn alt" data-a="mclose">Làm tiếp</button></p>`);return}
  if(a==='quitgo'){E=null;if(tick){clearInterval(tick);tick=null}closeModal();return go('on-tap')}
  if(a==='cap'){L().cap=d.c;save();return customize()}
  if(a==='scarf'){L().scarf=d.c;save();return customize()}
    if(a==='checkpin'){if(QZ&&+$('#pin1').value===QZ.r){PARENT=true;closeModal();parentDash()}else{parentGate();$('#pinerr').textContent='Chưa đúng, thử phép tính mới nhé.'}return}
  if(a==='lockp'){PARENT=false;return go('home')}
    if(a==='resetl'){modal(`<h2>Đặt lại tiến độ?</h2><p>Toàn bộ tiến độ, xương và điểm thi của bạn này sẽ bị xoá.</p><p><button class="btn bad" data-a="resetgo" data-id="${d.id}">Đặt lại</button> <button class="btn alt" data-a="mclose">Huỷ</button></p>`);return}
  if(a==='resetgo'){const l=DB.learners.find(x=>x.id===d.id);Object.assign(l,{bones:0,prog:{},exams:[],secs:0,lsecs:{},wrong:{},ok:{}});save();closeModal();return parentDash()}
  if(a==='dell'){modal(`<h2>Xoá bạn học?</h2><p>Không thể khôi phục lại sau khi xoá.</p><p><button class="btn bad" data-a="dellgo" data-id="${d.id}">Xoá</button> <button class="btn alt" data-a="mclose">Huỷ</button></p>`);return}
  if(a==='dellgo'){DB.learners=DB.learners.filter(x=>x.id!==d.id);if(DB.cur===d.id)DB.cur=DB.learners[0]?DB.learners[0].id:null;save();closeModal();return DB.learners.length?parentDash():go('home')}
  // thao tác trên câu hỏi
  const ctx=b.closest('[data-ctx]');
  if(ctx&&['pick','mul','oadd','odel','ml','mr'].includes(a)){
    const i=+ctx.dataset.q,isP=ctx.dataset.ctx==='p',set=isP?PR:E;
    if(isP&&set.locked[i])return;
    if(!isP&&E.done)return;
    qAct(set,i,a,d.v,set.st[i],set.qs[i]);
    isP?practiceRefresh():examRefresh(i);
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'){const t=e.target;if(t.id==='nm')document.querySelector('[data-a=addlearner]').click();else if(t.id==='nm2')document.querySelector('[data-a=addlearner2]').click();else if(t.id==='pin1'){const b=document.querySelector('[data-a=checkpin]');if(b)b.click()}else if(t.classList&&t.classList.contains('lcard'))t.click()}});

/* ---------- Đếm thời gian học (chỉ khi đang ở trong bài / đề) ---------- */
setInterval(()=>{
  const l=L();if(!l||document.hidden)return;
  const h=location.hash.slice(1),m=h.match(/^bai(\d)-(ly-thuyet|luyen-tap)$/);
  if(m){l.secs+=5;l.lsecs[m[1]]=(l.lsecs[m[1]]||0)+5;save()}
  else if(h==='lam-bai'||h==='on-tap-noi-dung'||h==='on-tap-cau-hoi'){l.secs+=5;save()}
},5000);

render();
