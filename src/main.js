import './styles.css';
import { DATA } from './data.js';
import { AR } from './ar.js';

// Product photos live in src/assets/images; keys are the file names without extension.
const urls = import.meta.glob('./assets/images/*.{jpg,png}', { eager: true, query: '?url', import: 'default' });
const IMG = Object.fromEntries(Object.entries(urls).map(([p, u]) => [p.split('/').pop().replace(/\.\w+$/, ''), u]));
/* ===== Configuration ===== */
// Set VITE_SALES_EMAIL in Vercel (Project Settings > Environment Variables) or in .env
const SALES_EMAIL = import.meta.env.VITE_SALES_EMAIL || "DnF_Admin3@pollisum.com";
const CC_EMAIL = import.meta.env.VITE_CC_EMAIL ?? "fabrication@pollisum.com";
const COMPANY="Pollisum Fabrication Pte Ltd";
document.getElementById('brandLogo').src=IMG.brand_logo;

const FAM=DATA.fam, CATS=[...new Set(FAM.map(f=>f.cat))];
const BYCODE={};FAM.forEach(f=>f.models.forEach(m=>BYCODE[m.code]={fam:f,m}));
const TEST_IMGS=["c_loadtest1","c_loadtest2","c_loadtest3","c_loadtest4","c_loadtest5"];
const LIFT_IMGS=["c_liftframe","c_spreader","c_liftframe2","c_liftframe3","c_liftoffset","c_magnetic","c_liftbarge","c_sbsling","c_liftrect","c_sbprecast","c_sbwall"];
const LIFT_GROUPS=[["c_liftframe","c_liftbarge","c_liftrect","c_liftframe2","c_liftframe3","c_sbsling","c_sbprecast"],["c_spreader","c_liftoffset","c_magnetic","c_sbwall"]];
const GEAR_IMGS=["c_chainblock","c_shackles"];
const ROLL_IMGS=["c_rolling","c_svc_rolling","c_svc_bending","c_svc_pressbrake","c_svc_punching","c_svc_shearing","c_svc_cutting"];
const SVC_IMGS=["c_watersilo","c_endplate","c_corbel","c_corbel2","c_mudtank","c_platform1"];
const CUSTOM_TYPES=["Custom-made concrete bucket","Lifting bucket","Forklift-pocket bucket","Self-dumping hopper / skip bucket","Twin discharge hopper","Material / storage cage","Water tank","Trolley","Other custom item","Not sure"].concat([]);
const TAB_TEXT={
 custom:{},
 svc:{app:['Intended application / use','e.g. water storage at a construction site'],spec:['Other specifications','e.g. wall thickness, access ladder, paint colour']},
 roll:{app:['Intended application / use','e.g. rolling 12 mm plate to 1200 mm diameter'],spec:['Material grade and thickness','e.g. S275 plate, 12 mm thick, rolled to 600 mm radius'],swl:null},
 lift:{unsure:['I\'m not sure about the specifications — please recommend','Tell us the load, span and lifting points and our team will design it.'],app:['What will it lift?','e.g. 25 ton precast beams, 12 m long'],spec:['Span, lifting points and headroom','e.g. 6 m span, 4 lifting points, 2 m headroom']},
 gear:{unsure:['I\'m not sure about the specifications — please recommend','Our team will suggest the suitable size and capacity for your lift.'],app:['Intended application / use','e.g. rigging steel plates on site'],spec:['Length, legs and end fittings','e.g. 4 m, 2 legs, hook and master link']},
 cal:{unsure:['I\'m not sure what is needed — please advise','Our team will advise the suitable calibration and certificate.'],app:['Equipment the load cell is used with','e.g. crane load monitoring, spreader beam load test'],spec:['Brand, model, serial number and certificate needed','e.g. brand and model, calibration certificate required'],swl:'Load cell capacity'},
 test:{unsure:['I\'m not sure what is needed — please advise','Our team will advise the suitable test load, inspection and certificate.'],app:['Item to be tested or inspected','e.g. 3 ton spreader beam, 6 m long'],spec:['Test load and certificate requirements','e.g. 125% proof load, witnessed'],swl:'SWL / WLL of the item'}
};
const MODES={
 custom:{name:'Custom-Made',types:CUSTOM_TYPES,quick:c=>!LIFT_IMGS.includes(c.img)&&!SVC_IMGS.includes(c.img)&&!ROLL_IMGS.includes(c.img)&&!GEAR_IMGS.includes(c.img)&&!TEST_IMGS.includes(c.img),hide:[],csv:'Custom',list:'Custom Items in your Enquiry',add:'Add a Custom Item',edit:'Edit Custom Item',empty:'No custom items yet.',toast:'Custom item added'},
 svc:{name:'Other Fabrication Services',intro:'Circular water silos, waterstop end plates, steel corbels, mud tanks, steel platforms and customised steel fabrication, made to your drawings.',types:["Circular water silo","Waterstop end plate","Steel corbel","Mud tank","Steel platform","Customised steel fabrication","Other fabrication service"],quick:c=>SVC_IMGS.includes(c.img),hide:[],csv:'Fabrication service',list:'Other Fabrication Services in Your Enquiry',add:'Add Other Fabrication Service',edit:'Edit Other Fabrication Service',empty:'No fabrication services yet.',toast:'Service added'},
 roll:{name:'Rolling & Bending Service',intro:'Plate rolling, bending, press braking, punching, shearing and cutting, done on our own machines to your drawings.',types:["Rolling","Bending","Press braking","Punching","Shearing","Cutting","Other service"],quick:c=>ROLL_IMGS.includes(c.img),hide:[],csv:'Rolling / bending service',list:'Rolling & Bending Services in Your Enquiry',add:'Add Rolling or Bending Service',edit:'Edit Rolling or Bending Service',empty:'No services yet.',toast:'Service added'},
 lift:{name:'Lifting Frame & Spreader Beam',types:["Lifting frame","Spreader beam"],quick:c=>LIFT_IMGS.includes(c.img),hide:[],csv:'Lifting frame / spreader beam',list:'Lifting Frame / Spreader Beam Items in your Enquiry',add:'Add a Lifting Frame or Spreader Beam',edit:'Edit Item',empty:'No lifting frames or spreader beams yet.',toast:'Item added'},
 gear:{name:'Lifting Gears',types:["Wire rope sling","Wire rope","Chain sling","Chain block","Webbing sling","Round sling","Shackle","Snatch block","Hook","Eyebolt","Lifting clamp","Lifting beam","Other lifting gear"],quick:c=>GEAR_IMGS.includes(c.img),hide:['dims','cap','mat'],csv:'Lifting gear',list:'Lifting Gears in your Enquiry',add:'Add a Lifting Gear',edit:'Edit Lifting Gear',empty:'No lifting gears yet.',toast:'Lifting gear added'},
 cal:{name:'Load Cell Calibration',intro:'Calibration of load cells and load measuring equipment. Tell us the capacity, brand and model, and the certificate you need.',types:['Load cell','Load cell with handheld indicator','Crane scale / dynamometer','Load monitoring system','Other calibration item'],hide:['dims','cap','mat'],csv:'Load cell calibration',list:'Load Cell Calibration Items in your Enquiry',add:'Add a Load Cell Calibration',edit:'Edit Load Cell Calibration',empty:'No load cell calibration items yet.',toast:'Item added'},
 test:{name:'Load Testing & Visual Inspection',intro:'Proof load testing and visual inspection of lifting equipment such as buckets, lifting frames, spreader beams and lifting gear. All load tests are conducted at our yard.',types:["Lifting gear (sling, shackle, hook)","Spreader beam / lifting frame","Crane","Hoist / chain block","Bucket / cage / other equipment"],quick:c=>TEST_IMGS.includes(c.img),hide:['dims','cap','mat'],csv:'Load testing',list:'Load Tests and Inspections in your Enquiry',add:'Add an Item for Load Testing or Inspection',edit:'Edit Load Test / Inspection',empty:'No load tests or inspections yet.',toast:'Load test / inspection added'}
};
const modeOf=c=>c.kind&&MODES[c.kind]?c.kind:'custom';
const inMode=m=>S.customs.filter(c=>modeOf(c)===m);
const modeLabel=c=>modeOf(c)==='custom'?'':MODES[modeOf(c)].csv+' – ';
const S={step:0,tab:'std',cat:'All',sel:{},customs:[],cust:{},ref:null,editing:null,draft:null,files:[]};
const $=s=>document.querySelector(s);
// Progress is kept for this browser tab only, so a reload or app switch does not lose the selection.
const SL={};
const PK='pe_progress',MK='pe_contact';
const store={get:k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}},del:k=>{try{sessionStorage.removeItem(k)}catch{}}};
const mem={get:k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},del:k=>{try{localStorage.removeItem(k)}catch{}}};
function saveProgress(){
 if(S.step===4||(!itemCount()&&S.step===0&&!Object.keys(S.cust).length)){store.del(PK);return}
 const {bad,...cust}=S.cust;
 store.set(PK,{step:S.step,tab:S.tab,cat:S.cat,sel:S.sel,customs:S.customs,cust});
}
function restoreProgress(){
 const p=store.get(PK);if(!p)return;
 try{
  if(p.sel&&typeof p.sel==='object')S.sel=Object.fromEntries(Object.entries(p.sel).filter(([c,q])=>BYCODE[c]&&Number.isInteger(q)&&q>0));
  if(Array.isArray(p.customs))S.customs=p.customs.filter(c=>c&&typeof c==='object');
  if(p.cust&&typeof p.cust==='object')S.cust=p.cust;
  if(typeof p.tab==='string'&&(p.tab==='std'||MODES[p.tab]))S.tab=p.tab;
  if(typeof p.cat==='string')S.cat=p.cat;
  S.step=Number.isInteger(p.step)&&p.step>=0&&p.step<=3?p.step:0;
  if(S.step>0&&!itemCount())S.step=S.step===1?1:0;
  history.replaceState({step:S.step},'');
 }catch{store.del(PK)}
}

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STEPS=["Enquiry type","Choose items","Your details","Review & send"];
let T;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(T);T=setTimeout(()=>t.classList.remove('show'),1800)}
const totalStd=()=>Object.values(S.sel).reduce((a,b)=>a+b,0);
const totalAll=()=>totalStd()+S.customs.reduce((a,c)=>a+c.qty,0);
const itemCount=()=>Object.keys(S.sel).length+S.customs.length;

