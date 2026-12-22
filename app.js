const UI={
ar:{app:"Coach Abdo",tick:"تم",tickOn:"تم إنجاز التمرين",vTiles:"خانات",vList:"قائمة",vLabel:"طريقة العرض",tapTile:"اضغطي على أي تمرين لرؤية الشرح الكامل.",client:"العميلة",tabs:{programs:"برنامج اليوم",library:"جميع التمارين",workout:"الحصة",progress:"التقدم",inbody:"InBody",clients:"العملاء"},
 lang:"English",start:"ابدئي الحصة",sets:"مجموعات",tapMore:"اضغطي للتفاصيل الكاملة",rules:"قواعد عامة",search:"ابحثي عن تمرين...",allGroups:"كل العضلات",
 close:"إغلاق",muscles:"العضلات",equipment:"المعدات",tempo:"الإيقاع",breathing:"التنفس",how:"طريقة التنفيذ",tips:"نصائح",mistakes:"أخطاء شائعة",easier:"نسخة أسهل",harder:"نسخة أصعب",
 logTitle:"تسجيل الحصة",date:"التاريخ",rest:"راحة",sec:"ث",lastTime:"آخر مرة",kg:"كغ",set:"المجموعة",weight:"الوزن (كغ)",reps:"العدات / الثواني",done:"تمت",
 notes:"ملاحظات الحصة",notesPh:"مثلاً: حسّت بتعب في الكتف، زدنا عدة في الـ Row...",rpe:"التعب (RPE 1–10)",saveSession:"حفظ الحصة",saved:"تم حفظ الحصة",
 progress:"التقدم",nSessions:"عدد الحصص المسجلة",allSessions:"كل الحصص",day:"اليوم",del:"حذف",csv:"نسخ CSV",noData:"لا توجد بيانات بعد.",
 vol:"الحجم (كغ × عدات)",best:"أفضل عدد عدات",delSession:"حذف هذه الحصة؟",copied:"تم نسخ البيانات (CSV)",noCopy:"النسخ غير متاح هنا",
 ibTitle:"InBody والقياسات",ib:{weight:"الوزن (كغ)",muscle:"الكتلة العضلية (كغ)",fatkg:"كتلة الدهون (كغ)",fatpct:"نسبة الدهون %",visceral:"الدهون الحشوية",waist:"الخصر (سم)",score:"نقاط InBody"},
 wt:"الوزن",mus:"العضل",fat:"الدهون",newMeasure:"قياس جديد",save:"حفظ",delIb:"حذف هذا القياس؟",
 name:"الاسم",age:"العمر",height:"الطول (سم)",curWeight:"الوزن الحالي (كغ)",goal:"الهدف",cnotes:"ملاحظات صحية",delClient:"حذف العميلة",
 nutrition:"التغذية (تقدير بسيط)",protein:"البروتين اليومي",perKg:"1.5–1.6 غ لكل كغ",g:"غ",steps:"الخطوات",perDay:"في اليوم",water:"الماء",liters:"لتر",
 deficit:"عجز معتدل فقط (حوالي 300–400 سعرة)، بدون أكل قليل بشكل حاد.",newClient:"عميل جديد",add:"إضافة",delClientQ:"حذف {n} وكل بياناتها؟",
 yes:"نعم",cancel:"إلغاء",me:"أنا",saveFail:"تعذّر الحفظ في الحساب، البيانات محفوظة على هذا الجهاز",
 where:{local:"بياناتك محفوظة على هذا الجهاز.",account:"بياناتك محفوظة في حسابك وتتزامن بين أجهزتك.",mac:"بياناتك محفوظة على الماك."}},
en:{app:"Coach Abdo",tick:"Done",tickOn:"Exercise done",vTiles:"Tiles",vList:"List",vLabel:"View",tapTile:"Tap any exercise for full details.",client:"Client",tabs:{programs:"Today's program",library:"All exercises",workout:"Workout",progress:"Progress",inbody:"InBody",clients:"Clients"},
 lang:"العربية",start:"Start workout",sets:"sets",tapMore:"Tap for full details",rules:"General rules",search:"Search exercises...",allGroups:"All muscles",
 close:"Close",muscles:"Muscles",equipment:"Equipment",tempo:"Tempo",breathing:"Breathing",how:"How to do it",tips:"Tips",mistakes:"Common mistakes",easier:"Easier version",harder:"Harder version",
 logTitle:"Log workout",date:"Date",rest:"Rest",sec:"s",lastTime:"Last time",kg:"kg",set:"Set",weight:"Weight (kg)",reps:"Reps / seconds",done:"Done",
 notes:"Session notes",notesPh:"e.g. shoulder felt tired, added a rep on the row...",rpe:"Effort (RPE 1–10)",saveSession:"Save workout",saved:"Workout saved",
 progress:"Progress",nSessions:"Workouts logged",allSessions:"All workouts",day:"Day",del:"Delete",csv:"Copy CSV",noData:"No data yet.",
 vol:"Volume (kg × reps)",best:"Best reps",delSession:"Delete this workout?",copied:"Data copied (CSV)",noCopy:"Copy isn't available here",
 ibTitle:"InBody & measurements",ib:{weight:"Weight (kg)",muscle:"Muscle mass (kg)",fatkg:"Fat mass (kg)",fatpct:"Body fat %",visceral:"Visceral fat",waist:"Waist (cm)",score:"InBody score"},
 wt:"Weight",mus:"Muscle",fat:"Fat",newMeasure:"New measurement",save:"Save",delIb:"Delete this measurement?",
 name:"Name",age:"Age",height:"Height (cm)",curWeight:"Current weight (kg)",goal:"Goal",cnotes:"Health notes",delClient:"Delete client",
 nutrition:"Nutrition (simple estimate)",protein:"Daily protein",perKg:"1.5–1.6 g per kg",g:"g",steps:"Steps",perDay:"a day",water:"Water",liters:"L",
 deficit:"Moderate deficit only (about 300–400 kcal), no crash dieting.",newClient:"New client",add:"Add",delClientQ:"Delete {n} and all their data?",
 yes:"Yes",cancel:"Cancel",me:"Me",saveFail:"Couldn't save to your account; data is saved on this device",
 where:{local:"Your data is saved on this device.",account:"Your data is saved in your account and syncs across your devices.",mac:"Your data is saved on the Mac."}}};

