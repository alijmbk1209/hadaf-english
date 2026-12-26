// Shared by the subjects: lessons, practice, exams, mistakes, saving. Each subject sets CFG first.
{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const math=s=>s.replace(/_([A-Z]+)_/g,'<span class="ov">$1</span>').replace(/\{([^{}\/]+)\/([^{}]+)\}/g,'<span class="fr"><i>$1</i><i>$2</i></span>');
const F=s=>esc(s).replace(/`([^`]*)`/g,(_,x)=>`<bdi class="m">${math(x)}</bdi>`).replace(/\*([^*`]+)\*/g,'<b>$1</b>');
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* clarity pass: extra ideas keep their own keys, so saved answers still match */
for(const c of CH)for(const l of c.l)l.ideas.forEach((d,i)=>{d.k=i;const id=`${l.id}i${i}`;if(typeof EDIT!=='undefined'&&EDIT[id])d.p=EDIT[id];if(typeof QEDIT!=='undefined'&&QEDIT[id])d.q=QEDIT[id];d.z=EZ[id]});
ADD.forEach(([id,at,d],n)=>{const l=CH.flatMap(c=>c.l).find(l=>l.id===id);d.k='n'+n;l.ideas.splice(at,0,d)});
for(const c of CH)for(const l of c.l)l.ex.forEach((x,i)=>{x.f??=EXF[`${l.id}e${i}`]});
const U=CFG.unit||'الفصل';
const LES=CH.flatMap(c=>c.l.map(l=>({...l,ch:c}))),BY=Object.fromEntries(LES.map(l=>[l.id,l])),QS={};
LES.forEach(l=>{l.ideas.forEach(d=>QS[`${l.id}i${d.k}`]=[...d.q.slice(0,3),d.f]);l.bank.forEach((b,i)=>QS[`${l.id}b${i}`]=b)});

/* saved progress: this browser only */
let S={};const KEY=CFG.key;try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
const get=k=>S[k]?S[k][0]:0;
const pct=()=>Math.round(100*LES.reduce((a,l)=>a+(get('d:'+l.id)?1:get('s:'+l.id)?.4:0),0)/LES.length);
const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));localStorage.setItem('mw-pct-'+CFG.id,pct())}catch(e){}};
const put=(k,v)=>{if(get(k)===v)return;S[k]=[v,Date.now()];local()};
const wrongs=()=>Object.keys(S).filter(k=>k.startsWith('m:')&&S[k][0]&&QS[k.slice(2)]).sort((a,b)=>S[b][1]-S[a][1]).map(k=>k.slice(2));

/* one question: q=[ask, options (first is right), why, figure] */
function ask(el,q,key,done,last){const o=shuf(q[1]);el.insertAdjacentHTML('beforeend',`<div class="q">${last&&q[3]?FIG(q[3]):''}<p class="ask">${F(q[0])}</p><div class="opts">${o.map((x,i)=>`<button data-i="${i}">${F(x)}</button>`).join('')}</div></div>`);
 const b=el.lastElementChild;WID.mount(b);b.querySelector('.opts').onclick=e=>{const t=e.target.closest('button');if(!t||t.disabled)return;const ok=o[t.dataset.i]===q[1][0];
  b.querySelectorAll('.opts button').forEach((x,i)=>{x.disabled=true;if(o[i]===q[1][0])x.className='y';else if(x===t)x.className='n'});
  if(key)put('m:'+key,ok?0:1);CFG.react?.(ok);b.insertAdjacentHTML('beforeend',`<div class="why" role="status"><b>${ok?'صح عليك.':'مو صح.'}</b> ${F(q[2])}</div>`);done?.(ok,b)}}