function stepper(){return `<ol class="steps">${STEPS.map((s,i)=>`<li class="${i===S.step?'on':i<S.step?'done':''}"><span class="n">${i+1}</span><span class="l">${s}</span></li>`).join('')}</ol><p class="stepnow">Step ${S.step+1} of ${STEPS.length} · ${STEPS[S.step]}</p>`}
const FILEOBJ=new Map();
// Uploads attached files (saved enquiry only) straight to private storage; returns names that failed.
async function uploadFiles(ref){
 const names=[...new Set(S.customs.flatMap(c=>c.files))],fail=[];S.upl={ok:0,fail:[]};
 for(const n of names){const f=FILEOBJ.get(n);if(!f){fail.push(n);continue}
  try{const r=await fetch('/api/upload',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ref,name:f.name,size:f.size})});const j=await r.json();if(!r.ok||!j.ok)throw 0;
   const fd=new FormData();fd.append('cacheControl','3600');fd.append('',f);const u=await fetch(j.url,{method:'PUT',headers:{'x-upsert':'true'},body:fd});if(!u.ok)throw 0;S.upl.ok++}catch(e){fail.push(n)}}
 S.upl.fail=fail;return fail}
async function postSales(payload){
 try{
  const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  const j=await r.json().catch(()=>({}));
  S.emailed=j.emailed!==false;
  return r.ok&&j.ok===true;
 }catch(e){return false}
}
function go(n){S.step=n;S.sheet=false;if(!history.state||history.state.step!==n)history.pushState({step:n},'');render();window.scrollTo({top:0})}
// Browser back / forward arrows move between the steps instead of leaving the page.
history.replaceState({step:0},'');
window.addEventListener('popstate',e=>{const n=e.state&&Number.isInteger(e.state.step)?e.state.step:0;if(n>0&&!itemCount()&&n!==1){S.step=1}else S.step=n;if(S.step===1&&!S.tab)S.tab='std';render();window.scrollTo({top:0})});

function render(){
 const a=$('#app');
 let h='';
 if(S.step<4&&S.step>=0&&S.step!=='done')h+=stepper();
 if(S.step===0)h+=vType();
 else if(S.step===1)h+=vItems();
 else if(S.step===2)h+=vDetails();
 else if(S.step===3)h+=vReview();
 else if(S.step===4)h+=vDone();
 a.innerHTML=h+`<div class="foot">${COMPANY} · Tel (65) 6755 7600 · www.pollisum.com<br>Enquiry only — no payment is taken. Prices are confirmed in our quotation.<br><a href="/privacy.html" target="_blank" rel="noopener" style="color:inherit">Privacy notice</a><br><small style="opacity:.55">Version ${__BUILD__}</small></div>`;
 bind();
 {const tb=document.querySelector('.tabs'),on=tb&&tb.querySelector('.tab.on');if(on&&on.offsetLeft+on.offsetWidth>tb.clientWidth)tb.scrollLeft=on.offsetLeft-12}
 document.body.classList.toggle('sheet-open',!!(S.sheet&&itemCount()&&S.step===1));
 saveProgress();
}

/* ---------- Step 1: type ---------- */
function vType(){return `
<h1>What do you need?</h1>
<p class="lead">Pick one. We send you a quotation.</p>
<p class="purpose">Start here. You can add the other kind later.</p>
<div class="big2">
 <button class="choice" data-type="std"><div class="collage">${['superbucket','q_sb','q_sdcb','q_mc'].map(k=>`<img loading="lazy" decoding="async" src="${IMG[k]}" alt="">`).join('')}</div><h2>Standard Bucket</h2><p>Pick from our catalogue of buckets, hoppers, racks and cages.</p><span class="go">Browse the catalogue →</span></button>
 <button class="choice" data-type="custom"><img loading="lazy" decoding="async" src="${IMG.c_liftbucket}" alt=""><h2>Custom-Made Bucket</h2><p>Need a different size? Tell us what you need and we will design it.</p><span class="go">Describe what you need →</span></button>
 <button class="choice" data-type="svc"><img loading="lazy" decoding="async" src="${IMG.c_corbel}" alt=""><h2>Other Fabrication Services</h2><p>Water silos, end plates, corbels, mud tanks and customised steel fabrication.</p><span class="go">Describe what you need →</span></button>
 <button class="choice" data-type="lift"><img loading="lazy" decoding="async" src="${IMG.c_liftcard}" alt=""><h2>Lifting Frame &amp; Spreader Beam</h2><p>Tell us the load, span and lifting points and we will design it.</p><span class="go">Describe what you need →</span></button>
 <button class="choice" data-type="gear"><img loading="lazy" decoding="async" src="${IMG.c_chainblock}" alt=""><h2>Lifting Gears</h2><p>Slings, shackles, hooks, eyebolts, clamps and other lifting gear.</p><span class="go">Describe what you need →</span></button>
 <button class="choice" data-type="test"><img loading="lazy" decoding="async" src="${IMG.c_loadtest1}" alt=""><h2>Load Testing &amp; Visual Inspection</h2><p>Proof load test, visual inspection and certification for your lifting gear and equipment.</p><span class="go">Request a test or inspection →</span></button>
 <button class="choice" data-type="cal"><img loading="lazy" decoding="async" src="${IMG.c_loadtest3}" alt=""><h2>Load Cell Calibration</h2><p>Calibration of load cells and load measuring equipment. Tell us the capacity, brand and model.</p><span class="go">Request a calibration →</span></button>
 <button class="choice" data-type="roll"><img loading="lazy" decoding="async" src="${IMG.c_svc_bending}" alt=""><h2>Rolling &amp; Bending Service</h2><p>Plate rolling, bending, press braking, punching, shearing and cutting.</p><span class="go">Describe what you need →</span></button>
</div>`}