let DB=null,TAB="programs",CUR={prog:null,day:null},LANG="ar";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const T=()=>UI[LANG];
const X=k=>{const e=LIB.ex[k];return e?{...e[LANG],gif:e.gif}:null;};
const exName=k=>X(k)?.name||k;

// ---------- storage: account (Claude), Mac server, or this device ----------
const KEY="coach_app_v1",LKEY="coach_app_lang";
const blank=()=>({current:"me",clients:[{id:"me",name:"",age:null,height:null,weight:null,goal:"",equipment:"",notes:"",sessions:[],inbody:[]}]});
let REMOTE=null,SERVER=false,WHERE="local";
function readLocal(){try{const s=localStorage.getItem(KEY);return s?JSON.parse(s):null}catch(e){return null}}
function writeLocal(){try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){}}
async function load(){
  try{LANG=localStorage.getItem(LKEY)||"en"}catch(e){}
  if(location.protocol.startsWith("http")&&!location.hostname.endsWith("github.io")&&!window.claude?.use){
    try{const r=await fetch("/api/data");if(r.ok){DB=await r.json();SERVER=true;WHERE="mac";}}catch(e){}
  }
  if(!DB)DB=readLocal()||blank();
  if(DB.lang)LANG=DB.lang;
  if(!SERVER)connect();
}
async function connect(){
  try{
    if(!window.claude?.use)return;
    const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]);
    if(!db||!user)return;
    const id=await user.id();if(!id)return;
    const ref=db.doc("data/users/"+id+"/coach/state");
    const snap=await ref.get();
    if(snap.exists){const d=snap.data();if(d&&d.json){DB=JSON.parse(d.json);writeLocal();if(DB.lang)LANG=DB.lang;}}
    else if(snap.metadata&&snap.metadata.fromCache)return;
    else await ref.set({json:JSON.stringify(DB)});
    REMOTE=ref;WHERE="account";go(TAB);
  }catch(e){REMOTE=null;}
}
async function save(){
  if(SERVER){try{await fetch("/api/data",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(DB)});}catch(e){}return;}
  writeLocal();
  if(REMOTE){try{await REMOTE.set({json:JSON.stringify(DB)})}catch(e){toast(T().saveFail)}}
}
function toast(msg){const t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),2600);}
function ask(msg){return new Promise(r=>{const w=document.createElement("div");w.className="dlg";
  w.innerHTML=`<div class="dlgb"><p></p><div class="row"><button class="btn">${esc(T().yes)}</button><button class="btn light">${esc(T().cancel)}</button></div></div>`;
  w.querySelector("p").textContent=msg;const [y,n]=w.querySelectorAll("button");
  const done=v=>{w.remove();r(v)};y.onclick=()=>done(true);n.onclick=()=>done(false);document.body.appendChild(w);y.focus();});}
const client=()=>DB.clients.find(c=>c.id===DB.current)||DB.clients[0];
const cname=c=>c.name||T().me;

function setLang(l){if(l===LANG)return;LANG=l;DB.lang=l;try{localStorage.setItem(LKEY,l)}catch(e){}save();applyLang();go(TAB);reveal(0);}
// two-part language switch, same look as the tiles / list switch
function langSwitch(){const box=$("#langSw"),b0=rectOf(box),from=rectOf(thumb("#langSw"));
  box.innerHTML=[["ar","العربية"],["en","English"]].map(([l,n])=>
    `<button type="button" id="lang-${l}" lang="${l}" aria-pressed="${LANG===l}" onclick="setLang('${l}')">${LANG===l?THUMB:""}${n}</button>`).join("");
  const b1=rectOf(box); // the bar mirrors with the language, so slide relative to the switch itself
  if(from)glide("#langSw",{left:from.left-b0.left+b1.left,top:from.top-b0.top+b1.top,width:from.width});}
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
  $("#clientLbl").textContent=T().client;langSwitch();}

// ---------- GIF ----------
const fig=(k,cls="")=>`<img class="fig ${cls}" src="${esc(LIB.ex[k]?.gif||"")}" alt="${esc(exName(k))}" loading="lazy" onload="matte(this)">`;
// fill the space around a picture with the picture's own background colour
function matte(img){try{const c=document.createElement("canvas");c.width=c.height=1;const x=c.getContext("2d");
  x.drawImage(img,2,2,1,1,0,0,1,1);const p=x.getImageData(0,0,1,1).data;if(p[3]!==255)return;
  img.style.background=`rgb(${p[0]},${p[1]},${p[2]})`;
  // nearly white: lift it to white, so the picture melts into the panel
  const low=Math.min(p[0],p[1],p[2]);if(low>=235&&low<255)img.style.filter=`brightness(${(255/low).toFixed(3)})`;}catch(e){}}

