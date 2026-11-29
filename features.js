/* ===== features.js: ميزات إضافية (تُحمّل بعد app.js) ===== */
(function(){
const RED='background:#fdecec;border:2px solid var(--red);border-radius:16px;padding:14px;margin-bottom:12px;text-align:right;cursor:pointer';
function alertCard(id,title,lines,fn){
 const d=document.createElement('div');d.id=id;d.style.cssText=RED;
 d.innerHTML=`<b style="color:var(--redInk);font-size:17px">${title}</b>${lines.map(l=>`<div style="color:var(--redInk);margin-top:4px">${l}</div>`).join('')}<div style="color:var(--redInk);margin-top:4px;font-size:13px">اضغط للتفاصيل.</div>`;
 d.onclick=fn;return d;
}
function putAlert(el){
 const hm=document.getElementById('hm');if(!hm||!hm.parentElement)return;
 const box=hm.parentElement;
 const gal=document.getElementById('gal');
 if(gal&&gal.nextSibling)box.insertBefore(el,gal.nextSibling);else box.insertBefore(el,box.firstChild);
}
/* ---------- 2) حد أدنى للمخزن + قايمة الشراء ---------- */
async function lowRows(){
 const [{data:ws},{data:ps}]=await Promise.all([
  sb.from('pest_v_warehouse_stock').select('product_id,name,unit,qty'),
  sb.from('pest_products').select('id,name,unit,low_stock_at')]);
 const meta={};(ps||[]).forEach(p=>{meta[p.id]=p;});
 return (ws||[]).map(r=>{const p=meta[r.product_id]||{};const set=p.low_stock_at!=null;const th=set?+p.low_stock_at:10;
  return {pid:r.product_id,name:r.name||p.name,unit:r.unit||p.unit||'',qty:+r.qty||0,th,set,need:Math.ceil(Math.max(th*2-(+r.qty||0),th)*2)/2};})
  .filter(r=>r.qty<=r.th).sort((a,b)=>(a.qty-a.th)-(b.qty-b.th));
}
async function restockList(back){
 const rows=await lowRows();
 const trs=rows.length?rows.map(r=>`<tr><td><b>${esc(r.name)}</b>${r.set?'':'<div class="cph">حد افتراضي</div>'}</td><td style="color:${r.qty<=0?'var(--red)':'var(--accInk)'}"><b>${fmt(r.qty)}</b></td><td class="small">${fmt(r.th)}</td><td><b>${fmt(r.need)}</b> <span class="small">${esc(r.unit)}</span></td></tr>`).join(''):'<tr><td colspan="4">كل الأصناف فوق الحد الأدنى 👌</td></tr>';
 shell('قايمة الشراء',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📉 قايمة الشراء (${rows.length} صنف)</h2>
 <p class="small" style="margin-bottom:8px">أي صنف رصيد المخزن بتاعه وصل للحد الأدنى أو أقل بيظهر هنا. الكمية المطلوبة بتوصّله لضعف الحد الأدنى. لو الصنف ما اتحددش له حد، بنستخدم ١٠.</p>
 <table><tr><th>الصنف</th><th>المتاح</th><th>الحد</th><th>اشتري</th></tr>${trs}</table>
 ${rows.length?'<button class="big go" id="rs-cp">نسخ القايمة</button><button class="big" id="rs-wa">إرسال على واتساب</button>':''}
 <button class="big" id="rs-min">تحديد الحد الأدنى للأصناف</button>
 <div id="rs-m"></div>
 </div>`);
 document.getElementById('bk').onclick=back;
 const txt=()=>'قايمة الشراء - شركة لايق\n'+rows.map(r=>`${r.name}: المتاح ${fmt(r.qty)} / اشتري ${fmt(r.need)} ${r.unit}`).join('\n');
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
 <p class="small" style="margin-bottom:8px">اكتب لكل صنف أقل كمية عايز المخزن ينزل عنها. بعد ما تكتب الرقم اضغط حفظ. الفاضي معناه الحد الافتراضي (١٠).</p>
 <input id="mn-q" placeholder="ابحث باسم الصنف..." style="margin-bottom:8px">
 <div id="mn-l"></div><div id="mn-m"></div></div>`);
 document.getElementById('bk').onclick=back;
 const draw=()=>{
  const t=norm(document.getElementById('mn-q').value.trim());
  const hits=(t?(ps||[]).filter(p=>norm(p.name).includes(t)):(ps||[])).slice(0,40);
  document.getElementById('mn-l').innerHTML=hits.length?hits.map(p=>`<div class="item" style="text-align:right"><b>${esc(p.name)}</b><div class="small">المتاح: ${fmt(stock[p.id]||0)} ${esc(p.unit||'')}</div>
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
const _so=window.storeHome, _oh=window.ownerHome;
window.storeHome=async function(){await _so();window.__lowBack=window.storeHome;lowAlert();};
window.ownerHome=async function(){await _oh();window.__lowBack=window.ownerHome;lowAlert();};
})();