/* ---------- Step 2: items ---------- */
function vItems(){
 const cnt=itemCount();
 return `
<h1>Choose your items</h1>
<p class="purpose">Select the models you want and set quantities, or describe a custom-made item. Everything you pick is collected for your quotation.</p>
<div class="tabs" role="tablist">
 <button class="tab ${S.tab==='std'?'on':''}" data-tab="std">Standard Bucket${Object.keys(S.sel).length?`<span class="badge">${Object.keys(S.sel).length}</span>`:''}</button>
 ${['custom','svc','roll','lift','gear','test','cal'].map(k=>`<button class="tab ${S.tab===k?'on':''}" data-tab="${k}">${MODES[k].name.replace('&','&amp;')}${inMode(k).length?`<span class="badge">${inMode(k).length}</span>`:''}</button>`).join('\n ')}
</div>
${S.tab==='std'?`<details class="about"><summary>About our buckets and cages</summary><ul>
<li><b>Concrete bucket:</b> delivers concrete by crane through a bottom valve. Square types suit filling forms and bulk moves; round types suit pouring.</li>
<li><b>Sand bucket:</b> for sand, gravel, debris and scrap, with a low loading height.</li>
<li><b>Man cage / rescue man cage:</b> carries personnel and tools safely; the rescue cage also takes a stretcher.</li>
<li><b>Sizes:</b> standard buckets are 0.5 to 2.5 m³. Larger sizes are made to order.</li></ul></details>`:''}
${S.tab==='std'?vStd():vCustom(S.tab)}
<div class="bar"><div class="wrap">
 ${S.sheet&&cnt?`<div class="sheet" role="dialog" aria-label="Selected items"><div class="sheet-h"><b>Your selection</b><button class="sheet-x" id="sheetX" aria-label="Close">✕</button></div>${Object.entries(S.sel).map(([code,q])=>`<div class="sheet-r"><span><b>${code}</b> × ${q}<small>${esc(BYCODE[code].fam.name)}</small></span><button data-rmstd="${code}" aria-label="Remove ${code}">Remove</button></div>`).join('')}${S.customs.map((c,i)=>`<div class="sheet-r"><span><b>${esc(c.type)}</b> × ${c.qty}<small>${esc(MODES[modeOf(c)].name)}</small></span><button data-rmc="${i}" aria-label="Remove ${esc(c.type)}">Remove</button></div>`).join('')}</div>`:''}
 <div class="sum">${cnt?`<button class="sumbtn" id="sumBtn" aria-expanded="${!!S.sheet}"><b>${cnt} item${cnt>1?'s':''}</b> · ${totalAll()} unit${totalAll()>1?'s':''} <span class="rv">${S.sheet?'Hide ▾':'Review ▴'}</span></button>`:'Nothing selected yet'}</div>
 <div style="display:flex;gap:10px"><button class="btn" data-go="0">Back</button><button class="btn pri" id="toDetails">Continue</button></div>
</div></div>`}

function card(f,m){
 const q=S.sel[m.code],on=!!q;
 const rows=[['SWL',m.swl],['Size',m.dims]];
 if(m.outlet)rows.push(['Outlet',m.outlet]);
 if(m.extra&&!/^(Round|Square)$/.test(m.extra))rows.push(['',m.extra]);
 rows.push(['Own weight',m.self]);
 return `<div class="card ${on?'sel':''}" tabindex="0" role="button" aria-pressed="${on}" data-code="${m.code}">
 <div class="tick">${on?'✓':''}</div>
 <div class="body">
  <div><div class="code">${m.code}${/^(Round|Square)$/.test(m.extra||'')?` <span class="tag">${m.extra}</span>`:''}</div>
  <div class="capline"><span class="cap">${esc(m.cap)}</span><span style="color:var(--mute);font-size:13px">capacity</span></div></div>
  <dl class="specs">${rows.map(r=>r[0]?`<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`:`<dd style="grid-column:1/-1;text-align:left;color:var(--mute)">${esc(r[1])}</dd>`).join('')}</dl>
  <div class="pick">${on?`<div class="stepper"><label>Quantity</label><div class="qty"><button data-q="-1" aria-label="Decrease quantity">−</button><input type="number" min="1" max="999" value="${q}" aria-label="Quantity for ${m.code}"><button data-q="1" aria-label="Increase quantity">+</button></div></div>`:`<button class="btn" tabindex="-1">Select this model</button>`}</div>
 </div></div>`}

function vStd(){
 const fams=FAM.filter(f=>S.cat==='All'||f.cat===S.cat);
 return `<div class="chips">${['All',...CATS].map(c=>`<button class="chip ${S.cat===c?'on':''}" data-cat="${c}">${c}</button>`).join('')}</div>`+
 fams.map(f=>`<section class="fam"><div class="fam-head"><div class="fph"><img data-zoomfam="${esc(f.name)}" src="${IMG[f.img]}" alt="${esc(f.name)}" loading="lazy" decoding="async" title="Tap to enlarge"></div><div class="ftxt"><h2>${f.name}</h2><p>${esc(f.desc)}</p>${f.note?`<p class="note">${esc(f.note)}</p>`:''}<span class="pickhint">Choose a size below</span></div></div>
 <div class="grid">${f.models.map(m=>card(f,m)).join('')}</div></section>`).join('')+
 `<div class="panel" style="text-align:center"><b>Can't find the right size?</b><p style="margin:4px 0 12px;color:var(--mute)">We fabricate to your requirements.</p><button class="btn" data-tab="custom">Request a custom-made item</button></div>`}