// ---------- motion (glass-style springs; off when the device asks for reduced motion) ----------
const still=()=>!document.body.animate||matchMedia("(prefers-reduced-motion: reduce)").matches;
const spring=z=>{ // damped spring as a linear() curve, with a plain curve for older browsers
  if(!window.CSS?.supports?.("transition-timing-function","linear(0,1)"))return z<.8?"cubic-bezier(.3,1.35,.5,1)":"cubic-bezier(.2,.9,.3,1)";
  const w=11,d=w*Math.sqrt(1-z*z),p=[];
  for(let i=0;i<=40;i++){const t=i/40;p.push(i===40?1:+(1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))).toFixed(4));}
  return `linear(${p.join(",")})`;};
const SPRING=spring(.68),SOFT=spring(.88); // SOFT barely overshoots: for the large sheet
const onScreen=r=>r.bottom>0&&r.top<innerHeight;
const thumb=sel=>document.querySelector(sel+" .thumb");
const rectOf=el=>el?el.getBoundingClientRect():null;
// slide the glass highlight from the old button to the new one, stretching on the way
function glide(sel,from){const th=thumb(sel);if(!th||!from||still())return;const to=rectOf(th);
  if(Math.abs(from.left-to.left)<1&&Math.abs(from.top-to.top)<1)return;
  th.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`,width:from.width+"px"},{transform:"none",width:to.width+"px"}],{duration:620,easing:SPRING});
  th.animate([{scale:"1 1"},{scale:"1.1 1.16",offset:.3},{scale:"1 1"}],{duration:480,easing:"ease-out"});}
// bring in what is on screen, one item after another (dir: 1 from the right, -1 from the left, 0 from below)
function reveal(dir,skip){if(still())return;let i=0;
  if(!skip)document.querySelectorAll("#main .panel").forEach(el=>onScreen(rectOf(el))&&el.animate([{opacity:0},{opacity:1}],{duration:320,easing:"ease-out"}));
  document.querySelectorAll("#main .intro,#main .panel>h2,#main .rules>div,#main>.card,#main .panel>.card,#main .tile,#main .grid>.card").forEach(el=>{
    if(skip?.(el)||!onScreen(rectOf(el)))return;
    el.animate([{opacity:0,transform:`translate(${dir*48}px,${dir?0:18}px) scale(.94)`},{opacity:1,transform:"none"}],{duration:560,delay:Math.min(i++*22,220),easing:SPRING,fill:"backwards"});});}

// ---------- rest timer ----------
let tmr=null;
function startTimer(sec){stopTimer();let left=sec;$("#timer").classList.add("open");$("#timerTxt").textContent=left;
  tmr=setInterval(()=>{left--;$("#timerTxt").textContent=left;if(left<=0){stopTimer();beep();}},1000);}
function stopTimer(){clearInterval(tmr);$("#timer").classList.remove("open");}
function beep(){try{const c=new AudioContext();[0,.35,.7].forEach(d=>{const o=c.createOscillator();o.frequency.value=880;o.connect(c.destination);o.start(c.currentTime+d);o.stop(c.currentTime+d+.2);});}catch(e){}}

// ---------- done today: ticked by the client, kept on this device, empty again every new day ----------
const DKEY="coach-abdo-done";
let DONE={day:"",ex:[]};try{DONE=JSON.parse(localStorage.getItem(DKEY))||DONE}catch(e){}
const doneToday=()=>{if(DONE.day!==today()||!Array.isArray(DONE.ex))DONE={day:today(),ex:[]};return DONE.ex;};
const isDone=k=>doneToday().includes(k);
// on/off switch: green fill and knob
const SWITCH=`<span class="sw" aria-hidden="true"><span class="swg"></span><span class="swk"></span></span>`;
// small switch on the exercise card; the big one is in the details, both show the same state
const okBtn=k=>`<button type="button" class="ok" role="switch" data-ex="${k}" aria-label="${esc(T().tickOn)}: ${esc(exName(k))}" aria-checked="${isDone(k)}" onclick="event.stopPropagation();toggleDone('${k}',this)">${SWITCH}</button>`;
function toggleDone(k,btn){const ex=doneToday(),on=!ex.includes(k);DONE.ex=on?[...ex,k]:ex.filter(x=>x!==k);
  try{localStorage.setItem(DKEY,JSON.stringify(DONE))}catch(e){}
  showDone();flip(btn,on);}
function showDone(){document.querySelectorAll("[data-ex]").forEach(b=>b.setAttribute("aria-checked",isDone(b.dataset.ex)));}
// the knob stretches, slides and settles. Each step: [time, knob position, knob width, green, size of the white part left]
const FLIP={on:[460,[0,0,1,0,1],[.11,0,1.05,0,1],[.22,0,1.1,.04,1],[.3,.03,1.12,.15,.97],[.37,.09,1.15,.3,.9],[.44,.23,1.17,.45,.78],[.52,.58,1.19,.58,.56],[.56,.73,1.15,.68,.44],[.63,.83,1.11,.8,.28],[.7,.88,1.07,.88,.14],[.78,.93,1.04,.94,.05],[.85,.965,1.02,.98,0],[1,1,1,1,0]],
  off:[360,[0,1,1,1,0],[.05,.87,1.04,.94,.1],[.19,.65,1.04,.82,.28],[.24,.44,1.06,.7,.45],[.33,.29,1.1,.56,.62],[.48,.05,1.19,.3,.88],[.57,0,1.18,.1,.98],[.67,0,1.14,0,1],[.76,0,1.1,0,1],[.86,0,1.06,0,1],[1,0,1,0,1]]};
function flip(btn,on){if(still())return;const [duration,...st]=FLIP[on?"on":"off"],rtl=LANG==="ar",side=rtl?"marginRight":"marginLeft";
  const run=(sel,f)=>{const el=btn.querySelector(sel);el.getAnimations().forEach(x=>x.cancel());el.animate(st.map(s=>({offset:s[0],...f(s)})),{duration});};
  run(".swk",s=>({[side]:s[1]*.738+"em",width:s[2]*.87+"em"}));
  // green grows inwards from the edge. Drawn without opacity or transform, so the parts can't flicker as separate layers
  run(".swg",s=>({background:"transparent",boxShadow:`inset ${(rtl?-1:1)*.3*(1-s[4])}em 0 0 ${.51*(1-s[4])+.022}em rgba(43,241,69,${s[3]})`}));}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")showDone();}); // reopened on a new day

// ---------- exercise details ----------
function list(arr,tag="ul"){return `<${tag}>${arr.map(x=>`<li>${esc(x)}</li>`).join("")}</${tag}>`;}
let FROM=null,CLOSING=null;
function openEx(k,src){const e=X(k),t=T();FROM=src||null;CLOSING?.cancel();CLOSING=null;
  $("#modalBody").innerHTML=`
  <div class="mhead"><h2>${esc(e.name)}</h2>
  <button class="btn light" onclick="closeModal()">${esc(t.close)} ✕</button></div>
  <div class="mgrid">${fig(k,"big")}
   <div><div class="mus"><div><b>${esc(t.muscles)}:</b><br>${e.muscles.map(m=>`<span class="tag">${esc(m)}</span>`).join("")}</div>
    <button type="button" class="tick" id="tick" role="switch" data-ex="${k}" aria-checked="${isDone(k)}" onclick="toggleDone('${k}',this)">${SWITCH}${esc(t.tick)}</button></div>
   <p><b>${esc(t.equipment)}:</b> ${esc(e.equipment)}<br><b>${esc(t.tempo)}:</b> ${esc(e.tempo)}<br><b>${esc(t.breathing)}:</b> ${esc(e.breathing)}</p></div></div>
  ${e.safety?`<div class="warn">⚠️ ${esc(e.safety)}</div>`:""}
  <h3>${esc(t.how)}</h3>${list(e.steps,"ol")}
  <div class="cols"><div><h3>✅ ${esc(t.tips)}</h3>${list(e.tips)}</div><div><h3>❌ ${esc(t.mistakes)}</h3>${list(e.mistakes)}</div></div>
  <div class="cols"><div class="card soft"><h3>⬇️ ${esc(t.easier)}</h3>${esc(e.easier)}</div>
  <div class="card soft"><h3>⬆️ ${esc(t.harder)}</h3>${esc(e.harder)}</div></div>`;
  const m=$("#modal");m.classList.add("open");m.scrollTop=0;m.onscroll=()=>$(".mhead").classList.toggle("stuck",m.scrollTop>24);m.onscroll();
  if(still())return;
  m.animate([{backgroundColor:"rgba(60,48,26,0)"},{backgroundColor:"rgba(60,48,26,.28)"}],{duration:260,easing:"ease-out"});
  $("#modalBody").animate([{opacity:0,transform:fromTile()},{opacity:1,offset:.3},{opacity:1,transform:"none"}],{duration:600,easing:SOFT});}
// where the sheet grows from and shrinks back to: the tapped exercise
function fromTile(){const b=rectOf($("#modalBody")),s=FROM?.isConnected?rectOf(FROM):null;
  if(!s||!onScreen(s))return "translateY(60px) scale(.92)";
  return `translate(${s.left-b.left}px,${s.top-b.top}px) scale(${s.width/b.width})`;}
function closeModal(){const m=$("#modal");if(!m.classList.contains("open")||CLOSING)return;
  if(still()){m.classList.remove("open");return;}
  m.animate([{backgroundColor:"rgba(60,48,26,.28)"},{backgroundColor:"rgba(60,48,26,0)"}],{duration:300,easing:"ease-out",fill:"forwards"}).finished.then(x=>x.cancel(),()=>{});
  const c=CLOSING=$("#modalBody").animate([{opacity:1,transform:"none"},{opacity:1,offset:.45},{opacity:0,transform:fromTile()}],{duration:300,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
  c.onfinish=()=>{m.classList.remove("open");c.cancel();if(CLOSING===c)CLOSING=null;};}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.addEventListener("touchstart",()=>{},{passive:true}); // lets iPhone Safari show the pressed state

// ---------- tabs ----------
const THUMB=`<i class="thumb" aria-hidden="true"></i>`;
const TABK=["programs","library"];
const svg=p=>`<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const ICON={programs:svg('<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M8 2.8v4M16 2.8v4M8.3 13.4l2.6 2.6 4.8-5"/>'),
 library:svg('<path d="M9 12h6M6 6.5v11M18 6.5v11M9 5v14M15 5v14M3 10v4M21 10v4"/>'),workout:"🏋️",progress:"📈",inbody:"⚖️",clients:"👥"};
function nav(){const from=rectOf(thumb("#nav"));$("#nav").innerHTML=TABK.map(k=>`<button type="button" class="${k===TAB?"on":""}" ${k===TAB?'aria-current="page"':""} onclick="go('${k}')">${k===TAB?THUMB:""}${ICON[k]}<span>${esc(T().tabs[k])}</span></button>`).join("");glide("#nav",from);
  $("#clientSel").innerHTML=DB.clients.map(c=>`<option value="${esc(c.id)}" ${c.id===DB.current?"selected":""}>${esc(cname(c))}</option>`).join("");
  $("#privnote").textContent=T().where[WHERE];}
function go(t){const step=TABK.indexOf(t)-TABK.indexOf(TAB);TAB=t;nav();window[t]();window.scrollTo(0,0);
  if(step)reveal(Math.sign(step)*(LANG==="ar"?-1:1));}

const P=()=>LIB.prog.find(p=>p.id===CUR.prog)||LIB.prog[0];
const D=()=>{const p=P();return p.days.find(d=>d.id===CUR.day)||p.days[0];};
function progOptions(){const p=P(),d=D();CUR.prog=p.id;CUR.day=d.id;
  return `<div class="row">${LIB.prog.length>1?`<select class="in" onchange="CUR.prog=this.value;CUR.day=null;go(TAB)">${LIB.prog.map(x=>`<option value="${x.id}" ${x.id===p.id?"selected":""}>${esc(x[LANG].name)}</option>`).join("")}</select>`:""}
  <select class="in" onchange="CUR.day=this.value;go(TAB)">${p.days.map(x=>`<option value="${x.id}" ${x.id===d.id?"selected":""}>${esc(x[LANG])}</option>`).join("")}</select></div>`;}
const reps=it=>LANG==="ar"?it[2]:it[3];

function tile(it,i){const k=it[0],e=X(k);
  return `<div class="tile" data-k="${k}" onclick="openEx('${k}',this)"><span class="tnum">${i+1}</span>${e.safety?`<span class="twarn" title="${esc(e.safety)}">⚠️</span>`:""}
   ${fig(k)}<b><button type="button" class="tname">${esc(e.name)}</button></b><span class="tsets${/[^\d\s]/.test(reps(it))?" long":""}">${esc(`${it[1]} × ${reps(it)}`).replace(/^\d+ × \d+/,"<bdi dir=\"ltr\">$&</bdi>")}</span>${okBtn(k)}</div>`;}
function longCard(it,i){const k=it[0],e=X(k),t=T();
  return `<div class="card ex" data-k="${k}" onclick="openEx('${k}',this)"><div class="num">${i+1}</div>${okBtn(k)}${fig(k)}
     <div style="flex:1"><h3>${esc(e.name)}</h3><div class="sets">${it[1]} ${esc(t.sets)} × ${esc(reps(it))}</div>
     <div class="muted">${esc(e.steps[1])}</div>${e.safety?`<div class="warn">⚠️ ${esc(e.safety)}</div>`:""}
     <div class="muted" style="margin-top:6px">${esc(t.tapMore)} ${LANG==="ar"?"←":"→"}</div></div></div>`;}
// home page view: "tiles" (default) or "list", remembered on this device
const VKEY="coach-abdo-view";
let VIEW="tiles";try{if(localStorage.getItem(VKEY)==="list")VIEW="list"}catch(e){}
function setView(v){if(v===VIEW)return;
  const from=rectOf(thumb("#main .views")),old={};
  document.querySelectorAll("#main [data-k]").forEach(el=>{const r=rectOf(el.querySelector(".fig"));if(onScreen(r))old[el.dataset.k]=r;});
  VIEW=v;try{localStorage.setItem(VKEY,v)}catch(e){}programs();$(`#view-${v}`).focus({preventScroll:true});
  glide("#main .views",from);if(still())return;
  // pictures that stay on screen fly from their old place and size to the new one
  const moved=new Set();
  document.querySelectorAll("#main [data-k]").forEach(el=>{const o=old[el.dataset.k],f=el.querySelector(".fig"),n=rectOf(f);if(!o||!onScreen(n))return;moved.add(el);
    el.animate([{opacity:.3},{opacity:1}],{duration:320,easing:"ease-out"});
    f.animate([{transformOrigin:"0 0",transform:`translate(${o.left-n.left}px,${o.top-n.top}px) scale(${o.width/n.width})`},{transformOrigin:"0 0",transform:"none"}],{duration:640,easing:SPRING});});
  reveal(0,el=>moved.has(el)||!el.dataset.k);}
function viewSwitch(){const t=T();
  return `<div class="views" role="group" aria-label="${esc(t.vLabel)}">${[["tiles","▦",t.vTiles],["list","☰",t.vList]].map(([v,ic,n])=>
    `<button type="button" id="view-${v}" aria-pressed="${VIEW===v}" onclick="setView('${v}')">${VIEW===v?THUMB:""}<span aria-hidden="true">${ic}</span> ${esc(n)}</button>`).join("")}</div>`;}
function programs(){const t=T(),p=P();
  let h=`<div class="intro"><div class="row"><h2>${esc(p[LANG].name)}</h2>${viewSwitch()}</div><p class="muted">${esc(p[LANG].info)} ${esc(t.tapTile)}</p></div>`;
  p.days.forEach(d=>{h+=`<section class="panel" id="day-${d.id}"><h2>${esc(d[LANG])}</h2>${VIEW==="list"?d.items.map(longCard).join(""):`<div class="tiles">${d.items.map(tile).join("")}</div>`}</section>`;});
  h+=`<section class="panel rules"><h2>${esc(t.rules)}</h2>${LIB.rules.map(r=>`<div><h3>${esc(r[LANG][0])}</h3><p class="muted">${esc(r[LANG][1])}</p></div>`).join("")}</section>`;
  $("#main").innerHTML=h;}

function library(){const t=T(),groups=[...new Set(Object.keys(LIB.ex).map(k=>X(k).group))];
  $("#main").innerHTML=`<div class="card row"><input id="q" placeholder="🔍 ${esc(t.search)}" style="flex:1" oninput="libList()">
   <select class="in" id="grp" onchange="libList()"><option value="">${esc(t.allGroups)}</option>${groups.map(g=>`<option>${esc(g)}</option>`).join("")}</select></div><div class="grid" id="lib"></div>`;libList();}
function libList(){const q=($("#q").value||"").toLowerCase(),g=$("#grp").value;
  $("#lib").innerHTML=Object.keys(LIB.ex).filter(k=>{const a=LIB.ex[k].ar,e=LIB.ex[k].en,x=X(k);
     return (!g||x.group===g)&&(!q||(a.name+e.name+a.muscles.join()+e.muscles.join()).toLowerCase().includes(q));})
   .map(k=>{const x=X(k);return `<div class="card lib" data-k="${k}" onclick="openEx('${k}',this)">${fig(k)}<h3>${esc(x.name)}</h3><span class="tag">${esc(x.group)}</span></div>`;}).join("");}

// ---------- workout logging ----------
function workout(){const t=T(),opts=progOptions(),d=D();
  let h=`<div class="card"><h2>🏋️ ${esc(t.logTitle)} • ${esc(cname(client()))}</h2>${opts}
  <div class="row" style="margin-top:10px">${esc(t.date)}: <input type="date" id="wdate" value="${today()}">
  ${esc(t.rest)}: <button class="btn light" onclick="startTimer(60)">60 ${t.sec}</button><button class="btn light" onclick="startTimer(90)">90 ${t.sec}</button></div></div>`;
  const last=lastSession(CUR.prog,CUR.day);
  d.items.forEach((it,i)=>{const k=it[0],sets=it[1],e=X(k),prev=last?.ex?.[k]||[];
    h+=`<div class="card"><div class="ex" style="cursor:default"><div class="num">${i+1}</div>${fig(k,"sm")}<div style="flex:1">
     <h3 style="cursor:pointer" data-k="${k}" onclick="openEx('${k}',this)">${esc(e.name)} ℹ️</h3><div class="sets">${sets} × ${esc(reps(it))}</div>
     ${prev.length?`<div class="muted">${esc(t.lastTime)}: ${prev.map(s=>`${s.kg||0}${t.kg}×${s.reps||0}`).join(" , ")}</div>`:""}</div></div>
     <table><tr><th>${esc(t.set)}</th><th>${esc(t.weight)}</th><th>${esc(t.reps)}</th><th>${esc(t.done)}</th></tr>
     ${Array.from({length:sets},(_,s)=>`<tr><td>${s+1}</td><td><input class="small" data-k="${k}" data-s="${s}" data-f="kg" type="number" step="0.5" value="${prev[s]?.kg??3}"></td>
      <td><input class="small" data-k="${k}" data-s="${s}" data-f="reps" type="number" value="${prev[s]?.reps??""}"></td>
      <td><input type="checkbox" onchange="this.closest('tr').classList.toggle('done',this.checked);if(this.checked)startTimer(60)"></td></tr>`).join("")}</table></div>`;});
  h+=`<div class="card"><b>${esc(t.notes)}</b><br><textarea id="wnote" rows="3" style="width:100%" placeholder="${esc(t.notesPh)}"></textarea>
   <div class="row" style="margin-top:8px">${esc(t.rpe)}: <input class="small" id="wrpe" type="number" min="1" max="10" value="7"><button class="btn" onclick="saveSession()">💾 ${esc(t.saveSession)}</button></div></div>`;
  $("#main").innerHTML=h;}
function lastSession(prog,day){return [...client().sessions].reverse().find(s=>s.prog===prog&&s.day===day);}
async function saveSession(){const ex={};document.querySelectorAll("input[data-k]").forEach(i=>{const k=i.dataset.k,s=+i.dataset.s;(ex[k]??=[]);(ex[k][s]??={});ex[k][s][i.dataset.f]=+i.value||0;});
  client().sessions.push({date:$("#wdate").value,prog:CUR.prog,day:CUR.day,dayName:{ar:D().ar,en:D().en},ex,note:$("#wnote").value,rpe:+$("#wrpe").value});
  await save();toast(T().saved+" ✅");go("progress");}

// ---------- charts ----------
function chart(series,labels,unit=""){const W=640,H=220,Pd=36;const all=series.flatMap(s=>s.v).filter(v=>v!=null);if(!all.length)return `<p class='muted'>${esc(T().noData)}</p>`;
  let mn=Math.min(...all),mx=Math.max(...all);if(mn===mx){mn-=1;mx+=1;}const n=labels.length;
  const Xp=i=>n<2?W/2:Pd+i*(W-2*Pd)/(n-1),Y=v=>H-Pd-(v-mn)/(mx-mn)*(H-2*Pd);
  let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px;direction:ltr"><line x1="${Pd}" y1="${H-Pd}" x2="${W-Pd}" y2="${H-Pd}" stroke="#ccc"/>`;
  labels.forEach((l,i)=>s+=`<text x="${Xp(i)}" y="${H-12}" font-size="11" text-anchor="middle" fill="#888">${esc(String(l).slice(5))}</text>`);
  series.forEach(se=>{const pts=se.v.map((v,i)=>v==null?null:[Xp(i),Y(v)]).filter(Boolean);
    s+=`<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="${se.c}" stroke-width="3"/>`;
    se.v.forEach((v,i)=>{if(v!=null)s+=`<circle cx="${Xp(i)}" cy="${Y(v)}" r="4" fill="${se.c}"/><text x="${Xp(i)}" y="${Y(v)-9}" font-size="11" text-anchor="middle" fill="${se.c}">${esc(v)}${unit}</text>`;});});
  return s+"</svg>"+`<div>${series.map(se=>`<span class="tag" style="background:${se.c}22;color:${se.c}">${esc(se.name)}</span>`).join("")}</div>`;}
const dayLabel=s=>s.dayName?.[LANG]||s.day||"";
function progress(){const t=T(),ss=client().sessions;
  let h=`<div class="card"><h2>📈 ${esc(t.progress)} • ${esc(cname(client()))}</h2><p class="muted">${esc(t.nSessions)}: <b>${ss.length}</b></p>`;
  const keys=[...new Set(ss.flatMap(s=>Object.keys(s.ex||{})))];
  if(keys.length){h+=`<select class="in" id="pex" onchange="progChart()">${keys.map(k=>`<option value="${esc(k)}">${esc(exName(k))}</option>`).join("")}</select><div id="pchart"></div>`;}
  h+=`</div><div class="card" style="overflow:auto"><h3>${esc(t.allSessions)}</h3><table><tr><th>${esc(t.date)}</th><th>${esc(t.day)}</th><th>RPE</th><th>${esc(t.notes)}</th><th></th></tr>
   ${ss.map((s,i)=>`<tr><td>${esc(s.date)}</td><td>${esc(dayLabel(s))}</td><td>${esc(s.rpe||"")}</td><td>${esc(s.note)}</td><td><button class="btn red" onclick="delSession(${i})">${esc(t.del)}</button></td></tr>`).reverse().join("")}</table>
   <button class="btn light" style="margin-top:10px" onclick="exportCsv()">📋 ${esc(t.csv)}</button></div>`;
  $("#main").innerHTML=h;if(keys.length)progChart();}
function progChart(){const k=$("#pex").value;const ss=client().sessions.filter(s=>s.ex&&s.ex[k]);
  const vol=ss.map(s=>s.ex[k].reduce((a,x)=>a+(x?.kg||1)*(x?.reps||0),0)),best=ss.map(s=>Math.max(...s.ex[k].map(x=>x?.reps||0)));
  $("#pchart").innerHTML=chart([{name:T().vol,v:vol,c:"#42522a"},{name:T().best,v:best,c:"#e0703f"}],ss.map(s=>s.date));}
async function delSession(i){if(!await ask(T().delSession))return;client().sessions.splice(i,1);await save();progress();}
async function exportCsv(){const r=[["date","day","exercise","set","kg","reps","rpe","note"]];
  client().sessions.forEach(s=>Object.entries(s.ex||{}).forEach(([k,sets])=>sets.forEach((x,i)=>r.push([s.date,dayLabel(s),LIB.ex[k]?.en.name||k,i+1,x?.kg,x?.reps,s.rpe,s.note]))));
  const csv=r.map(l=>l.map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");
  try{await navigator.clipboard.writeText(csv);toast(T().copied)}catch(e){toast(T().noCopy)}}

// ---------- InBody ----------
const IBK=["weight","muscle","fatkg","fatpct","visceral","waist","score"];
function inbody(){const t=T(),c=client(),L=(c.inbody||[]).slice().sort((a,b)=>a.date.localeCompare(b.date));
  let h=`<div class="card"><h2>⚖️ ${esc(t.ibTitle)} • ${esc(cname(c))}</h2>
   ${chart([{name:t.wt,v:L.map(x=>x.weight??null),c:"#1f2418"},{name:t.mus,v:L.map(x=>x.muscle??null),c:"#42522a"},{name:t.fat,v:L.map(x=>x.fatkg??null),c:"#e0703f"}],L.map(x=>x.date)," ")}</div>
   <div class="card" style="overflow:auto"><table><tr><th>${esc(t.date)}</th>${IBK.map(k=>`<th>${esc(t.ib[k])}</th>`).join("")}<th></th></tr>
   ${L.map((x,i)=>{const p=L[i-1];return `<tr><td>${esc(x.date)}</td>${IBK.map(k=>{const d=p&&x[k]!=null&&p[k]!=null?+(x[k]-p[k]).toFixed(1):null;
     return `<td>${esc(x[k]??"—")} ${d?`<small style="color:${(k==="muscle"||k==="score")===(d>0)?"#42522a":"#e0703f"}">(${d>0?"+":""}${d})</small>`:""}</td>`}).join("")}
     <td><button class="btn red" onclick="delIb('${esc(x.date)}')">${esc(t.del)}</button></td></tr>`}).join("")}</table></div>
   <div class="card"><h3>➕ ${esc(t.newMeasure)}</h3><div class="row"><input type="date" id="ib_date" value="${today()}">
   ${IBK.map(k=>`<label>${esc(t.ib[k])}<br><input class="small" id="ib_${k}" type="number" step="0.1"></label>`).join("")}<button class="btn" onclick="addIb()">${esc(t.save)}</button></div></div>`;
  $("#main").innerHTML=h;}
async function addIb(){const e={date:$("#ib_date").value};IBK.forEach(k=>{const v=$("#ib_"+k).value;if(v!=="")e[k]=+v;});
  const c=client();c.inbody=(c.inbody||[]).filter(x=>x.date!==e.date);c.inbody.push(e);await save();inbody();}
async function delIb(d){if(!await ask(T().delIb))return;const c=client();c.inbody=c.inbody.filter(x=>x.date!==d);await save();inbody();}

// ---------- clients + nutrition ----------
function clients(){const t=T(),c=client(),w=c.weight||70;
  let h=`<div class="card"><h2>👥 ${esc(cname(c))}</h2><div class="cols">
   <label>${esc(t.name)}<br><input id="c_name" value="${esc(c.name)}"></label><label>${esc(t.age)}<br><input id="c_age" type="number" value="${esc(c.age??"")}"></label>
   <label>${esc(t.height)}<br><input id="c_height" type="number" value="${esc(c.height??"")}"></label><label>${esc(t.curWeight)}<br><input id="c_weight" type="number" step="0.1" value="${esc(c.weight??"")}"></label>
   <label>${esc(t.goal)}<br><input id="c_goal" value="${esc(c.goal)}" style="width:100%"></label><label>${esc(t.equipment)}<br><input id="c_equip" value="${esc(c.equipment)}" style="width:100%"></label></div>
   <label>${esc(t.cnotes)}<br><textarea id="c_notes" rows="3" style="width:100%">${esc(c.notes)}</textarea></label>
   <div class="row"><button class="btn" onclick="saveClient()">💾 ${esc(t.save)}</button>${DB.clients.length>1?`<button class="btn red" onclick="delClient()">${esc(t.delClient)}</button>`:""}</div></div>
   <div class="card"><h3>🍗 ${esc(t.nutrition)}</h3><p>${esc(t.protein)}: <b class="green">${Math.round(w*1.5)}–${Math.round(w*1.6)} ${t.g}</b> (${esc(t.perKg)})<br>
   ${esc(t.steps)}: <b class="green">8,000+</b> ${esc(t.perDay)} • ${esc(t.water)}: <b class="green">${(w*0.035).toFixed(1)} ${t.liters}</b><br>
   <span class="muted">${esc(t.deficit)}</span></p></div>
   <div class="card"><h3>➕ ${esc(t.newClient)}</h3><div class="row"><input id="n_name" placeholder="${esc(t.name)}"><button class="btn" onclick="addClient()">${esc(t.add)}</button></div></div>`;
  $("#main").innerHTML=h;}
async function saveClient(){const c=client();c.name=$("#c_name").value;["age","height","weight"].forEach(k=>c[k]=+$("#c_"+k).value||null);
  c.goal=$("#c_goal").value;c.equipment=$("#c_equip").value;c.notes=$("#c_notes").value;await save();go("clients");}
async function addClient(){const n=$("#n_name").value.trim();if(!n)return;const id="c"+Date.now();
  DB.clients.push({id,name:n,age:null,height:null,weight:null,goal:"",equipment:"",notes:"",sessions:[],inbody:[]});DB.current=id;await save();go("clients");}
async function delClient(){if(!await ask(T().delClientQ.replace("{n}",cname(client()))))return;DB.clients=DB.clients.filter(c=>c.id!==DB.current);DB.current=DB.clients[0].id;await save();go("clients");}

$("#clientSel").onchange=e=>{DB.current=e.target.value;save();go(TAB);};

addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
load().then(()=>{applyLang();const h=location.hash.slice(1);go(TABK.includes(h)?h:"programs");});

// ---------- installed app: offline copy and updates ----------
if("serviceWorker" in navigator&&!SERVER&&!window.claude?.use){
  addEventListener("load",()=>{
    navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
    navigator.serviceWorker.ready.then(r=>r.active.postMessage("sync"));});
  // iPhone keeps the app in memory, so on coming back look for a new version and load it
  const files=["./",...[...document.querySelectorAll("script[src]")].map(s=>s.src)];
  const read=()=>Promise.all(files.map(f=>fetch(f,{cache:"no-cache"}).then(r=>r.ok?r.text():Promise.reject()))).then(t=>t.join("")).catch(()=>null);
  let seen=read();
  document.addEventListener("visibilitychange",async()=>{
    if(document.visibilityState!=="visible")return;
    const old=await seen,now=await read();
    if(!old){seen=Promise.resolve(now);return;}
    if(now&&now!==old&&!$("#modal").classList.contains("open"))location.reload();});
}
