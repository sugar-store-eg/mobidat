/* ===== features.js: ميزات إضافية (تُحمّل بعد app.js) ===== */
(function(){
const DUE_PREFIX='due:';
const DUE_DEFAULT_DAYS=30;
async function dueMap(){const m={};try{const {data}=await sb.from('settings').select('key,value').like('key',DUE_PREFIX+'%');(data||[]).forEach(r=>{m[String(r.key).slice(DUE_PREFIX.length)]=r.value;});}catch(e){}return m;}
function dueOf(inv,dm){if(!inv)return null;const v=(dm||{})[inv.id]||inv.due_date;if(v)return String(v).slice(0,10);const d=new Date(inv.created_at||Date.now());d.setDate(d.getDate()+DUE_DEFAULT_DAYS);return d.toISOString().slice(0,10);}
function odDays(due){if(!due)return 0;const d0=new Date(String(due).slice(0,10)+'T00:00:00');if(isNaN(d0))return 0;return Math.floor((Date.now()-d0.getTime())/86400000);}
window.__creditWatch=creditWatch;
async function creditWatch(){
 try{
  const [{data:bals},{data:cs}]=await Promise.all([
   sb.from('pest_v_customer_balance').select('customer_id,name,phone,balance'),
   sb.from('pest_customers').select('id,name,credit_limit')]);
  const lim={};(cs||[]).forEach(c=>{lim[c.id]=(c.credit_limit==null?null:+c.credit_limit);});
  const dm=await dueMap();
  const {data:invs}=await sb.from('pest_invoices').select('id,customer_id,total,paid_amount,created_at,payment_type,delivered,canceled,due_date').eq('delivered',true);
  const open={};(invs||[]).filter(i=>i.payment_type==='credit'&&!i.canceled).forEach(i=>{(open[i.customer_id]=open[i.customer_id]||[]).push(i);});
  const over=[],near=[];
  (bals||[]).forEach(b=>{
   const bal=+b.balance||0;if(bal<=0.01)return;
   const L=lim[b.customer_id];
   if(L!=null&&L>0&&bal>=L*0.8)near.push({name:b.name,balance:bal,lim:L});
   const rows=open[b.customer_id]||[];if(!rows.length)return;
   let oldest=null;rows.forEach(i=>{const d=dueOf(i,dm);if(d&&(!oldest||d<oldest))oldest=d;});
   const od=oldest?odDays(oldest):0;
   if(od>0)over.push({name:b.name,due:oldest,od:od,rem:rows.reduce((t,i)=>t+((+i.total||0)-(+i.paid_amount||0)),0)});
  });
  if(!over.length&&!near.length)return;
  const __old=document.getElementById('cwatch');if(__old)__old.remove();
  const hm=document.getElementById('hm');if(!hm)return;
  const box=document.createElement('div');box.className='card';box.id='cwatch';
  box.innerHTML='<h2>⚠ تنبيهات الآجل</h2>'
   +(over.length?('<div class="msg err">'+over.length+' عميل عدّى تاريخ الاستحقاق</div>'+over.slice(0,8).map(o=>'<div class="item" style="text-align:right"><b>'+esc(o.name)+'</b> — متأخر '+o.od+' يوم · متبقي '+money(o.rem)+' <span class="cph">استحقاق '+o.due+'</span></div>').join('')):'')
   +(near.length?('<div class="msg warn" style="margin-top:8px">'+near.length+' عميل قرب من حد الائتمان</div>'+near.slice(0,8).map(o=>'<div class="item" style="text-align:right"><b>'+esc(o.name)+'</b> — عليه '+money(o.balance)+' من حد '+money(o.lim)+'</div>').join('')):'');
  putAlert(box);
  setTimeout(()=>{try{if(!document.getElementById('cwatch'))putAlert(box);}catch(e){}},1500);
  try{
   const today=new Date().toISOString().slice(0,10);
   const {data:ex}=await sb.from('pest_notifications').select('id').eq('type','credit_watch').gte('created_at',today+'T00:00:00Z').limit(1);
   if(!(ex&&ex.length)){
    const {data:pr}=await sb.from('pest_profiles').select('user_id').eq('role','owner');
    const rows=(pr||[]).map(x=>({user_id:x.user_id,type:'credit_watch',title:'تنبيه الآجل',body:'عدّوا الاستحقاق: '+over.length+' عميل · قربوا من الحد: '+near.length+' عميل'}));
    if(rows.length)await sb.from('pest_notifications').insert(rows);
   }
  }catch(e){}
 }catch(e){}
}

const RED='background:var(--card);border:1px solid var(--line);border-inline-start:3px solid var(--red);border-radius:14px;padding:13px 15px;margin-bottom:10px;text-align:right;cursor:pointer';
function alertCard(id,title,lines,fn){
 const d=document.createElement('div');d.id=id;d.style.cssText=RED;
 d.innerHTML=`<b style="color:var(--redInk);font-size:14px">${title}</b>${lines.map(l=>`<div style="color:var(--gray);margin-top:3px;font-size:12.5px;font-weight:600">${l}</div>`).join('')}<div style="color:var(--gray);margin-top:5px;font-size:11.5px;font-weight:700">اضغط للتفاصيل ›</div>`;
 d.onclick=fn;return d;
}
function putAlert(el){
 const hm=document.getElementById('hm');if(!hm||!hm.parentElement)return;
 const box=hm.parentElement;
 const ha=document.getElementById('halerts');
 if(ha){ha.appendChild(el);const hc=document.getElementById('hcols');if(hc)hc.classList.remove('solo');return;}
 const gal=document.getElementById('gal');
 if(gal&&gal.nextSibling)box.insertBefore(el,gal.nextSibling);else box.insertBefore(el,box.firstChild);
}
/* ---------- 2) حد أدنى للمخزن + قايمة الشراء ---------- */
async function lowRows(){
 const ps=await prodListCached();
 const [{data:ws}]=await Promise.all([sb.from('pest_v_warehouse_stock').select('product_id,qty')]);
 const meta={};(ps||[]).forEach(p=>{meta[p.id]=p;});
 return (ws||[]).map(r=>{const p=meta[r.product_id]||{};const set=p.low_stock_at!=null;const th=set?+p.low_stock_at:10;
  return {pid:r.product_id,name:p.name||'',unit:p.unit||'',qty:+r.qty||0,th,set,need:Math.ceil(Math.max(th*2-(+r.qty||0),th)*2)/2};})
  .filter(r=>r.qty<=r.th).sort((a,b)=>(a.qty-a.th)-(b.qty-b.th));
}
async function restockList(back){
 const rows=await lowRows();
 const trs=rows.length?rows.map(r=>`<tr><td><b>${esc(r.name)}</b>${r.set?'':'<div class="cph">حد افتراضي</div>'}</td><td style="color:${r.qty<=0?'var(--red)':'var(--accInk)'}"><b>${qtyS(r.qty)}</b></td><td class="small">${fmt(r.th)}</td><td><b>${fmt(r.need)}</b> <span class="small">${esc(r.unit)}</span></td></tr>`).join(''):'<tr><td colspan="4">كل الأصناف فوق الحد الأدنى 👌</td></tr>';
 shell('قايمة الشراء',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📉 قايمة الشراء (${rows.length} صنف)</h2>
 <p class="small" style="margin-bottom:8px">أي صنف رصيد المخزن بتاعه وصل للحد الأدنى أو أقل بيظهر هنا. الكمية المطلوبة بتوصّله لضعف الحد الأدنى. لو الصنف ما اتحددش له حد، بنستخدم 10.</p>
 <table><tr><th>الصنف</th><th>المتاح</th><th>الحد</th><th>اشتري</th></tr>${trs}</table>
 ${rows.length?'<button class="big go" id="rs-cp">نسخ القايمة</button><button class="big" id="rs-wa">إرسال على واتساب</button>':''}
 <button class="big" id="rs-min">تحديد الحد الأدنى للأصناف</button>
 <div id="rs-m"></div>
 </div>`);
 document.getElementById('bk').onclick=back;
 const txt=()=>'قايمة الشراء - '+COMPANY+'\n'+rows.map(r=>`${r.name}: المتاح ${qtyW(r.qty,r.unit)} / اشتري ${fmt(r.need)} ${r.unit}`).join('\n');
 const cp=document.getElementById('rs-cp');
 if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(txt());document.getElementById('rs-m').innerHTML='<div class="msg ok">اتنسخت ✔</div>';}catch(e){document.getElementById('rs-m').innerHTML='<div class="msg err">النسخ ما نفعش على الجهاز ده.</div>';}};
 const wa=document.getElementById('rs-wa');
 if(wa)wa.onclick=()=>{window.open('https://wa.me/?text='+encodeURIComponent(txt()),'_blank');};
 document.getElementById('rs-min').onclick=()=>minStockScreen(()=>restockList(back));
}
async function minStockScreen(back){
 const [{data:ws},{data:ps}]=await Promise.all([
  sb.from('pest_v_warehouse_stock').select('product_id,qty'),
  sb.from('pest_products').select('id,name,unit,low_stock_at').eq('active',true).order('name')]);
 const stock={};(ws||[]).forEach(r=>{stock[r.product_id]=+r.qty;});
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 shell('الحد الأدنى',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>الحد الأدنى للمخزن</h2>
 <p class="small" style="margin-bottom:8px">اكتب لكل صنف أقل كمية عايز المخزن ينزل عنها. بعد ما تكتب الرقم اضغط حفظ. الفاضي معناه الحد الافتراضي (10).</p>
 <input id="mn-q" placeholder="ابحث باسم الصنف..." style="margin-bottom:8px">
 <div id="mn-l"></div><div id="mn-m"></div></div>`);
 document.getElementById('bk').onclick=back;
 const draw=()=>{
  const t=norm(document.getElementById('mn-q').value.trim());
  const hits=(t?(ps||[]).filter(p=>norm(p.name).includes(t)):(ps||[])).slice(0,40);
  document.getElementById('mn-l').innerHTML=hits.length?hits.map(p=>`<div class="item" style="text-align:right"><b>${esc(p.name)}</b><div class="small">المتاح: ${qtyW(stock[p.id]||0,p.unit)}</div>
   <div style="display:flex;gap:8px;margin-top:6px"><input type="number" inputmode="decimal" min="0" step="0.5" data-p="${p.id}" class="mn-i" value="${p.low_stock_at!=null?p.low_stock_at:''}" placeholder="10" style="flex:1"><button type="button" class="mn-s" data-p="${p.id}" style="padding:0 16px;border-radius:12px;border:0;background:var(--g);color:#fff;font-family:inherit;font-weight:800">حفظ</button></div></div>`).join(''):'<p class="small">مفيش نتايج.</p>';
  document.querySelectorAll('.mn-s').forEach(b=>b.onclick=async()=>{
   const i=document.querySelector('.mn-i[data-p="'+b.dataset.p+'"]');const v=i.value.trim();
   const {error}=await sb.from('pest_products').update({low_stock_at:v===''?null:Math.max(0,+v)}).eq('id',b.dataset.p);
   const p=(ps||[]).find(x=>x.id===b.dataset.p);
   if(error){document.getElementById('mn-m').innerHTML='<div class="msg err">ما اتحفظش: '+esc(error.message)+'</div>';return;}
   if(p)p.low_stock_at=v===''?null:Math.max(0,+v);
   b.textContent='✔';setTimeout(()=>{b.textContent='حفظ';},1200);
  });
 };
 document.getElementById('mn-q').oninput=draw;draw();
}
window.lowStock=restockList;
window.restockList=restockList;
window.minStockScreen=minStockScreen;
/* تنبيه الشاشة الرئيسية */
async function lowAlert(){
 try{const rows=await lowRows();if(!rows.length)return;
  const out=rows.filter(r=>r.qty<=0).length;
  putAlert(alertCard('lal','📉 أصناف المخزن تحت الحد الأدنى',[rows.length+' صنف محتاج شراء'+(out?' ('+out+' خلصان)':'')+'.'],()=>restockList(window.__lowBack||ownerHome)));
 }catch(e){}
}

/* ---------- 3) مديونيات: كشف حساب + تحصيل النهاردة ---------- */
const AGE_LATE=30, AGE_SOON=21;
async function debtData(){
 const [{data:bal},{data:inv},{data:trs}]=await Promise.all([
  sb.from('pest_v_customer_balance').select('customer_id,name,phone,area,balance').gt('balance',0),
  sb.from('pest_invoices').select('id,invoice_no,truck_id,customer_id,total,created_at,due_date').eq('payment_type','credit').eq('delivered',true).eq('canceled',false).order('created_at',{ascending:true}),
  sb.from('pest_trucks').select('id,name')]);
 const tn={};(trs||[]).forEach(t=>{tn[t.id]=t.name;});
 const today=cairoDay(new Date()), now=new Date(today+'T00:00:00Z').getTime();
 const byC={};(inv||[]).forEach(i=>{(byC[i.customer_id]=byC[i.customer_id]||[]).push(i);});
 return (bal||[]).map(c=>{
  let left=+c.balance;const open=[];
  const list=(byC[c.customer_id]||[]).slice().reverse();
  for(const i of list){if(left<=0.005)break;const r=Math.min(left,+i.total);open.push({inv:i,rem:r});left-=r;}
  open.reverse();
  const days=d=>Math.round((now-new Date(cairoDay(new Date(d))+'T00:00:00Z').getTime())/864e5);
  open.forEach(o=>{o.age=days(o.inv.created_at);});
  const oldest=open[0];
  return {...c,balance:+c.balance,open,age:oldest?oldest.age:0,truck:oldest?oldest.inv.truck_id:null,truckName:oldest?(tn[oldest.inv.truck_id]||''):'',unexplained:left>0.005?left:0};
 });
}
const ageTag=a=>a>AGE_LATE?`<b style="color:var(--redInk)">متأخر ${a} يوم</b>`:(a>=AGE_SOON?`<b style="color:var(--accInk)">قرّب (${a} يوم)</b>`:`<span class="small">${a} يوم</span>`);
const dmy=d=>{const q=cairoDay(new Date(d)).split('-');return (+q[2])+' '+(AR_MONTHS[+q[1]-1]||'')+' '+q[0];};
async function customerStatement(cid,back){
 const [{data:c},{data:inv},{data:pays},{data:cns},{data:ops}]=await Promise.all([
  sb.from('pest_v_customer_balance').select('customer_id,name,phone,area,balance').eq('customer_id',cid).maybeSingle(),
  sb.from('pest_invoices').select('id,invoice_no,total,created_at,payment_type,delivered,canceled,due_date').eq('customer_id',cid).order('created_at',{ascending:true}),
  sb.from('pest_payments').select('amount,method,created_at,note').eq('customer_id',cid).eq('canceled',false).order('created_at',{ascending:true}),
  sb.from('pest_credit_notes').select('credit_no,total,created_at').eq('customer_id',cid),
  (async()=>{try{return await sb.from('pest_customer_openings').select('amount,created_at,note').eq('customer_id',cid).order('created_at',{ascending:true});}catch(e){return {data:[]};}})()]);
 if(!c){shell('كشف حساب',`<button class="back" id="bk">→ رجوع</button><div class="card">العميل مش موجود.</div>`);document.getElementById('bk').onclick=back;return;}
 const dd=(await debtData()).find(x=>x.customer_id===cid);
 const open=dd?dd.open:[];
 const ev=[];
 (inv||[]).filter(i=>i.delivered&&!i.canceled).forEach(i=>ev.push({t:i.created_at,l:'فاتورة '+i.invoice_no+(i.payment_type==='credit'?' (آجل)':' (كاش)'),d:i.payment_type==='credit'?+i.total:0,k:0}));
 (pays||[]).forEach(p=>ev.push({t:p.created_at,l:(typeof payLine==='function'?payLine(p):'دفعة '+({cash:'كاش',wallet:'محفظة',instapay:'انستاباي'}[p.method]||'')),c:+p.amount,k:1}));
 (cns||[]).forEach(n=>ev.push({t:n.created_at,l:'إشعار دائن '+n.credit_no,c:+n.total,k:2}));
 (ops||[]).forEach(o=>ev.push({t:o.created_at,l:'رصيد افتتاحي '+(o.note||''),d:+o.amount||0,k:3}));
 ev.sort((a,b)=>new Date(a.t)-new Date(b.t));
 let run=0;const mv=ev.map(e=>{run+=(e.d||0)-(e.c||0);return `<tr><td class="small">${dmy(e.t)}</td><td>${esc(e.l)}</td><td>${e.d?money(e.d):''}</td><td>${e.c?money(e.c):''}</td><td><b>${money(run)}</b></td></tr>`;}).join('');
 const dm=await dueMap();
 const openSum=(ops||[]).reduce((t,o)=>t+(+o.amount||0),0);
 const ot=(openSum?`<tr><td>رصيد افتتاحي</td><td class="small">17 ديسمبر 2026</td><td class="small">—</td><td>${money(openSum)}</td><td><span class="small">قبل النظام</span></td></tr>`:'')+(open.length?open.map(o=>{const du=dueOf(o.inv,dm);const od=odDays(du);return `<tr><td>${esc(String(o.inv.invoice_no))}</td><td class="small">${dmy(o.inv.created_at)}</td><td class="small">${du||''}</td><td>${money(o.rem)}</td><td>${od>0?'<b style="color:var(--redInk)">متأخر '+od+' يوم</b>':ageTag(o.age)}</td></tr>`;}).join(''):(openSum?'':'<tr><td colspan="5">مفيش فواتير مفتوحة 👌</td></tr>'));
 shell('كشف حساب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${esc(c.name)}</h2>
 <p class="small">${esc(c.area||'')} ${c.phone?'· <a href="tel:'+esc(c.phone)+'">'+esc(c.phone)+'</a>':''}</p>
 <div class="stat" style="margin:8px 0"><div class="v" style="color:${+c.balance>0?'var(--redInk)':'var(--gd)'}">${money(c.balance)}</div><div class="l">المتبقي على العميل</div></div>
 <h2 style="margin-top:10px">الفواتير المفتوحة (الأقدم أول)</h2>
 <table><tr><th>الفاتورة</th><th>التاريخ</th><th>الاستحقاق</th><th>المتبقي</th><th>الحالة</th></tr>${ot}</table>
 <p class="small" style="margin-top:6px">التسديد بيتحسب على أقدم فاتورة الأول.</p>
 <button class="big go" id="st-c">تحصيل دفعة من ${esc(c.name)}</button>
 <button class="big" id="st-w">إرسال الكشف على واتساب</button>
 <h2 style="margin-top:14px">حركة الحساب</h2>
 <table><tr><th>التاريخ</th><th>البيان</th><th>عليه</th><th>له</th><th>الرصيد</th></tr>${mv||'<tr><td colspan="5">مفيش حركة.</td></tr>'}</table>
 </div>`);
 document.getElementById('bk').onclick=back;
 document.getElementById('st-c').onclick=async()=>{await collect(()=>customerStatement(cid,back));const s=document.getElementById('c-c');if(s)s.value=cid;};
 document.getElementById('st-w').onclick=()=>{
  const t='كشف حساب - '+COMPANY+'\n'+c.name+'\nالمتبقي: '+fmt(c.balance)+' ج.م\n'+open.map(o=>'فاتورة '+o.inv.invoice_no+' ('+dmy(o.inv.created_at)+'): '+fmt(o.rem)+' ج.م').join('\n');
  window.open((c.phone?'https://wa.me/'+String(c.phone).replace(/[^0-9]/g,'').replace(/^0/,'20'):'https://wa.me/')+'?text='+encodeURIComponent(t),'_blank');};
}
async function customerPick(back){
 const rows=(await debtData()).sort((a,b)=>b.balance-a.balance);
 const {data:all}=await sb.from('pest_customers').select('id,name').order('name');
 shell('كشف حساب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>كشف حساب عميل</h2><input id="cp-q" placeholder="ابحث باسم العميل..." style="margin-bottom:8px"><div id="cp-l"></div></div>`);
 document.getElementById('bk').onclick=back;
 const bal={};rows.forEach(r=>{bal[r.customer_id]=r.balance;});
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const draw=()=>{const t=norm(document.getElementById('cp-q').value.trim());
  const hits=(all||[]).filter(c=>!t||norm(c.name).includes(t)).sort((a,b)=>(bal[b.id]||0)-(bal[a.id]||0));
  document.getElementById('cp-l').innerHTML=hits.map(c=>`<button type="button" class="item cp-i" data-c="${c.id}" style="display:flex;justify-content:space-between;width:100%;font-family:inherit"><b>${esc(c.name)}</b><span>${bal[c.id]?money(bal[c.id]):'-'}</span></button>`).join('')||'<p class="small">مفيش نتايج.</p>';
  document.querySelectorAll('.cp-i').forEach(b=>b.onclick=()=>customerStatement(b.dataset.c,()=>customerPick(back)));};
 document.getElementById('cp-q').oninput=draw;draw();
}
async function collectToday(back){
 const isRep=profile&&profile.role==='sales';
 let rows=await debtData();
 if(isRep)rows=rows.filter(r=>r.truck===profile.truck_id);
 const groups={};rows.forEach(r=>{(groups[r.truckName||'غير محدد']=groups[r.truckName||'غير محدد']||[]).push(r);});
 const rank=r=>r.age>AGE_LATE?0:(r.age>=AGE_SOON?1:2);
 const html=Object.keys(groups).sort().map(g=>{
  const L=groups[g].sort((a,b)=>rank(a)-rank(b)||b.age-a.age||b.balance-a.balance);
  const tot=L.reduce((t,x)=>t+x.balance,0);
  return `<div class="card"><h2>🚚 ${esc(g)} <span class="small">· ${L.length} عميل · ${money(tot)}</span></h2>
  ${L.map(r=>`<div class="item cs-i" data-c="${r.customer_id}" style="text-align:right;cursor:pointer"><div style="display:flex;justify-content:space-between"><b>${esc(r.name)}</b><b>${money(r.balance)}</b></div>
  <div class="small">${esc(r.area||'')} ${r.phone?'· <a href="tel:'+esc(r.phone)+'" onclick="event.stopPropagation()">'+esc(r.phone)+'</a>':''}</div><div>${ageTag(r.age)} <span class="small">· أقدم فاتورة من ${r.open[0]?dmy(r.open[0].inv.created_at):''}</span></div></div>`).join('')}</div>`;}).join('');
 shell('تحصيل النهاردة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💰 تحصيل النهاردة</h2><p class="small">العملاء اللي عليهم فلوس، مقسّمين على المندوب (حسب أقدم فاتورة مفتوحة). المتأخر (أكتر من ${AGE_LATE} يوم) أول، وبعده اللي قرّب (${AGE_SOON}-${AGE_LATE} يوم). اضغط على العميل لكشف حسابه.</p></div>
 ${html||'<div class="card">مفيش حد عليه فلوس 👌</div>'}`);
 document.getElementById('bk').onclick=back;
 document.querySelectorAll('.cs-i').forEach(b=>b.onclick=()=>customerStatement(b.dataset.c,()=>collectToday(back)));
}
window.customerStatement=customerStatement;window.collectToday=collectToday;window.customerPick=customerPick;
function addTiles(list){const hm=document.getElementById('hm');if(hm)list.forEach(b=>hm.appendChild(b));}
async function dueCount(){try{const r=await debtData();const isRep=profile&&profile.role==='sales';return (isRep?r.filter(x=>x.truck===profile.truck_id):r).filter(x=>x.age>AGE_LATE).length;}catch(e){return 0;}}

/* ---------- 4) صلاحية: الأقرب انتهاءً الأول (FEFO) + تنبيه ---------- */
const EXP_ALERT=60;
async function expRows(truckOnly){
 const [{data:bs},{data:tl}]=await Promise.all([
  sb.from('pest_batches').select('product_id,qty_remaining,expiry_date,pest_products(name,unit)').gt('qty_remaining',0).not('expiry_date','is',null),
  sb.from('pest_truck_lots').select('product_id,qty_remaining,expiry_date,truck_id,pest_trucks(name),pest_products(name,unit)').gt('qty_remaining',0).not('expiry_date','is',null)]);
 const out=[];
 (bs||[]).forEach(b=>{if(truckOnly)return;const pr=b.pest_products||{};out.push({truck_id:null,truck_name:'المخزن',product_id:b.product_id,name:pr.name,unit:pr.unit,expiry:b.expiry_date,qty_left:+b.qty_remaining,days_left:batchDays(b.expiry_date)});});
 (tl||[]).forEach(t=>{if(truckOnly&&t.truck_id!==truckOnly)return;const pr=t.pest_products||{};out.push({truck_id:t.truck_id,truck_name:(t.pest_trucks&&t.pest_trucks.name)||'عربية',product_id:t.product_id,name:pr.name,unit:pr.unit,expiry:t.expiry_date,qty_left:+t.qty_remaining,days_left:batchDays(t.expiry_date)});});
 return out;
}
function expTag(d){return d<0?`<b style="color:var(--redInk)">خلصت صلاحيتها من ${-d} يوم</b>`:(d<=30?`<b style="color:var(--red)">باقي ${d} يوم</b>`:`<b style="color:var(--accInk)">باقي ${d} يوم</b>`);}
async function expirySoon2(back){
 const isRep=profile&&profile.role==='sales';
 let rows=[];try{rows=await expRows(isRep?profile.truck_id:null);}catch(e){}
 const soon=rows.filter(r=>+r.days_left<=90).sort((a,b)=>a.days_left-b.days_left);
 const groups=[['منتهية الصلاحية ⛔',r=>r.days_left<0],['أقل من 30 يوم 🔴',r=>r.days_left>=0&&r.days_left<=30],['من 31 لـ 60 يوم 🟠',r=>r.days_left>30&&r.days_left<=60],['من 61 لـ 90 يوم 🟡',r=>r.days_left>60&&r.days_left<=90]];
 const body=groups.map(([t,f])=>{const L=soon.filter(f);if(!L.length)return '';
  return `<h2 style="margin-top:12px">${t}</h2><table><tr><th>الصنف</th><th>الانتهاء</th><th>الباقي</th><th>الكمية</th></tr>${L.map(r=>`<tr><td><b>${esc(r.name)}</b><div class="cph">${esc(r.truck_name||'')}</div></td><td class="small">${dmy(r.expiry+'T12:00:00')}</td><td>${expTag(+r.days_left)}</td><td>${qtyW(r.qty_left,r.unit)}</td></tr>`).join('')}</table>`;}).join('');
 shell('الصلاحية',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>⏳ الصلاحية (90 يوم)</h2>
 <p class="small">بيتحسب من تاريخ الانتهاء اللي بيتكتب وقت تحميل العربية. السيستم بيعتبر إن المبيعات بتخرج من الدفعة الأقرب انتهاءً الأول (FEFO)، فلازم المندوب يبيع منها الأول. تنبيه الشاشة الرئيسية بيظهر لما الصلاحية تبقى ${EXP_ALERT} يوم أو أقل.</p>
 ${body||'<p style="margin-top:8px">مفيش حاجة قربت تنتهي 👌</p>'}</div>`);
 document.getElementById('bk').onclick=back;
}
/* expirySoon stays the batch-aware one from app.js */
async function expAlert(){
 try{const isRep=profile&&profile.role==='sales';
  const rows=(await expRows(isRep?profile.truck_id:null)).filter(r=>+r.days_left<=EXP_ALERT);
  if(!rows.length)return;
  const gone=rows.filter(r=>+r.days_left<0).length;
  const n=new Set(rows.map(r=>r.product_id+'|'+r.truck_id)).size;
  putAlert(alertCard('eal','⏳ بضاعة قربت تنتهي',[n+' صنف صلاحيته '+EXP_ALERT+' يوم أو أقل'+(gone?' ('+gone+' دفعة منتهية فعلاً)':'')+'.'],()=>expirySoon(window.__lowBack||ownerHome)));
 }catch(e){}
}
async function expHint(){
 try{const rows=(await expRows(profile.truck_id)).filter(r=>+r.days_left<=90).sort((a,b)=>a.days_left-b.days_left).slice(0,8);
  if(!rows.length)return;
  const lab=document.querySelector('.card label');if(!lab)return;
  lab.insertAdjacentHTML('beforebegin',`<details style="margin-bottom:10px;border:1.5px solid var(--red);border-radius:12px;padding:8px 10px;background:#fdecec"><summary style="font-weight:800;color:var(--redInk);cursor:pointer">⏳ بيع الأقرب انتهاءً الأول (${rows.length} دفعة)</summary>${rows.map(r=>`<div style="display:flex;justify-content:space-between;margin-top:6px"><span><b>${esc(r.name)}</b> · ${qtyS(r.qty_left)}</span><span>${expTag(+r.days_left)}</span></div>`).join('')}<div class="small" style="margin-top:6px">الدفعة المنتهية متتباعش.</div></details>`);
 }catch(e){}
}
const _so=window.storeHome, _oh=window.ownerHome, _sh=window.salesHome, _sn=window.saleNew;
window.saleNew=async function(...a){await _sn(...a);expHint();};
window.storeHome=async function(){await _so();window.__lowBack=window.storeHome;await Promise.all([lowAlert(),expAlert()]);};
window.ownerHome=async function(){await _oh();window.__lowBack=window.ownerHome;
 await Promise.all([lowAlert(),expAlert(),dueCount(),creditWatch()]);};
window.salesHome=async function(){await _sh();window.__lowBack=window.salesHome;
 const [,n]=await Promise.all([expAlert(),dueCount()]);
 addTiles([homeBtn('💰','تحصيل النهاردة','العملاء اللي عليهم فلوس',()=>collectToday(window.salesHome),false,n)]);};
})();
;(function(){
const st=document.createElement('style');
st.textContent=`#print-root .ph2{background:#0b0b0b;border:0;border-bottom:4px solid #c9a227;border-radius:12px 12px 0 0;padding:14px 18px;margin:0 0 12px;color:#e8c458}
#print-root .ph2 .lg{display:flex;align-items:center;gap:12px}
#print-root .ph2 .lg img{width:64px;height:64px;border-radius:12px;display:block}
#print-root .cname{color:#e8c458;font-size:26px}
#print-root .csub{color:#c9c9c9;font-size:12px}
#print-root .invno{border:1.5px solid #c9a227;color:#e8c458;background:#161616}
#print-root th{background:#0b0b0b;color:#e8c458;border-bottom:2px solid #c9a227;padding:6px}
#print-root td{padding:6px;border-bottom:1px solid #e5dcc0}
#print-root tr:nth-child(even) td{background:#fbf7e8}
#print-root .tot{background:#0b0b0b;color:#e8c458;border:1.5px solid #c9a227}
#print-root .foot{border-top:2px solid #c9a227;color:#7a6a2a}`;
document.head.appendChild(st);
const _rp=window.renderPrint||renderPrint;
window.renderPrint=renderPrint=function(inv,its){
 _rp(inv,its);
 const h=document.querySelector('#print-root .ph2');
 if(h&&!h.querySelector('.lg')){const l=h.firstElementChild;const w=document.createElement('div');w.className='lg';w.innerHTML='<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAAN8klEQVR4nO3de3BUd93H8Xc2F0KS3VxIuAUo0AjYUqFWUCgFLGIRbIutVjvaGR21to/6Rx31Gafj4yOO9hkfq9ax2qpj1WKtWiytvdCb0E6ldVqQUrVQ2seQQEJCrpsbuW2ePw6hSwhkz293zzm7v89r5kwus+fsl/D77Ln9fr+Tg7cWABcBs4FZJ5fR7+d4XIv4qw44AtTHfa0H/gG87lUROWnefghYAVwFXA0sTPP7SXY4CDx0cnkRiKXrjdIVgE3ANcAHgalpeg+xQzPwCPBHYIfPtUxoDbAXGNGiJQ3LS8A6AmgpsBP//0Ba7FieAi4hAGpwdk0x/P+jaLFriQG/x7mw4ov/APrPUaAWLV4s/cBNeKgQ51Pf73+4Fi3xy/04bdMVt1eBaoA/4VzLFwmaV3AuudclukLIxcY34FzhUeOXoFqC00Y3JbpConuA9wOP4y4wIn6J4YRgwvsGiQRgCfAcEEmyKBEvdQLLmaBbxUQBqMTZpcxOUVEiXjoIrAJazvaCcx3S5AHbUeOXzLUQeBCnLY/rXAH4MXBpqisS8dgqnLY8rrMdAm3AOekVyRbvBXaN/eXZAvAqsDid1Yh47HngsrG/HO8Q6GOo8Uv2WYXTtk8zdg8wCTgAzPWgIBGv/RunN8OpATZj9wA3o8Yv2WsecGP8L+L3AGHgDTSCS7JbE04X6iicvge4FTV+yX7TgC+N/hAfgLWelyLij7Wj34weAoVx+k6ke5YIkSAYAKqA6OgeYBNq/GKPAmAjvHUItNm3UkT8sRmcT/18nN5y6u4sNukEqkI486yo8YttSoF1IZw5fURstDQETPe7ChGfTFcAxGbTQ0CZ31WI+KRMewCxmQ6BxGrTc4ATOOMARGzTn4Mzr6KIlTTTm1hNARCrKQBiNQVArKYAiNUUALGaAiBWUwDEagqAWE0BEKspAGI1BUCspgCI1RQAsZoCIFZTAMRqCoBYTQEQqykAYjUFQKymAIjVFACxmgIgVlMAxGp5fheQjKd+WkOkONfVOv/7myYeeLrj1M8//HI1K95R4mob255p57u/bna1jgST9gBitYzeA0h2eeSO+VSV57teb+MX36C1c9joPbUHEKspAGI1BUCspgCI1RQAsZoCIFZTAMRqGX0fYNszHRQW5Lha5/XD/af9vOvlbmobBlxtY/+hPlevl+DK6ADc9UBL0tvYvqszBZVIptIhkFgto/cA4o0rV0c4f5b7J+nu2B3lQG3/xC/0kQIgE7rs4hLWXBJ2vd6B2hOBD4AOgcRqCoBYTQEQq2XtOUDN7ALeNqeQsnAupSVvLZHiEEWFqcv9X17qZutjbSnb3ljve3eYb39+puv1nt3TxVfvaEhDRdklqwIwv7qADSsjXLq0hJrZ7q9amDhQe8KT95H0yIoAfPLKCjasjDCv2ptGL9kjowMwe1o+W26ewQXzJ/tdimSojA3AtevK+Px1lRRPdjcrhEi8jAzAp66awk0frvS7DMkCGXcZ9LKLS7jxmil+lyFZIqMCsPC8SXzzphmEQu66QIucTcYEoLIsl+/dUk3x5IwpWTJAxrSmb9w4g6kV7idNEjmXjAjAvOoCli8u9rsMyUIZEYDNa8v8LkGyVEZcBl233N3szfGOtw/y/L4e/n6gl6PNgxxrHaSl48x5JG/YVMEXPlqVTJmSgQIfgMuXlRhNmArw3N5uvvXzRqI9sRRXJdki8AHYuKrUaL3WziFuvbOBgcGRFFck2STw5wCL5pp1cLvv8TY1fplQ4ANQHjHbSf3lpe4UVyLZKNABCBeFyMt1f9e3qXWQhuODaahIsk1S5wBXri4lFILDjQMcquunpy+1J5sVpWblNbao8UtikgrADZsqOG9GwamfWzuHaDzufPoeaR7kSNMAtY0DvFnfz4kB98fjlWVmXZ117C+JSioAMypPX31KaR5TSvNYXHPmAJXj7YM0HB+i4fgg/313Y0LbLwublWcSNrGT8TnAvOoCCvITX72qPJ8lCyaz9l2J39QaHjZryAX56i0qiTEOwHzD8bdHmhI/Pu85YXZOMXmSAiCJMQ7ArKlmd2cbWxKfirzXOACBvrglAWLcUqoNA+BmD3C02exqzvRKdZuWxBgHYIZhIzvcmPgeoKNrmI4u9w9AjhTnclFNoev1xD7GATD9lK13sQcAjG9oXbEiYrSe2MU4AHOmF0z8onG8ecTddNkHD5vNvPaR9eVc8nbNFyTnZhSA+Jtfbpgc0ry4v8fovQB+8rU5fOcLM9mwMkykWCfGciajO01zZ5oFwKSLwq493fT1x4yv7KxbHmbdcufhDtGeYdqjQ3T3nnl1qTxidtd59TvDLJp79vONqvI8cnJyaG4zO5QrKUrfxF9f/+x05iX4f/nPN90/GPC69eVct7484debjvtIhlEAqqtML4GaNYIndkfZ/N4yo3XjRYpziRSntkFVledRVT7xnzGR13jt/FmTePs8uy8WGH2szjQMwDHDAPzyoVb6BzSqS1LPKACmV4BMr+g0tQ3xg982G60rci5GAZhWYbY7r29y90DqeA/u7GT7zg7j9UXGYxSAqcYBSK6f/m33NPGv/9NT2iV1XAcgPy/HqJvy8PCIcdeGeF/5YQNtnUNJb0cEDAIwa5rhCXBrakZptXQM8dlv1bH3QG9Ktid2cx2AaYbzc7Z0pO5T+0jzIDd/p57vb22iu9d9XyGRUa4DYDpM0aRT20R+/2QHN3z9MLtf0QwQYsb1wXxZODgBAOfS6i23H6WyLJcNK0tZtbSYixcVpeW9JPu4DoBpl4R0T0/Y0jHM1sfa2PpYG+WRXK5YEWF+dQGREufub8nkEOWRXMLFuRowI6e4DkChYeMZGPTuTm57dJj7n2h3tY7p5Ljbnmnnu7/OzJt0n/zGYb9L8J0+CsVqrgNgOk436E93KSoM5qGdpJfr//WuHrOTWdPuE14x7a2Zipt74h/XAag7Ztaf54L5hYF+wN3C88ymeUmmf5P4z3WL3HugjyGDCatKinK5fkPigyO8NLMqnwXnmfWLP1hrNmRTgsF1AAYGR3ij3t243lGf2FgRyNkaPvy+MqP1oj3D9PVrGsZMZnRMsvsVs3G6kyeF+N4t1dTMNjvcSIcrVoT5+AcqjNZt1BTsGS8HcP0RNrUij+23zyfXYO5+cO4JbN/Vyc+2tdA1zvhcL8yozONz11ay/j0Ro2cQgDNS7e5tLQm//sLzC1n/7rCr9xgcGuHOP7z1HuGiEJ/ePMXVNgDufbSN1k71mxrL6NJHc9sQjz7fyVVryozetCA/xHXry7l6TSn7D/Wx57U+Xvt3Hx1dw7RFh2luS21358qyPKaU5lIeyWVxzWSWX1jEkgXJdZfo7B7m3kfbXK1z/qxJXL/B3d7mRH/stAAUFYZcbwPg4Wc7FYBxGF+bvPMPLVy+LJzUrAWTCkIsu7CYZRdm3kOwf7ej3fieiASH8XXJjq5hfvVnd5+A2aI9OsQ9D7f6XYakQFIX5u99tI3H/xpNVS0Z4/tbM7Pvj5wp6TtTW37eyAv77emPf8d9zTz5YpffZUiKJB2AWMwZp7vvYPYPUbz/iXbu2+Gul6kEW0r6JgwOjXDL7Uc5VGd2gywT7Hq5S3MTZaGUdc7pPRHjc9+uY/vODmKx7Lk72tcf4+5tLfznjxr8LkXSIKVdNHv6Ytx2TxNP/a2LWz89jZlVZpPoBsWrb/Sx5WfHjDsASvClpXvmy//q5fqv1XL/E+1GHef8Fu0Z5vZ7m/jMljo1/ixn1BXCjUVzJ3HVmjJWv7MkkDMkxzvc2M+ze7p54OkOmlJ8N1qCKe0BiPeuC4q4fFmYyy4uDswIsaPNAzy3t5sdu6McqM3ek3gZn6cBiDelNJfplflMLc9z+uqc7K9TUZpHaUkuoRQ96ndkxDlBj/YME+05+bXbeVJNfdMg+w9prlGb+RYAkSAI7hhFEQ8oAGI1BUCspgCI1RQAsZoCIFZTAMRqCoBYTQEQqykAYjUFQKymAIjVFACxmgIgVlMAxGoKgFgtBDT5XYSIT5pCwDG/qxDxyTEFQGxWqwCIzY6FgFq/qxDxiQ6BxGrHQsA+v6sQ8cm+0emn6oFZflYi4rEGoHr0RtgzflYi4oOn4K07wTt8LETEDzvAmRoRIAI0A8F5hLtI+gwAVUB0dA8QBV70rx4RT+3EafOndYbTYZDY4lRbj5+EPAK8DkzzvBwR7zQDNUAXnL4HiAL/40dFIh66jZONH07fA4BzEvwaMM/LikQ8UgssAk49CmjsgJh+YIuHBYl46ZvENX44cw8ATij2ARd5UJCIV/4BLAFi8b8cb0hkDPgvLyoS8dBXGNP44exjgrcDv0hnNSIeuoezXOY/17MY84BdwKVpKEjEKy8Aq4FxH/w80cNIK4G9wOwUFyXihSPAUqD1bC+YaFqUFuBKTt42FskgUWAj52j8kNi8QK8AH2GcEwiRgIoB1wKvTvTCRCfGehL4ENCbRFEiXujFaatPJ/Liic4BxloKPAjMdbmeiBdqcRr/vkRXcBsAgArgz8BKg3VF0mU3zvlqm5uVTOYGbQPWAncZrCuSDnfhtElXjT8V1uBcZx3RosWH5QWcNui7jcAe/P+DaLFj2YtzuBMoOcA1OJ2O/P4DacnOZbThm5y7jitlGxpjE04YPghMTdN7iB2agUeAP5KGYbvpCsCoEPAe4OqTy8I0v59kh4PAQ8DDOMf5absJm+4AjLUAWIzTt2g2zmx0o1/neFyL+KsOp69O/cmvo9+/ijM23RP/D2nUIMgWlMV1AAAAAElFTkSuQmCC" alt="">';w.appendChild(l);h.insertBefore(w,h.firstChild);}
};
async function capPng(){
 await loadPdfLibs();
 try{await document.fonts.ready;await document.fonts.load('700 16px Cairo');}catch(e){}
 const el=document.getElementById('print-root');const prev=el.getAttribute('style')||'';
 el.style.cssText='display:block;position:fixed;left:-10000px;top:0;width:820px;min-width:820px;background:#fff;z-index:-1;direction:rtl;font-family:Cairo,system-ui,sans-serif;color:#111';
 await new Promise(r=>setTimeout(r,200));
 let c;try{c=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',windowWidth:820,useCORS:true});}finally{el.setAttribute('style',prev);}
 return await new Promise(r=>c.toBlob(r,'image/png'));
}
window.shareInvoiceImg=async function(inv,its){
 invBar('⏳ بيجهز صورة الفاتورة…');
 try{
 renderPrint(inv,its);
 const b=await capPng();const __mb=(typeof invMultiSameDay==='function')?await invMultiSameDay(inv):false;const f=new File([b],(typeof invBaseName==='function'?invBaseName(Object.assign({},inv,{__multi:__mb})):'فاتورة '+inv.invoice_no)+'.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'فاتورة '+COMPANY+' رقم '+inv.invoice_no});invBar(null);return;}catch(e){if(e&&e.name==='AbortError'){invBar(null);return;}}}
 const u=URL.createObjectURL(f);
 invBar('✅ الصورة جاهزة<div style="display:flex;gap:8px;margin-top:8px"><a href="'+u+'" download="'+f.name+'" style="flex:1;background:var(--g);color:#fff;border-radius:10px;padding:13px;font-weight:800;text-decoration:none">⬇️ تحميل الصورة</a><button id="ib-x" style="background:#0B4A44;border:0;color:#fff;border-radius:10px;padding:12px 14px;font-size:15px">✖</button></div>');
 document.getElementById('ib-x').onclick=()=>invBar(null);
 }catch(e){invBar(null);alert('مشكلة في تجهيز الصورة: '+(e&&e.message||e));}
};
const _sd=window.saleDone||saleDone;
window.saleDone=saleDone=async function(id,back){
 await _sd(id,back);
 try{const {data:inv}=await sb.from('pest_invoices').select('*, pest_customers(name,phone,area), pest_trucks(name)').eq('id',id).single();
 const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit)').eq('invoice_id',id);
 const dn=document.getElementById('dn');if(dn&&inv){const b=homeBtn('🖼️','ابعت الفاتورة صورة','لو الـ PDF مش مناسب',()=>shareInvoiceImg(inv,its),true);dn.insertBefore(b,dn.children[2]||null);}}catch(e){}
};
})();
;(function(){
let per='7';
async function repPerf(back){
 const n=per==='all'?3650:+per; const start=per==='0'?cairoDay(new Date()):cairoDay(new Date(Date.now()-(n)*864e5));
 const since=new Date(Date.now()-(n+2)*864e5).toISOString();
 const inD=r=>cairoDay(new Date(r.created_at))>=start;
 const [pr,iv,py,ld,rt,cn]=await Promise.all([
  sb.from('pest_profiles').select('user_id,display_name,role,truck_id').eq('role','sales'),
  sb.from('pest_invoices').select('id,truck_id,total,paid_amount,payment_type,created_at,created_by').eq('delivered',true).eq('canceled',false).gte('created_at',since).limit(5000),
  sb.from('pest_payments').select('amount,invoice_id,created_by,created_at').is('invoice_id',null).gte('created_at',since).eq('canceled',false).limit(5000),
  sb.from('pest_loads').select('truck_id,qty,created_at').gte('created_at',since).limit(10000),
  sb.from('pest_returns').select('truck_id,qty,created_at').gte('created_at',since).limit(10000),
  sb.from('pest_credit_notes').select('invoice_id,total,created_at').gte('created_at',since).limit(2000)]);
 const reps=(pr.data||[]);
 const rows=reps.map(p=>{
  const myI=(iv.data||[]).filter(r=>inD(r)&&(r.truck_id===p.truck_id));
  const sales=myI.reduce((t,r)=>t+ +r.total,0);
  const cashIn=myI.reduce((t,r)=>t+(r.payment_type==='cash'?+r.total:+(r.paid_amount||0)),0);
  const credit=sales-cashIn;
  const debtCol=(py.data||[]).filter(r=>inD(r)&&r.created_by===p.user_id).reduce((t,r)=>t+ +r.amount,0);
  const loaded=(ld.data||[]).filter(r=>inD(r)&&r.truck_id===p.truck_id).reduce((t,r)=>t+ +r.qty,0);
  const ret=(rt.data||[]).filter(r=>inD(r)&&r.truck_id===p.truck_id).reduce((t,r)=>t+ +r.qty,0);
  return {name:p.display_name||'مندوب',truck:(trucks.find(t=>t.id===p.truck_id)||{}).name||'',cnt:myI.length,sales,cashIn,credit,debtCol,loaded,ret,rate:loaded>0?ret/loaded*100:null};
 }).sort((a,b)=>b.sales-a.sales);
 const lbl={'0':'النهاردة','7':'آخر 7 أيام','30':'آخر 30 يوم','all':'الكل'};
 const best=rows[0]&&rows[0].sales>0?rows[0].name:null;
 const card=r=>`<div class="card" style="margin-bottom:12px;${r.name===best?'border:2px solid #16736B;box-shadow:0 0 0 3px rgba(22,115,107,.10)':''}">
 <div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">${esc(r.name)}${r.name===best?'<span class="best-badge">الأعلى مبيعًا</span>':''}</b><span class="small">${esc(r.truck)}</span></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
 <div class="kpi"><div class="kh">المبيعات</div><div class="kv" style="font-weight:800">${money(r.sales)}</div><div class="ks">${r.cnt} فاتورة</div></div>
 <div class="kpi"><div class="kh">اتقبض من المبيعات</div><div class="kv" style="font-weight:800">${money(r.cashIn)}</div><div class="ks">المتبقي على المناديب ${money(r.credit)}</div></div>
 <div class="kpi"><div class="kh">تحصيل ديون قديمة</div><div class="kv" style="font-weight:800">${money(r.debtCol)}</div></div>
 <div class="kpi"><div class="kh">نسبة المرتجع</div><div class="kv" style="font-weight:800;color:${r.rate!=null&&r.rate>20?'var(--redInk)':'inherit'}">${r.rate==null?'—':fmt(Math.round(r.rate*10)/10)+'%'}</div><div class="ks">رجّع ${fmt(r.ret)} من ${fmt(r.loaded)}</div></div>
 </div></div>`;
 const tot=rows.reduce((a,r)=>({s:a.s+r.sales,c:a.c+r.cashIn,d:a.d+r.debtCol}),{s:0,c:0,d:0});
 shell('الأداء',`<button class="back" id="rpb">→ رجوع</button>
 <div class="card"><h3>📈 أداء المناديب</h3>
 <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">${Object.keys(lbl).map(k=>`<button class="pill rp" data-k="${k}" style="padding:9px 14px;border-radius:999px;border:1.5px solid ${k===per?'#16736B':'var(--line)'};background:${k===per?'#E6F2F0':'var(--card)'};color:${k===per?'#0F5B54':'inherit'};font-weight:${k===per?'800':'700'};font-family:inherit;font-weight:700">${lbl[k]}</button>`).join('')}</div>
 <p class="small">الإجمالي (${lbl[per]}): مبيعات ${money(tot.s)} · اتقبض من المبيعات ${money(tot.c)} · المتبقي على المناديب ${money(tot.s-tot.c)} · تحصيل ديون ${money(tot.d)}</p></div>
 ${rows.length?rows.map(card).join(''):'<div class="card">مفيش مناديب.</div>'}
 <p class="small" style="margin:8px 4px">المبيعات = الفواتير المسلّمة وغير الملغية. نسبة المرتجع = اللي رجع للمخزن ÷ اللي اتحمّل على العربية في نفس الفترة (بتبقى دقيقة أكتر على فترات أطول). الأرقام دي من تسجيل الفواتير والجرد، مش من عدّ فعلي للبضاعة.</p>`);
 document.getElementById('rpb').onclick=()=>back();
 document.querySelectorAll('.rp').forEach(b=>b.onclick=()=>{per=b.dataset.k;repPerf(back);});
}
window.repPerf=repPerf;
const _oh=window.ownerHome;
window.ownerHome=async function(){await _oh();const run=()=>{try{if(window.__creditWatch)window.__creditWatch();}catch(e){}};run();setTimeout(run,400);setTimeout(run,1400);};
})();

/* ===== النسخ التلقائية اليومية ===== */
(function(){
const orig=window.backupAll;
function fmt(d){const p=String(d).split('-');return p.length==3?p[2]+'/'+p[1]+'/'+p[0]:d;}
async function loadList(box){
 box.innerHTML='<div class="small">بيحمّل…</div>';
 const {data,error}=await sb.from('pest_backups').select('day,created_at').order('day',{ascending:false});
 if(error){box.innerHTML='<div class="small" style="color:var(--redInk)">مش قادر يحمّل القايمة</div>';return;}
 if(!data.length){box.innerHTML='<div class="small">لسه مفيش نسخ تلقائية. أول نسخة هتتعمل الليلة الساعة 3 الفجر، أو دوس "اعمل نسخة دلوقتي".</div>';return;}
 box.innerHTML=data.map(r=>{const t=new Date(r.created_at);const hh=t.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Cairo',numberingSystem:'latn'});
  return `<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-top:1px solid var(--line,#ddd)"><div><b>${fmt(r.day)}</b><div class="small">اتعملت ${hh}</div></div><button class="big" data-day="${r.day}" style="width:auto;padding:8px 14px;font-size:15px">⬇️ إكسل</button></div>`;}).join('');
 box.querySelectorAll('button[data-day]').forEach(b=>b.onclick=async()=>{
  const day=b.dataset.day; b.disabled=true; b.textContent='…';
  const {data:row,error:e}=await sb.from('pest_backups').select('data').eq('day',day).single();
  if(e||!row){b.textContent='فشل';b.disabled=false;return;}
  window.__bkSnap=row.data; window.__bkDay=day;
  const go=document.getElementById('bkgo'); go.click();
  const t0=Date.now(); await new Promise(r=>setTimeout(r,300));
  while(go.disabled&&Date.now()-t0<60000) await new Promise(r=>setTimeout(r,300));
  window.__bkSnap=null; window.__bkDay=null; b.textContent='⬇️ إكسل'; b.disabled=false;
 });
}
window.backupAll=function(back){
 orig(back);
 const st=document.getElementById('bkst'); if(!st)return;
 const card=st.parentElement.parentElement;
 const c=document.createElement('div'); c.className='card';
 c.innerHTML=`<h2>🗓️ النسخ التلقائية</h2><p class="small">السيستم بياخد نسخة كاملة كل ليلة لوحده وبيحتفظ بآخر 30 يوم. دوس على أي يوم تنزّله إكسل.</p><button class="big" id="bknow">اعمل نسخة دلوقتي</button><div id="bkmsg" class="small" style="margin:8px 0"></div><div id="bklist"></div><p class="small" style="margin-top:10px">⚠️ النسخ دي محفوظة جوه نفس السيستم. نزّل نسخة إكسل على موبايلك كل أسبوع كأمان إضافي.</p>`;
 card.parentElement.insertBefore(c,card.nextSibling);
 const list=c.querySelector('#bklist'); loadList(list);
 c.querySelector('#bknow').onclick=async()=>{
  const m=c.querySelector('#bkmsg'); m.textContent='بيعمل النسخة…';
  const {error}=await sb.rpc('pest_make_backup_now');
  m.innerHTML=error?'<span style="color:var(--redInk)">فشل: '+error.message+'</span>':'<b style="color:var(--g)">✔ النسخة اتعملت</b>'; loadList(list);
 };
};
})();

;(function(){const SRC='data:image/png;base64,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';const _rr=window.renderReceipt||renderReceipt;window.renderReceipt=renderReceipt=function(c,p,b){_rr(c,p,b);const h=document.querySelector('#print-root .ph2');if(h&&!h.querySelector('.lg')){const l=h.firstElementChild;const w=document.createElement('div');w.className='lg';w.innerHTML='<img src="'+SRC+'">';h.insertBefore(w,l);w.appendChild(l);}};})();