function vCustom(mode){
 const d=S.draft||(S.draft=newDraft());
 const M=MODES[mode],mine=S.customs.map((c,i)=>[c,i]).filter(([c])=>modeOf(c)===mode),TYPES=M.types;
 const ns=d.unsure;const TT=TAB_TEXT[mode]||{};
 return `
<div class="purpose" style="margin-bottom:12px">${M.intro?M.intro+' ':''}Describe what you need. If you are not sure about the technical details, tick the recommendation box and we will advise.</div>
${mine.length?`<h2>${M.list}</h2><div class="list">${mine.map(([c,i])=>`<div class="item"><img src="${IMG[c.img||'c_liftframe']}" alt=""><div class="t"><b>${esc(c.type)} × ${c.qty}</b><span>${esc(customSummary(c))}</span></div><button class="btn sm" data-editc="${i}">Edit</button><button class="btn sm" data-delc="${i}" aria-label="Remove">✕</button></div>`).join('')}</div>`:''}
<div class="panel">
 <h2>${S.editing!==null?M.edit:M.add}</h2>
${M.quick?` <p style="margin:0;color:var(--mute);font-size:14px">Start from something similar in our past work (optional):</p>
 ${(mode==='lift'?[['Lifting Frame',LIFT_GROUPS[0]],['Spreader Beam',LIFT_GROUPS[1]]]:[['',null]]).map(([h,g])=>`${h?`<h3 class="qh">${h}</h3>`:''}<div class="quick big${mode==='lift'?' top':mode==='gear'?' contain':''}">${DATA.custom.filter(M.quick).filter(c=>!g||g.includes(c.img)).map(c=>`<button data-quick="${c.img}" style="flex:none;width:${Math.min(440,Math.max(c.desc?(mode==='gear'?190:250):0,Math.round((AR[slideOf(c)]||1.33)*(mode==='gear'?230:210))))}px;max-width:100%" class="${d.img===c.img?'on':''}${c.desc?' hd':''}"><img src="${IMG[slideOf(c)]}" alt="${c.name}" title="${c.name}">${c.more?`<span class="sl" data-sl="-1" data-for="${c.img}">‹</span><span class="sl r" data-sl="1" data-for="${c.img}">›</span><span class="dots">${slides(c).map((x,i)=>`<i class="${i===(SL[c.img]||0)?'on':''}"></i>`).join('')}</span>`:''}${c.desc?`<span class="qd"><b>${esc(c.name)}</b>${esc(c.desc)}</span>`:''}</button>`).join('')}</div>`).join('')}`:''}
 <div class="form">
  <div class="f ${d.bad?.type?'bad':''}"><label>What type of item? <small>(required)</small></label><select id="c_type"><option value="">Select…</option>${TYPES.map(t=>`<option ${d.type===t?'selected':''}>${t}</option>`).concat(d.type&&!TYPES.includes(d.type)?[`<option selected>${esc(d.type)}</option>`]:[]).join('')}</select><div class="err">Please choose or select a starting point above.</div></div>
  <div class="f"><label>Quantity</label><div class="qty"><button data-cq="-1" type="button" aria-label="Decrease">−</button><input type="number" id="c_qty" min="1" max="999" value="${d.qty}"><button data-cq="1" type="button" aria-label="Increase">+</button></div></div>
  <div class="f full"><label class="recommend"><input type="checkbox" id="c_unsure" ${ns?'checked':''}><span><b>${(TT.unsure||["I'm not sure about the specifications — please recommend","Our team will suggest suitable dimensions and capacity based on your application."])[0]}</b><span>${(TT.unsure||["","Our team will suggest suitable dimensions and capacity based on your application."])[1]}</span></span></label></div>
  ${mode==='test'||mode==='insp'?`<div class="f"><label>Service required</label><select id="c_test">${(mode==='insp'?['','On-site inspection','Re-certification','PE inspection / testing','Not sure, please advise']:['','Proof load test with certificate','Load test and visual inspection','Visual inspection only','Re-test / re-certification','Not sure, please advise']).map(o=>`<option value="${o}" ${d.test===o?'selected':''}>${o||'Select…'}</option>`).join('')}</select></div>
  ${mode==='test'?(d.test==='Visual inspection only'?`<div class="f"><label>Where will the inspection be done?</label><div class="fixed">At client site.</div></div>
  <div class="f full"><label>Site address / location <small>(for the inspection)</small></label><input type="text" id="c_site" value="${esc(d.site)}" placeholder="e.g. project name, street address, contact at site"></div>`:`<div class="f"><label>Where will the test be done?</label><div class="fixed">Pollisum yard. All load tests are conducted at our yard.</div></div>`):`<div class="f"><label>Where will the inspection be done?</label><select id="c_where">${['','At our site (customer premises)','At Pollisum workshop','Not sure'].map(o=>`<option value="${o}" ${d.where===o?'selected':''}>${o||'Select…'}</option>`).join('')}</select></div>`}`:''}
  <div class="f full"><label>${(TT.app||['Intended application / use'])[0]}${TT.app?'':' <small>(what will it be used for?)</small>'}</label><input type="text" id="c_app" value="${esc(d.app)}" placeholder="${(TT.app||[0,'e.g. lifting concrete to a 10th-floor slab'])[1]}"></div>
  ${M.hide.includes('dims')?'':`  <div class="f full"><label>Dimensions in mm <small>(if known)</small></label><div class="row3">
   <input type="number" id="c_l" placeholder="Length" value="${esc(d.l)}" ${ns?'disabled':''}><input type="number" id="c_w" placeholder="Width" value="${esc(d.w)}" ${ns?'disabled':''}><input type="number" id="c_h" placeholder="Height" value="${esc(d.h)}" ${ns?'disabled':''}><input type="number" id="c_dia" placeholder="Diameter" value="${esc(d.dia)}" ${ns?'disabled':''}></div></div>`}
  ${M.hide.includes('cap')?'':`  <div class="f"><label>Capacity <small>(m³, if known)</small></label><input type="number" step="any" id="c_cap" value="${esc(d.cap)}" ${ns?'disabled':''} placeholder="e.g. 1.5"></div>`}
  <div class="f"><label>${TT.swl||'Required SWL / WLL'} <small>(if known)</small></label><div class="row2"><input type="number" step="any" id="c_swl" value="${esc(d.swl)}" ${ns?'disabled':''} placeholder="e.g. 3"><select id="c_swlu" ${ns?'disabled':''}><option ${d.swlu==='ton'?'selected':''}>ton</option><option ${d.swlu==='kg'?'selected':''}>kg</option></select></div></div>
  ${M.hide.includes('mat')?'':`  <div class="f"><label>Material <small>(if known)</small></label><select id="c_mat" ${ns?'disabled':''}>${['','Mild steel','Galvanised','Other'].map(o=>`<option value="${o}" ${d.mat===o?'selected':''}>${o||'Not specified'}</option>`).join('')}</select></div>`}
  <div class="f"><label>${(TT.spec||['Other specifications'])[0]} <small>(optional)</small></label><input type="text" id="c_spec" value="${esc(d.spec)}" placeholder="${(TT.spec||[0,'e.g. forklift pockets, paint colour'])[1]}"></div>
  <div class="f full"><label>Additional remarks</label><textarea id="c_rem" placeholder="Anything else we should know?">${esc(d.rem)}</textarea></div>
  <div class="f full"><label>Drawing, sketch, photo or reference <small>(optional)</small></label>
   <div class="drop"><input type="file" id="c_files" multiple accept="image/*,.pdf,.dwg,.dxf,.doc,.docx,.xls,.xlsx"><div style="margin-top:6px">Photos and drawings are uploaded with your enquiry when you submit (up to 10 files, 15 MB each).</div>
   <ul class="files">${d.files.map(n=>`<li>📎 ${esc(n)}</li>`).join('')}</ul></div></div>
 </div>
 <div class="actions" style="justify-content:flex-start;margin-bottom:0">
  <button class="btn pri" id="addCustom">${S.editing!==null?'Save changes':'Add to enquiry'}</button>
  ${S.editing!==null?'<button class="btn" id="cancelEdit">Cancel</button>':''}
 </div>
</div>
${!mine.length?`<div class="empty"><span class="ic">🛠️</span>${M.empty} Fill in the form above and press “Add to enquiry”.</div>`:''}`}
function newDraft(){return{test:'',where:'',site:'',type:'',img:null,qty:1,unsure:false,app:'',l:'',w:'',h:'',dia:'',cap:'',swl:'',swlu:'ton',mat:'',spec:'',rem:'',files:[],bad:{}}}
function customSummary(c){
 if(c.unsure)return 'Recommendation requested'+(c.app?' · '+c.app:'');
 const p=[];if(c.test)p.push(c.test);if(c.where)p.push(c.where);if(c.site)p.push(c.site);
 const dim=[c.l&&'L'+c.l,c.w&&'W'+c.w,c.h&&'H'+c.h,c.dia&&'Ø'+c.dia].filter(Boolean).join(' × ');
 if(dim)p.push(dim+' mm');if(c.cap)p.push(c.cap+' m³');if(c.swl)p.push('SWL '+c.swl+' '+c.swlu);if(c.mat)p.push(c.mat);
 if(c.app)p.push(c.app);
 return p.join(' · ')||'Details to be confirmed';
}
function readDraft(){
 const d=S.draft;if(!d)return;
 const g=id=>{const e=document.getElementById(id);return e?e.value:null};
 const set=(k,id)=>{const v=g(id);if(v!==null)d[k]=v};
 set('type','c_type');set('test','c_test');set('where','c_where');set('site','c_site');if(S.tab==='test')d.where=d.test==='Visual inspection only'?'At client site':'Pollisum yard';set('app','c_app');set('l','c_l');set('w','c_w');set('h','c_h');set('dia','c_dia');set('cap','c_cap');set('swl','c_swl');set('swlu','c_swlu');set('mat','c_mat');set('spec','c_spec');set('rem','c_rem');
 const q=g('c_qty');if(q!==null)d.qty=Math.max(1,Math.min(999,parseInt(q)||1));
 const u=document.getElementById('c_unsure');if(u)d.unsure=u.checked;
}