function home(){const nx=LES.find(l=>!get('d:'+l.id)),n=LES.filter(l=>get('d:'+l.id)).length;
 $('cont').textContent=n?nx?`خلّصت ${n} من ${LES.length} درس. الجاي: ${nx.t}`:'خلّصت كل الدروس':CFG.sum||`${CH.length} فصول و ${LES.length} درس ${CFG.from}`;
 $('go').textContent=n?nx?'كمّل':'اختبر نفسك':'ابدأ';$('go').href=nx?'#l-'+nx.id:'#exam';
 if(CFG.home)return CFG.home(CH,get,pct());
 $('chs').innerHTML=CH.map(c=>`<section class="ch c${c.n}"><header>${CFG.art?.(c)||''}<b style="background:${c.c}">${c.n}</b><div><h2>${c.t}</h2><small>${c.l.filter(l=>get('d:'+l.id)).length} من ${c.l.length} دروس</small></div></header><div class="ls">${c.l.map(l=>`<a href="#l-${l.id}">${CFG.icon?.(l)||''}<span class="m">${l.id}</span><span>${esc(l.t)}</span><i class="${get('d:'+l.id)?'done':get('s:'+l.id)?'half':''}" role="img" aria-label="${get('d:'+l.id)?'خلصته':get('s:'+l.id)?'بديت فيه':'ما بديت'}"></i></a>`).join('')}</div></section>`).join('')}

function lesson(b,id){const l=BY[id],n=l.ideas.length,E=l.ex.length,tot=n+E+1;let st=Math.min(get('p:'+id)||0,tot-1);if(get('d:'+id))st=0;put('s:'+id,1);
 const draw=()=>{if(!get('d:'+id))put('p:'+id,st);b.innerHTML=`<div class="lh">${CFG.icon?.(l,(st+1)/tot)||''}<div><p class="lead" style="margin:0"><a href="#home">${U} ${l.ch.n}: ${l.ch.t}</a>${l.pg?`، صفحة ${l.pg} في الكتاب`:''}</p><h1>${esc(l.t)}</h1></div></div><div class="dots">${[...Array(tot)].map((_,i)=>`<button data-s="${i}" class="${i<st?'d':''}" ${i===st?'aria-current="step"':''} aria-label="${i<n?'فكرة '+(i+1):i<n+E?'مثال محلول':'تدريب'}">${i<n?i+1:i<n+E?'مثال':'تدريب'}</button>`).join('')}</div><div class="sheet"></div>`;
  b.querySelector('.dots').onclick=e=>{const x=e.target.dataset.s;if(x!=null){st=+x;draw()}};const s=b.querySelector('.sheet');
  const foot=t=>{s.insertAdjacentHTML('beforeend',`<div class="foot"><button class="btn" data-n>${t}</button></div>`);s.querySelector('[data-n]').onclick=()=>{st++;draw();scrollTo({top:0})};};
  if(st<n){const d=l.ideas[st];s.innerHTML=`<h2>${F(d.h)}</h2>${d.s?`<p class="lead">شريحة ${d.s} في عرض أستاذك</p>`:''}<p class="txt">${F(d.p)}</p>${FIG(d.f)}${d.z?`<p class="ez"><b>ببساطة:</b> ${F(d.z)}</p>`:''}${CFG.raw?.(d)||''}`;ask(s,d.q,`${id}i${d.k}`);foot(st<n-1?'الفكرة الجاية':E?'شف مثال محلول':'تدرّب بنفسك')}
  else if(st<n+E){const x=l.ex[st-n];s.innerHTML=`<h2>مثال محلول</h2><p class="txt">${F(x.q)}</p>${FIG(x.f)}<p class="lead">فكّر بالخطوة أول، وبعدين اكشفها.</p><ol class="steps"></ol><button class="btn" data-r>اكشف الخطوة</button>`;let k=0;const ol=s.querySelector('ol'),r=s.querySelector('[data-r]');
   r.onclick=()=>{const [a,w]=x.s[k++];ol.insertAdjacentHTML('beforeend',`<li><div>${F(a)}${w?`<small>${F(w)}</small>`:''}</div></li>`);if(k>=x.s.length){r.remove();foot(st<n+E-1?'المثال الجاي':'تدرّب بنفسك')}}}
  else{s.innerHTML=`<h2>تدريب الدرس</h2>${l.trap?`<div class="trap"><b>انتبه:</b> ${F(l.trap)}</div>`:''}<div id="run"></div>`;run($('run'),l.bank.map((q,i)=>[q,`${id}b${i}`]),r=>{const nx=LES[LES.findIndex(x=>x.id===id)+1];if(r>=.6)put('d:'+id,1);return`<div class="foot">${r>=.6?nx?`<a class="btn" href="#l-${nx.id}">الدرس الجاي: ${esc(nx.t)}</a>`:'<a class="btn" href="#exam">اختبر نفسك</a>':'<button class="btn" data-again>أعد التدريب</button>'}<a class="btn alt" href="#home">كل الدروس</a></div>`},draw)}
  WID.mount(s)};draw()}