/* ---------- Step 3: details ---------- */
const KB={email:'inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false"',phone:'inputmode="tel"',company:'autocapitalize="words"',contact:'autocapitalize="words"',project:'autocapitalize="sentences"',location:'autocapitalize="words"'};
const FIELDS=[['company','Company name','text',1],['contact','Contact person','text',1],['email','Email for confirmation','email',0],['phone','Contact number','tel',1],['project','Project name / reference','text',0],['location','Delivery / site location','text',0],['date','Required delivery date','date',0]];
function vDetails(){
 const c=S.cust;
 return `
<h1>Your details</h1>
<p class="purpose">So our sales team knows who to contact and where the items are needed.</p>
<div class="panel"><div class="form">
${FIELDS.map(([k,l,t,req])=>`<div class="f ${c.bad?.[k]?'bad':''}"><label for="d_${k}">${l} ${req?'<small>(required)</small>':'<small>(optional)</small>'}</label><input id="d_${k}" type="${t}" value="${esc(c[k])}" ${k==='date'?'min="'+new Date().toISOString().slice(0,10)+'"':''} autocomplete="${({company:'organization',contact:'name',email:'email',phone:'tel'})[k]||'off'}" ${KB[k]||''}><div class="err">${k==='email'?'Please enter a valid email address.':'This field is required.'}</div></div>`).join('')}
<div class="f full"><label for="d_remarks">Additional remarks <small>(optional)</small></label><textarea id="d_remarks">${esc(c.remarks)}</textarea></div>
</div></div>
<label class="remember"><input type="checkbox" id="d_remember" ${S.remember===false?'':'checked'}> Remember my company and contact details on this device for next time</label>
<p class="privacy-note">We use these details only to prepare your quotation and contact you about this enquiry. <a href="/privacy.html" target="_blank" rel="noopener">Read our privacy notice</a>.</p>
<div class="nav"><button class="btn" data-go="1">Back</button><button class="btn pri" id="toReview">Review enquiry</button></div>`}

function readDetails(){const rm=document.getElementById('d_remember');if(rm)S.remember=rm.checked;FIELDS.forEach(([k])=>{const e=document.getElementById('d_'+k);if(e)S.cust[k]=e.value.trim()});const r=document.getElementById('d_remarks');if(r)S.cust.remarks=r.value.trim()}
function validateDetails(){
 readDetails();const bad={};
 FIELDS.forEach(([k,,,req])=>{if(req&&!S.cust[k])bad[k]=1});
 if(S.cust.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(S.cust.email))bad.email=1;
 S.cust.bad=bad;return !Object.keys(bad).length}

/* ---------- Step 4: review ---------- */
function stdRows(){return Object.entries(S.sel).map(([code,q])=>{const {fam,m}=BYCODE[code];return{code,fam:fam.name,cap:m.cap,swl:m.swl,dims:m.dims+(m.outlet?' · outlet '+m.outlet:''),qty:q,img:fam.img}})}
function summaryHTML(forSheet){
 const c=S.cust,std=stdRows();
 return `
${std.length?`<h3 style="margin:18px 0 6px">Standard items</h3><div style="overflow-x:auto"><table class="t"><thead><tr><th>#</th><th>Model</th><th>Product</th><th>Capacity</th><th>SWL</th><th>Size</th><th>Qty</th></tr></thead><tbody>${std.map((r,i)=>`<tr><td>${i+1}</td><td><b>${r.code}</b></td><td>${esc(r.fam)}</td><td>${esc(r.cap)}</td><td>${esc(r.swl)}</td><td>${esc(r.dims)}</td><td><b>${r.qty}</b></td></tr>`).join('')}</tbody></table></div>`:''}
${S.customs.length?`<h3 style="margin:18px 0 6px">Custom-made items</h3><div style="overflow-x:auto"><table class="t"><thead><tr><th>#</th><th>Type</th><th>Requirements</th><th>Qty</th></tr></thead><tbody>${S.customs.map((x,i)=>`<tr><td>C${i+1}</td><td><b>${esc(x.type)}</b></td><td>${esc(customSummary(x))}${x.spec?'<br>Other specs: '+esc(x.spec):''}${x.rem?'<br>Remarks: '+esc(x.rem):''}${x.files.length?'<br>Attachments (to be emailed): '+esc(x.files.join(', ')):''}</td><td><b>${x.qty}</b></td></tr>`).join('')}</tbody></table></div>`:''}
<h3 style="margin:18px 0 6px">Customer</h3>
<dl class="kv"><dt>Company</dt><dd>${esc(c.company)}</dd><dt>Contact person</dt><dd>${esc(c.contact)}</dd><dt>Email</dt><dd>${esc(c.email)}</dd><dt>Phone</dt><dd>${esc(c.phone)}</dd>
${c.project?`<dt>Project / ref</dt><dd>${esc(c.project)}</dd>`:''}${c.location?`<dt>Delivery location</dt><dd>${esc(c.location)}</dd>`:''}${c.date?`<dt>Required date</dt><dd>${esc(c.date)}</dd>`:''}${c.remarks?`<dt>Remarks</dt><dd>${esc(c.remarks)}</dd>`:''}</dl>`}
function vReview(){
 return `<h1>Review your enquiry</h1>
<p class="purpose">Check everything below. Nothing is sent until you press “Submit enquiry”.</p>
<div class="panel">
 <div class="rev-h"><h2>Your items</h2><button class="btn sm" data-go="1">Edit items</button></div>
 ${summaryHTML()}
 <div class="rev-h" style="margin-top:18px"><span></span><button class="btn sm" data-go="2">Edit details</button></div>
</div>
<input id="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
<p class="reply-note">We reply within 1 working day.</p>
<div class="nav"><button class="btn" data-go="2">Back</button><button class="btn pri" id="submit">Submit enquiry / Request quotation</button></div>`}

/* ---------- Done ---------- */
async function serverRef(){try{const r=await fetch('/api/ref',{method:'POST'});const j=await r.json();return r.ok&&j.ok&&j.ref?j.ref:null}catch(e){return null}}
function makeRef(){
 const d=new Date(),p=n=>String(n).padStart(2,'0'),day=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`;
 let n=1;try{const k='bkt_enq_'+day;n=(parseInt(localStorage.getItem(k))||0)+1;localStorage.setItem(k,n)}catch(e){n=Math.floor(Math.random()*900)+100}
 return `ENQ-${day}-${String(n).padStart(3,'0')}`}
function vDone(){
 const att=S.customs.some(c=>c.files.length);
 const head=S.sent
  ?`<div class="done-hero"><div class="ok">✓</div><h1 style="margin-top:0">Your enquiry has been sent</h1>
<p class="lead" style="margin:0 auto 12px">Reference <span class="ref">${S.ref}</span></p>
<p class="lead" style="margin:0 auto">Our sales team has received it${S.emailed===false?'. Press “Email to sales” to notify them from your own email':''} and will ${S.cust.email?'reply to <b>'+esc(S.cust.email)+'</b>':'contact you on <b>'+esc(S.cust.phone)+'</b>'} with a quotation.${S.cust.email&&S.emailed!==false?' A confirmation email is on its way.':''} Please keep your reference${att&&(!S.upl||S.upl.fail.length)?'. '+(S.upl&&S.upl.ok?'Some files could not be uploaded. ':'')+'Please email your drawings or photos to '+SALES_EMAIL+' and quote the reference':att&&S.upl?'. Your attached files were uploaded':''}. Need to chase us later? Use the Follow up chat at the bottom right.</p></div>
<div class="actions">${S.emailed===false?'<button class="btn pri" id="mail">✉ Email to sales</button>':''}<button class="btn${S.emailed===false?'':' pri'}" id="csv">Download Excel</button><button class="btn" id="print">Print / Save as PDF</button><button class="btn" id="newEnq">Start a new enquiry</button></div>`
  :`<div class="done-hero"><div class="ok">!</div><h1 style="margin-top:0">We could not send your enquiry</h1>
<p class="lead" style="margin:0 auto 12px">Reference <span class="ref">${S.ref}</span></p>
<p class="lead" style="margin:0 auto">Please check your connection and press “Try sending again”. If it still fails, call us on (65) 6755 7600 and quote your reference.</p></div>
<div class="actions"><button class="btn pri" id="retry">Try sending again</button><button class="btn" id="csv">Download Excel</button><button class="btn" id="print">Print / Save as PDF</button><button class="btn" id="newEnq">Start a new enquiry</button></div>`;
 return head+`
<div class="sheet"><h2><span>Enquiry sheet</span><span style="font-size:15px;font-weight:600">${S.ref}</span></h2>
<p style="color:var(--mute);margin:0 0 4px;font-size:14px">${COMPANY} · Submitted ${new Date().toLocaleString('en-SG',{dateStyle:'medium',timeStyle:'short'})} · Quotation requested</p>
${summaryHTML(true)}</div>`}

function copyText(t,msg){
 const no=()=>toast('Copy is not available here. Select the text and copy it.');
 try{navigator.clipboard.writeText(t).then(()=>toast(msg),no)}catch(e){no()}}
function plainText(){
 const c=S.cust,L=[];
 L.push(`ENQUIRY REFERENCE: ${S.ref}`,'REQUEST FOR QUOTATION','');
 L.push('CUSTOMER',`Company: ${c.company}`,`Contact: ${c.contact}`,`Email: ${c.email}`,`Phone: ${c.phone}`);
 if(c.project)L.push(`Project / ref: ${c.project}`);if(c.location)L.push(`Delivery location: ${c.location}`);if(c.date)L.push(`Required date: ${c.date}`);
 L.push('','STANDARD ITEMS');
 const std=stdRows();if(!std.length)L.push('(none)');
 std.forEach((r,i)=>L.push(`${i+1}. ${r.code} — ${r.fam} | ${r.cap} | SWL ${r.swl} | ${r.dims} | Qty ${r.qty}`));
 L.push('','CUSTOM ITEMS');if(!S.customs.length)L.push('(none)');
 S.customs.forEach((x,i)=>{L.push(`C${i+1}. ${modeLabel(x)}${x.type} | Qty ${x.qty}`,`    ${customSummary(x)}`);if(x.spec)L.push(`    Other specs: ${x.spec}`);if(x.rem)L.push(`    Remarks: ${x.rem}`);if(x.files.length)L.push(`    Attachments: ${x.files.join(', ')}`)});
 if(c.remarks)L.push('','REMARKS',c.remarks);
 return L.join('\n')}
function csvText(){
 const c=S.cust,q=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v)&&!/^[+-]?[\d\s().,-]+$/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'},rows=[];
 rows.push(['Enquiry reference',S.ref],['Date',new Date().toISOString().slice(0,10)],['Company',c.company],['Contact person',c.contact],['Email',c.email],['Phone',c.phone],['Project / ref',c.project],['Delivery location',c.location],['Required date',c.date],['Remarks',c.remarks],[]);
 rows.push(['Item','Type','Model / item','Product','Capacity','SWL','Size / requirements','Qty','Notes']);
 stdRows().forEach((r,i)=>rows.push([i+1,'Standard',r.code,r.fam,r.cap,r.swl,r.dims,r.qty,'']));
 S.customs.forEach((x,i)=>rows.push(['C'+(i+1),MODES[modeOf(x)].csv,x.type,'','',x.unsure?'':(x.swl?x.swl+' '+x.swlu:''),customSummary(x),x.qty,[x.spec&&'Specs: '+x.spec,x.rem&&'Remarks: '+x.rem,x.files.length&&'Attachments: '+x.files.join('; ')].filter(Boolean).join(' | ')]));
 return '﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')}