/* a run of questions, one at a time with feedback */
function run(el,list,end,again){let i=0,ok=0;const L=shuf(list),go=()=>{if(i>=L.length){const r=ok/L.length;const e=end(r);el.innerHTML=`<p class="score" dir="ltr">${ok}/${L.length}</p><p class="txt">${r===1?'كلها صح.':r>=.6?'تمام. اللي غلطت فيه محفوظ في «أخطائي».':'راجع الأفكار وأعد التدريب. أغلاطك محفوظة في «أخطائي».'}</p>${e}`;const a=el.querySelector('[data-again]');if(a)a.onclick=again;return}
  el.innerHTML=`<div class="prog"><i style="width:${100*i/L.length}%"></i></div>`;ask(el,L[i][0],L[i][1],(k,b)=>{ok+=k;i++;b.insertAdjacentHTML('beforeend',`<div class="foot"><button class="btn">${i<L.length?'السؤال الجاي':'النتيجة'}</button></div>`);const n=b.querySelector('.foot button');n.onclick=go;n.focus({preventScroll:true})},1)};go()}

function drill(b){let ty=+(get('g')||0)-1;b.innerHTML=`<h1>تدريب بدون نهاية</h1><p class="lead">${CFG.drill||`كل سؤال بأرقام جديدة. حلها في ورقة${CFG.calc?' ومعك آلة حاسبة':''}، وبعدين اختار.`}</p><div class="seg"><button data-g="-1">منوّع</button>${GEN.map((g,i)=>`<button data-g="${i}">${g.t}</button>`).join('')}</div><p class="lead" id="cn"></p><div id="dq"></div>`;let n=0,k=0;
 const go=()=>{b.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.g===ty));$('cn').textContent=n?`${k} صح من ${n}`:'';const g=GEN[ty<0?Math.random()*GEN.length|0:ty],x=g.g();$('dq').innerHTML='';ask($('dq'),[x.q,x.o,x.w,x.f],null,(ok,e)=>{n++;k+=ok;$('cn').textContent=`${k} صح من ${n}`;e.insertAdjacentHTML('beforeend',`<div class="foot"><button class="btn">سؤال جديد</button><a class="btn alt" href="#l-${g.l}">راجع الدرس</a></div>`);const f=e.querySelector('.foot button');f.onclick=go;f.focus({preventScroll:true})},1)};
 b.querySelector('.seg').onclick=e=>{const x=e.target.dataset.g;if(x!=null){ty=+x;put('g',ty+1);n=k=0;go()}};go()}