/* ---------- events ---------- */
function bind(){
 const A=$('#app');
 A.querySelectorAll('[data-type]').forEach(b=>b.onclick=()=>{S.tab=b.dataset.type;go(1)});
 A.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{readDraft();go(+b.dataset.go)});
 A.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{readDraft();const t=b.dataset.tab;if(t!=='std'&&S.draft&&t!==S.tab){const ok=MODES[t].types;if(S.editing!==null&&modeOf(S.customs[S.editing]||{})!==t||S.draft.type&&!ok.includes(S.draft.type)){S.editing=null;S.draft=newDraft()}else if(S.draft.img&&MODES[t].quick&&!DATA.custom.filter(MODES[t].quick).some(c=>c.img===S.draft.img))S.draft.img=null;else if(S.draft.img&&!MODES[t].quick)S.draft.img=null}S.tab=b.dataset.tab;render();window.scrollTo({top:0})});
 A.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{S.cat=b.dataset.cat;render()});
 A.querySelectorAll('.card').forEach(c=>{
  const code=c.dataset.code;
  const toggle=()=>{if(S.sel[code])delete S.sel[code];else S.sel[code]=1;const y=window.scrollY;render();window.scrollTo({top:y})};
  const keep=()=>{const y=window.scrollY;render();window.scrollTo({top:y})};
  c.onclick=e=>{if(e.target.closest('.qty'))return;toggle()};
  c.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();toggle()}};
  c.querySelectorAll('[data-q]').forEach(b=>b.onclick=e=>{e.stopPropagation();S.sel[code]=Math.max(1,Math.min(999,S.sel[code]+(+b.dataset.q)));keep()});
  const inp=c.querySelector('.qty input');
  if(inp){inp.onclick=e=>e.stopPropagation();inp.onchange=()=>{S.sel[code]=Math.max(1,Math.min(999,parseInt(inp.value)||1));keep()}}
 });
 const sbt=$('#sumBtn');if(sbt)sbt.onclick=()=>{readDraft();S.sheet=!S.sheet;const y=window.scrollY;render();window.scrollTo({top:y})};
 const sx=$('#sheetX');if(sx)sx.onclick=()=>{S.sheet=false;const y=window.scrollY;render();window.scrollTo({top:y})};
 A.querySelectorAll('[data-rmstd]').forEach(b=>b.onclick=()=>{delete S.sel[b.dataset.rmstd];if(!itemCount())S.sheet=false;const y=window.scrollY;render();window.scrollTo({top:y})});
 A.querySelectorAll('[data-rmc]').forEach(b=>b.onclick=()=>{readDraft();S.customs.splice(+b.dataset.rmc,1);S.editing=null;if(!itemCount())S.sheet=false;const y=window.scrollY;render();window.scrollTo({top:y})});
 A.querySelectorAll('[data-zoomfam]').forEach(i=>i.onclick=()=>{const f=FAM.find(x=>x.name===i.dataset.zoomfam);if(f)lightbox({img:f.img,name:f.name,desc:f.desc})});
 const td=$('#toDetails');if(td)td.onclick=()=>{readDraft();if(!itemCount()){toast('Please select at least one item');return}go(2)};
 // custom
 A.querySelectorAll('[data-quick]').forEach(b=>b.onclick=ev=>{const sl=ev.target.closest('[data-sl]');if(sl){ev.stopPropagation();const c0=DATA.custom.find(x=>x.img===sl.dataset.for),n=slides(c0).length;SL[c0.img]=((SL[c0.img]||0)+(+sl.dataset.sl)+n)%n;readDraft();render();return}readDraft();const c=DATA.custom.find(x=>x.img===b.dataset.quick);S.draft.img=c.img;S.draft.type=guessType(c.name);S.draft.rem=S.draft.rem||'Similar to: '+c.name;render();lightbox(c)});
 A.querySelectorAll('[data-cq]').forEach(b=>b.onclick=()=>{const i=$('#c_qty');i.value=Math.max(1,Math.min(999,(parseInt(i.value)||1)+(+b.dataset.cq)))});
 const ct=$('#c_test');if(ct)ct.onchange=()=>{readDraft();render()};
 const un=$('#c_unsure');if(un)un.onchange=()=>{readDraft();render()};
 const fi=$('#c_files');if(fi)fi.onchange=()=>{readDraft();const add=[...fi.files].filter(f=>f.size<=15728640||(toast(f.name+' is over 15 MB. Please email it instead.'),false));add.forEach(f=>FILEOBJ.set(f.name,f));S.draft.files=[...new Set([...S.draft.files,...add.map(f=>f.name)])].slice(0,10);render()};
 const ac=$('#addCustom');if(ac)ac.onclick=()=>{
  readDraft();const d=S.draft;
  if(!d.type){d.bad={type:1};render();toast('Please choose the type of item');return}
  const item={...d,kind:MODES[S.tab]?S.tab:'custom'};delete item.bad;
  if(S.editing!==null){S.customs[S.editing]=item;S.editing=null}else S.customs.push(item);
  S.draft=newDraft();render();toast(MODES[item.kind].toast);window.scrollTo({top:0})};
 const ce=$('#cancelEdit');if(ce)ce.onclick=()=>{S.editing=null;S.draft=newDraft();render()};
 A.querySelectorAll('[data-editc]').forEach(b=>b.onclick=()=>{readDraft();S.editing=+b.dataset.editc;S.draft={...S.customs[S.editing],bad:{}};render();window.scrollTo({top:document.querySelector('.panel').offsetTop-20})});
 A.querySelectorAll('[data-delc]').forEach(b=>b.onclick=()=>{readDraft();S.customs.splice(+b.dataset.delc,1);S.editing=null;render()});
 // details & review
 const tr=$('#toReview');if(tr)tr.onclick=()=>{if(validateDetails()){go(3)}else{render();toast('Please complete the required fields');const e=document.querySelector('.f.bad');e&&e.scrollIntoView({block:'center'})}};
 const sb=$('#submit');if(sb)sb.onclick=async()=>{
  if(sb.disabled)return;sb.disabled=true;sb.textContent='Sending…';
  if(!S.ref||S.sent)S.ref=await serverRef()||makeRef();
  const hp=document.getElementById('hp');
  S.sent=await postSales({kind:'enquiry',ref:S.ref,company:S.cust.company,contact:S.cust.contact,email:S.cust.email,text:plainText(),csv:csvText(),website:hp?hp.value:''});
  if(!S.sent)toast('Could not send your enquiry. Please try again.');
  else{
   sb.textContent='Uploading files…';await uploadFiles(S.ref);
   if(S.remember===false)mem.del(MK);else{const {company,contact,email,phone}=S.cust;mem.set(MK,{company,contact,email,phone})}}
  go(4)};
 const m=$('#mail');if(m)m.onclick=()=>{location.href=`mailto:${SALES_EMAIL}?${CC_EMAIL?'cc='+encodeURIComponent(CC_EMAIL)+'&':''}subject=${encodeURIComponent('['+S.ref+'] Enquiry — '+S.cust.company)}&body=${encodeURIComponent(plainText())}`};
 const rt=$('#retry');if(rt)rt.onclick=async()=>{
  if(rt.disabled)return;rt.disabled=true;rt.textContent='Sending…';
  S.sent=await postSales({kind:'enquiry',ref:S.ref,company:S.cust.company,contact:S.cust.contact,email:S.cust.email,text:plainText(),csv:csvText(),website:''});
  if(!S.sent)toast('Still could not send. Please call (65) 6755 7600.');else await uploadFiles(S.ref);
  render();window.scrollTo({top:0})};
 const cv=$('#csv');if(cv)cv.onclick=async()=>{
  const save=(blob,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click()};
  try{const r=await fetch('/api/xlsx',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({csv:csvText()})});if(!r.ok)throw 0;save(await r.blob(),S.ref+'.xlsx')}
  catch{save(new Blob([csvText()],{type:'text/csv'}),S.ref+'.csv')}};
 const pr=$('#print');if(pr)pr.onclick=()=>window.print();
 const ne=$('#newEnq');if(ne)ne.onclick=()=>{S.sel={};S.customs=[];S.cust={};S.ref=null;S.sent=false;S.draft=null;S.editing=null;S.cat='All';store.del(PK);go(0)};
}
function guessType(n){n=n.toLowerCase();
 if(/side discharge/.test(n))return'Custom-made concrete bucket';if(/twin/.test(n))return'Twin discharge hopper';if(/self-dumping|tipping|skip/.test(n))return'Self-dumping hopper / skip bucket';if(/front handle|forklift/.test(n))return'Forklift-pocket bucket';if(/lift(ing)? bucket/.test(n))return'Lifting bucket';if(/batching/.test(n))return'Custom-made concrete bucket';if(/water tank/.test(n))return'Water tank';if(/trolley/.test(n))return'Trolley';if(/man|basket/.test(n))return'Other custom item';if(/cage/.test(n))return'Material / storage cage';
 if(/hopper/.test(n))return'Twin discharge hopper';
 if(/spreader/.test(n)&&/test/.test(n))return'Spreader beam / lifting frame';if(/lifting frame/.test(n)&&/test/.test(n))return'Spreader beam / lifting frame';if(/platform/.test(n))return'Steel platform';if(/shackle/.test(n))return'Shackle';if(/chain block/.test(n))return'Chain block';if(/corbel/.test(n))return'Steel corbel';if(/mud tank/.test(n))return'Mud tank';if(/silo/.test(n))return'Circular water silo';if(/end plate/.test(n))return'Waterstop end plate';if(/rolling/.test(n))return'Rolling';if(/bending/.test(n))return'Bending';if(/braking/.test(n))return'Press braking';if(/punching/.test(n))return'Punching';if(/shearing/.test(n))return'Shearing';if(/cutting/.test(n))return'Cutting';if(/spreader/.test(n))return'Spreader beam';if(/frame/.test(n))return'Lifting frame';return'Other custom item'}

/* ---------- Follow-up chat ---------- */
const CHAT={open:false,msgs:[{who:'bot',text:'Hi. Following up on an enquiry? Pick an option or type your message.'}],ref:'',email:''};
const QUICK=['Where is my quotation?','I need to change my enquiry','I want to add an item','I need to speak to someone'];
const chatRef=()=>S.ref||CHAT.ref||'';
const chatEmail=()=>(S.cust&&S.cust.email)||CHAT.email||'';
const okEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const okRef=v=>/^ENQ-\d{8}-\d{3}$/.test(v);
function chatBody(){
 const c=S.cust,L=['Enquiry reference: '+(chatRef()||'(not given)'),''];
 if(c.company)L.push('Company: '+c.company);if(c.contact)L.push('Contact: '+c.contact);if(c.phone)L.push('Phone: '+c.phone);if(c.email)L.push('Email: '+c.email);
 L.push('');CHAT.msgs.filter(m=>m.who==='me').forEach(m=>L.push(m.text));
 return L.join('\n')}
function chatLog(){
 const el=document.getElementById('chatLog');if(!el)return;
 el.innerHTML=CHAT.msgs.map(m=>`<div class="msg ${m.who}">${esc(m.text)}</div>`).join('');
 const q=document.querySelector('#chat .qr');if(q)q.hidden=CHAT.msgs.some(m=>m.who==='me');
 el.scrollTop=el.scrollHeight}