let ex=null;
function exam(b){if(!ex){b.innerHTML=`<h1>اختبار</h1><p class="lead">التصحيح في النهاية مثل الاختبار الحقيقي. هذا اختيارات من كل الأفكار.</p><div class="seg" style="flex-direction:column;align-items:stretch"><button data-c="0">${CFG.all||'الكتاب كامل'}: ${CH.reduce((a,c)=>a+Math.min(CFG.per||6,c.l.reduce((n,l)=>n+l.bank.length,0)),0)} سؤال</button>${CH.map(c=>`<button data-c="${c.n}">${U} ${c.n}: ${c.t} (15 سؤال)${get('x:'+c.n)?`، أفضل نتيجة ${get('x:'+c.n)}%`:''}</button>`).join('')}</div>`;
  b.querySelector('.seg').onclick=e=>{const c=e.target.closest('button')?.dataset.c;if(c==null)return;const of=n=>shuf(LES.filter(l=>l.ch.n===n).flatMap(l=>l.bank.map((_,i)=>`${l.id}b${i}`))),ids=+c?of(+c).slice(0,15):shuf(CH.flatMap(x=>of(x.n).slice(0,CFG.per||6)));ex={c:+c,i:0,L:ids.map(k=>({k,o:shuf(QS[k][1]),a:null}))};exam(b);scrollTo({top:0})};return}
 const X=ex;if(X.end){const n=X.L.filter(q=>q.a===QS[q.k][1][0]).length;b.innerHTML=`<h1>النتيجة</h1><p class="score" dir="ltr">${n}/${X.L.length}</p><div class="foot" style="margin-bottom:20px"><button class="btn" id="re">اختبار جديد</button><a class="btn alt" href="#mistakes">أخطائي</a></div>${X.L.map(q=>{const Q=QS[q.k];return`<div class="q">${FIG(Q[3])}<p class="ask">${F(Q[0])}</p><div class="opts">${q.o.map(o=>`<button disabled class="${o===Q[1][0]?'y':o===q.a?'n':''}">${F(o)}</button>`).join('')}</div><div class="why">${q.a?'':'<b>ما جاوبت.</b> '}${F(Q[2])}</div></div>`}).join('')}`;$('re').onclick=()=>{ex=null;exam(b);scrollTo({top:0})};return}
 const q=X.L[X.i],Q=QS[q.k];b.innerHTML=`<h1>سؤال ${X.i+1} من ${X.L.length}</h1><div class="prog"><i style="width:${100*X.L.filter(q=>q.a).length/X.L.length}%"></i></div>${FIG(Q[3])}<p class="ask">${F(Q[0])}</p><div class="opts">${q.o.map((o,i)=>`<button data-i="${i}" class="${o===q.a?'p':''}" aria-pressed="${o===q.a}">${F(o)}</button>`).join('')}</div><div class="foot"><button class="btn" data-m="1">${X.i<X.L.length-1?'التالي':'سلّم الورقة'}</button>${X.i?'<button class="btn alt" data-m="-1">السابق</button>':''}<button class="btn alt" data-m="0">إلغاء الاختبار</button></div><p class="lead" id="lf"></p>`;
 b.querySelector('.opts').onclick=e=>{const t=e.target.closest('button');if(t){q.a=q.o[t.dataset.i];exam(b)}};
 b.querySelector('.foot').onclick=e=>{const m=e.target.dataset.m;if(m==null)return;if(m==='0')ex=null;else if(m==='1'&&X.i===X.L.length-1){const l=X.L.filter(q=>!q.a).length;if(l&&!X.w){X.w=1;$('lf').textContent=`باقي ${l} بدون جواب. اضغط «سلّم الورقة» مرة ثانية إذا متأكد.`;return}X.end=1;X.L.forEach(q=>put('m:'+q.k,q.a===QS[q.k][1][0]?0:1));const p=Math.round(100*X.L.filter(q=>q.a===QS[q.k][1][0]).length/X.L.length);if(p>get('x:'+X.c))put('x:'+X.c,p)}else X.i+=+m;exam(b);scrollTo({top:0})}}

function proofs(b){b.innerHTML=`<h1>أكمل البرهان</h1><p class="lead">العبارة عليّ والمبرر عليك. اختر السبب الصحيح لكل خطوة.</p><div class="seg">${PROOFS.map((p,i)=>`<button data-p="${i}">${p[0]}</button>`).join('')}</div><div id="pf"></div>`;
 const go=i=>{const P=PROOFS[i];b.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.p===i));let k=0;const e=$('pf');e.innerHTML=`<p class="txt"><b>المعطيات:</b> ${F(P[2])}\n<b>المطلوب:</b> ${F(P[3])}</p><div id="rows"></div><div id="pq"></div>`;
  const step=()=>{$('pq').innerHTML='';if(k===P[4].length){$('pq').innerHTML=`<div class="why"><b>اكتمل البرهان.</b> جرّب تكتبه في ورقة من ذاكرتك.</div><div class="foot"><a class="btn alt" href="#l-${P[1]}">راجع الدرس</a></div>`;return}const [s,r,w]=P[4][k];ask($('pq'),[`وش مبرر الخطوة ${k+1}؟ ${s}`,[r,...w],`المبرر: ${r}`],null,(ok,q)=>{$('rows').insertAdjacentHTML('beforeend',`<div class="pf"><div>${k+1}) ${F(s)}</div><div class="ok">${F(r)}</div></div>`);k++;q.insertAdjacentHTML('beforeend','<div class="foot"><button class="btn">كمّل</button></div>');const f=q.querySelector('.foot button');f.onclick=step;f.focus({preventScroll:true})})};step()};
 b.querySelector('.seg').onclick=e=>{const p=e.target.dataset.p;if(p!=null)go(+p)};go(0)}