function chatRender(){
 const root=document.getElementById('chat');if(!root)return;
 root.classList.toggle('up',S.step===1);
 const ref=S.ref;
 root.innerHTML=`<section class="chatbox" id="chatPanel" role="dialog" aria-label="Follow up with sales" ${CHAT.open?'':'hidden'}>
  <header><div><b>Follow up with sales</b><small>Pollisum Fabrication · Tel (65) 6755 7600</small></div><button id="chatClose" aria-label="Close chat">✕</button></header>
  <div class="refrow"><label for="chatRef">Enquiry reference</label><input id="chatRef" type="text" placeholder="e.g. ENQ-20261007-001" value="${esc(ref||CHAT.ref)}" ${ref?'readonly':''}></div>
  ${S.cust&&S.cust.email?'':`<div class="refrow"><label for="chatEmail">Your email</label><input id="chatEmail" type="email" placeholder="So sales can reply to you" value="${esc(CHAT.email)}"></div>`}
  <div class="log" id="chatLog" aria-live="polite"></div>
  <div class="qr">${QUICK.map(q=>`<button type="button" data-q2="${esc(q)}">${esc(q)}</button>`).join('')}</div>
  <form id="chatForm"><input id="chatIn" type="text" placeholder="Type your message" autocomplete="off" aria-label="Your message"><button class="btn pri sm" type="submit">Send</button></form>
 </section>
 <button class="fab" id="chatFab" aria-label="Follow up with sales" aria-expanded="${CHAT.open}" aria-controls="chatPanel"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><span class="ft">${CHAT.open?'Close':'Follow up'}</span></button>
 <a class="fab wa" id="waBtn" aria-label="WhatsApp" href="https://wa.me/6596428377?text=${encodeURIComponent(ref?'Hi, I have a question about my enquiry '+ref+'.':'Hi, I have an enquiry.')}" target="_blank" rel="noopener"><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.2.300-.9.900-.9 2.200s.9 2.500 1.100 2.700c.1.200 1.800 2.800 4.400 3.900 1.600.7 2.300.8 3.100.7.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.2-.2-.5-.3z"/></svg><span class="ft">WhatsApp</span></a></button>`;
 chatLog();
 if(CHAT.open){const i=document.getElementById('chatIn');i&&i.focus()}}
async function chatSend(text){
 text=(text||'').trim();if(!text)return;
 CHAT.msgs.push({who:'me',text});
 const ref=chatRef(),em=chatEmail();
 if(!okRef(ref)){CHAT.msgs.push({who:'bot',text:'Please enter your enquiry reference above (it looks like ENQ-20261007-001 and is shown on your enquiry sheet) so sales can find your enquiry.'});chatLog();return}
 if(!okEmail(em)){CHAT.msgs.push({who:'bot',text:'Please enter your email above so sales can reply to you.'});chatLog();return}
 CHAT.msgs.push({who:'bot',text:'Sending to our sales team…'});chatLog();
 const c=S.cust||{};
 const ok=await postSales({kind:'followup',ref,company:c.company||'',contact:c.contact||'',email:em,text:'Enquiry reference: '+ref+'\nFrom: '+(c.contact||'')+' <'+em+'>'+(c.company?'\nCompany: '+c.company:'')+(c.phone?'\nPhone: '+c.phone:'')+'\n\n'+text,website:''});
 CHAT.msgs.pop();
 CHAT.msgs.push(ok?{who:'bot',text:`Sent. Our sales team will reply to ${em} and has noted this against ${ref}. For urgent matters call (65) 6755 7600.`}
  :{who:'bot',text:'We could not send that. Please try again, or call (65) 6755 7600.'});
 chatLog()}
(function(){
 const root=document.getElementById('chat');
 root.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;
  if(t.id==='chatFab'){CHAT.open=!CHAT.open;chatRender();return}
  if(t.id==='chatClose'){CHAT.open=false;chatRender();return}
  if(t.dataset.q2){chatSend(t.dataset.q2);return}
 });
 root.addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('chatIn');chatSend(i.value);i.value='';i.focus()});
 root.addEventListener('input',e=>{if(e.target.id==='chatRef')CHAT.ref=e.target.value.trim();if(e.target.id==='chatEmail')CHAT.email=e.target.value.trim()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&CHAT.open){CHAT.open=false;chatRender();const f=document.getElementById('chatFab');f&&f.focus()}});
})();
const _render=render;render=function(){_render();const r=document.getElementById('chat');if(r)r.classList.toggle('up',S.step===1);const i=document.getElementById('chatRef');if(i&&S.ref){i.value=S.ref;i.readOnly=true}};
chatRender();
document.addEventListener('input',e=>{if(e.target&&typeof e.target.id==='string'&&e.target.id.startsWith('d_')&&S.step===2){readDetails();saveProgress()}});
restoreProgress();
{const m=mem.get(MK);if(m&&typeof m==='object'&&!S.cust.company&&!S.cust.contact){['company','contact','email','phone'].forEach(k=>{if(typeof m[k]==='string')S.cust[k]=m[k]})}}
try{render()}catch(e){console.error('restore failed, starting fresh',e);store.del(PK);S.sel={};S.customs=[];S.cust={};S.step=0;S.tab='std';S.cat='All';history.replaceState({step:0},'');render()}

/* ---------- Photo lightbox (stays until closed) ---------- */
const slides=c=>[c.img,...(c.more||[])];
const slideOf=c=>slides(c)[SL[c.img]||0];
function lightbox(c){
 let o=document.getElementById('lb');if(o)o.remove();
 const list=slides(c);let i=SL[c.img]||0;
 o=document.createElement('div');o.id='lb';o.className='lb';
 o.innerHTML=`<div class="lbin"><button class="lbx" aria-label="Close">✕</button><img alt="${esc(c.name)}">${list.length>1?'<button class="lbn l" aria-label="Previous">‹</button><button class="lbn r" aria-label="Next">›</button>':''}${c.desc?`<div class="lbc"><b>${esc(c.name)}</b> ${esc(c.desc)}${list.length>1?' <span class="lbk"></span>':''}</div>`:''}</div>`;
 const im=o.querySelector('img'),kk=o.querySelector('.lbk');
 const show=()=>{im.src=IMG[list[i]];if(kk)kk.textContent=(i+1)+' / '+list.length};
 const go=d=>{i=(i+d+list.length)%list.length;SL[c.img]=i;show()};
 const close=()=>{o.remove();document.removeEventListener('keydown',k);render()};
 const k=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1)};
 o.onclick=e=>{if(e.target===o||e.target.classList.contains('lbx'))close();else if(e.target.classList.contains('lbn'))go(e.target.classList.contains('r')?1:-1)};
 let x0=null;o.ontouchstart=e=>{x0=e.touches[0].clientX};o.ontouchend=e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(dx<0?1:-1);x0=null};
 show();document.addEventListener('keydown',k);document.body.appendChild(o);
}

/* ---------- New-version check: tells the visitor when a newer deploy is live ---------- */
(function(){
 const cur=(document.querySelector('script[src*="assets/index-"]')||{}).src||'';
 const name=u=>(u.match(/assets\/index-[\w-]+\.js/)||[''])[0];
 const mine=name(cur);if(!mine)return;
 async function check(){
  try{
   const h=await fetch('/?_='+Date.now(),{cache:'no-store'}).then(r=>r.text());
   const now=name(h);
   if(now&&now!==mine&&!document.getElementById('newver')){
    const b=document.createElement('div');b.id='newver';b.className='newver';
    b.innerHTML='A new version of this page is available. <button type="button">Refresh now</button>';
    b.querySelector('button').onclick=()=>location.reload();
    document.body.appendChild(b);
   }
  }catch(e){}
 }
 setInterval(check,60000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
})();

/* Header slideshow: three random bucket / custom-made photos per slide */
(function(){const bg=document.getElementById('heroBg');if(!bg)return;
 const other=[...LIFT_IMGS,...SVC_IMGS,...ROLL_IMGS,...GEAR_IMGS,...TEST_IMGS];
 const keys=[...['superbucket','cdcb','sdcb','hopper','mancage','rescue','sand','recumbent','cylrack','liftcyl'],...DATA.custom.map(c=>c.img).filter(k=>!other.includes(k))].filter(k=>IMG[k]);
 if(keys.length<3)return;
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 let pool=[];const next=()=>{const g=[];while(g.length<3){if(!pool.length)pool=shuf(keys).filter(k=>!g.includes(k));g.push(pool.pop())}return g};
 const mk=()=>{const s=document.createElement('div');s.className='hs';s.innerHTML=next().map(k=>'<div class="t" style="--u:url('+IMG[k]+')"><img alt="" src="'+IMG[k]+'"></div>').join('');bg.appendChild(s);return s};
 let cur=mk();requestAnimationFrame(()=>cur.classList.add('on'));
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 setInterval(()=>{if(document.hidden)return;const n=mk();requestAnimationFrame(()=>requestAnimationFrame(()=>{n.classList.add('on');cur.classList.remove('on');const o=cur;setTimeout(()=>o.remove(),1100);cur=n}))},4500)})();

if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