function words(b){b.innerHTML=`<h1>فكّ المسألة</h1><p class="lead">المسألة الكلامية نحولها لرياضيات بأربع خطوات. جاوب كل خطوة بنفسك قبل ما تكشفها.</p>${WORDS.map((w,i)=>`<details class="wp" ${i?'':'open'}><summary>${esc(w[0])}</summary><p class="txt">${F(w[2])}</p><ol class="steps">${w[3].map(s=>`<li><div><b>${F(s[0])}</b><div><button class="btn alt" data-x>اكشف</button><p hidden>${F(s[1])}</p></div></div></li>`).join('')}</ol><a href="#l-${w[1]}">الدرس المرتبط: ${BY[w[1]].t}</a></details>`).join('')}`;b.onclick=e=>{if(e.target.matches('[data-x]')){e.target.nextElementSibling.hidden=false;e.target.remove()}}}

function laws(b){b.innerHTML=`<h1>${CFG.laws[2]||'القوانين'}</h1><p class="lead">${CFG.laws[0]}</p><input class="srch" id="ls" type="search" placeholder="${CFG.laws[1]}" aria-label="ابحث في القوانين"><div id="ll"></div>`;const K={م:'مسلمة',ن:'نظرية',ج:'نتيجة',ق:''},nz=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[ًٌٍَُِّْ`_*]/g,''),go=()=>{const q=nz($('ls').value.trim()),r=LAWS.filter(l=>nz([K[l[1]],l[0],l[2],l[3]].join(' ')).includes(q));$('ll').innerHTML=r.map(l=>`<div class="law"><span>${K[l[1]]}<bdi class="m">${l[0]}</bdi></span><div><b>${F(l[2])}</b>${F(l[3])} <a href="#l-${l[4]}">الدرس <bdi class="m">${l[4]}</bdi></a></div></div>`).join('')||'<p>ما لقيت شي بهذا الاسم.</p>'};$('ls').oninput=go;go()}

function mistakes(b){const w=wrongs();b.innerHTML=`<h1>أخطائي</h1><p class="lead">${w.length?`${w.length} سؤال غلطت فيها. إذا جاوبت السؤال صح يطلع من هنا.`:'ما عندك أخطاء محفوظة. أي سؤال تغلط فيه يجي هنا.'}</p><div id="run"></div>`;if(w.length)run($('run'),w.slice(0,15).map(k=>[QS[k],k]),()=>'<div class="foot"><button class="btn" data-again>كمّل الباقي</button><a class="btn alt" href="#home">الدروس</a></div>',()=>mistakes(b))}

function night(b){b.innerHTML=`<h1>ليلة الاختبار</h1><p class="lead">اقرأها بهدوء، وغطّ كل سطر وقله من ذاكرتك.</p>${CH.map(c=>`<h2 style="color:light-dark(${c.c},var(--ink))">${U} ${c.n}: ${c.t}</h2><ul class="night">${NIGHT[c.n].map(x=>`<li>${F(x)}</li>`).join('')}</ul>`).join('')}<a class="btn" href="#exam">اختبر نفسك</a>`}

const PG={drill,exam,laws,mistakes,night};if(typeof PROOFS!=='undefined')PG.proofs=proofs;if(typeof WORDS!=='undefined')PG.words=words;const askOne=(el,q,next)=>ask(el,q,null,(ok,b)=>{b.insertAdjacentHTML('beforeend','<div class="foot"><button class="btn">سؤال جديد</button></div>');const n=b.querySelector('.foot button');n.onclick=next;n.focus({preventScroll:true})});CFG.pages?.(Object.defineProperty(PG,'askOne',{value:askOne}),{F,FIG,WID,ask,run,shuf,get,put,esc,$});
function route(){const h=location.hash.slice(1),m=h.match(/^l-(\d-\d+)$/),b=$('pb');b.onclick=null;document.body.dataset.ch=m&&BY[m[1]]?BY[m[1]].ch.n:'';const p=m&&BY[m[1]]||(Object.hasOwn(PG,h)&&h!=='askOne'?PG[h]:null);$('home').hidden=!!p;$('page').hidden=!p;if(m&&BY[m[1]])lesson(b,m[1]);else if(p)p(b);else home();
 for(const a of $('nav').children){const on=a.hash==='#'+(PG[h]?h:'home');on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(on){const n=$('nav');n.scrollLeft+=a.getBoundingClientRect().left-n.getBoundingClientRect().left-n.clientWidth/2+a.offsetWidth/2}}scrollTo({top:0})}
addEventListener('hashchange',route);local();route();
}
