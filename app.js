
const SUPA_URL='https://yomiwucdhbnkktafijpo.supabase.co';
const SUPA_KEY='sb_publishable_k7Z5ugAwF0YVybO9xYjkTQ_JnlfWLf2';
const COMPANY='أسراب أجرو';
const COMPANY_SHORT='أسراب أجرو';
const COMPANY_SUB='للمبيدات الحشرية';
const ICO={
'🏠':'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
'🔔':'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
'🚪':'<path d="M14 3H6v18h8"/><path d="M18 8l4 4-4 4"/><path d="M22 12H10"/>',
'📈':'<path d="M3 17l6-6 4 4 8-8"/><path d="M21 7v5h-5"/>',
'📁':'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
'🚚':'<path d="M2 7h11v9H2z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="6" cy="18.5" r="1.7"/><circle cx="16.5" cy="18.5" r="1.7"/>',
'📝':'<path d="M5 3h9l5 5v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><path d="M8 13h7M8 17h5"/>',
'📊':'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
'📉':'<path d="M3 7l6 6 4-4 7 7"/><path d="M20 16v-5h-5"/>',
'💰':'<ellipse cx="12" cy="6.5" rx="7" ry="3"/><path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
'🧾':'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
'⏳':'<path d="M7 3h10M7 21h10"/><path d="M8 3c0 4 4 5 4 9s-4 5-4 9"/><path d="M16 3c0 4-4 5-4 9s4 5 4 9"/>',
'⏰':'<circle cx="12" cy="13" r="7"/><path d="M12 10v3l2 2"/><path d="M5 4L3 6M19 4l2 2"/>',
'🗓️':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
'💾':'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h7V3"/><rect x="8" y="13" width="8" height="6"/>',
'📋':'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4"/><path d="M8.5 11l2 2 4-4M8.5 17h7"/>',
'👥':'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 6.1M17.5 14.6c2.1.7 3.5 2.4 3.5 5.4"/>',
'📨':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5L12 13l8.5-6.5"/>',
'📦':'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
'↩️':'<path d="M9 5L4 10l5 5"/><path d="M4 10h10a6 6 0 0 1 0 12h-3"/>',
'📥':'<path d="M12 3v11"/><path d="M8 11l4 4 4-4"/><path d="M4 20h16"/>',
'➕':'<path d="M12 5v14M5 12h14"/>',
'💵':'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9v6M18 9v6"/>',
'🏪':'<path d="M4 9h16v11H4z"/><path d="M3 9l2-5h14l2 5"/><path d="M9 20v-6h6v6"/>',
'👑':'<path d="M3 8l4 3 5-6 5 6 4-3-2 11H5z"/>',
'🎨':'<path d="M12 3a9 9 0 1 0 0 18h1.6a1.9 1.9 0 0 0 0-3.8H13a2 2 0 0 1 0-4h4.2A2.8 2.8 0 0 0 20 10.4 7.4 7.4 0 0 0 12 3z"/><circle cx="7.6" cy="11.2" r=".9"/><circle cx="11.4" cy="7.6" r=".9"/><circle cx="15.8" cy="9.6" r=".9"/>',
'⚙️':'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
'⚙':'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
'✅':'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9.5"/>',
'✍️':'<path d="M4 20h16"/><path d="M14.5 4.5l3 3L9 16l-4 1 1-4z"/>',
'✍':'<path d="M4 20h16"/><path d="M14.5 4.5l3 3L9 16l-4 1 1-4z"/>',
'✏️':'<path d="M4 20h16"/><path d="M14.5 4.5l3 3L9 16l-4 1 1-4z"/>',
'✏':'<path d="M4 20h16"/><path d="M14.5 4.5l3 3L9 16l-4 1 1-4z"/>',
'⬇️':'<path d="M12 3v12"/><path d="M7.5 11l4.5 4.5L16.5 11"/><path d="M4 20h16"/>',
'⬇':'<path d="M12 3v12"/><path d="M7.5 11l4.5 4.5L16.5 11"/><path d="M4 20h16"/>',
'🏭':'<path d="M3 20V10l5 3V10l5 3V8l8 4v8z"/><path d="M3 20h18"/>',
'🏷️':'<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.5" cy="8.5" r="1.4"/>',
'🏷':'<path d="M4 4h8l8 8-8 8-8-8z"/><circle cx="8.5" cy="8.5" r="1.4"/>',
'💬':'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
'💲':'<path d="M12 3v18"/><path d="M16 7.5c0-1.9-1.8-3-4-3s-4 1-4 3 1.8 2.6 4 3 4 1.1 4 3-1.8 3-4 3-4-1.1-4-3"/>',
'💹':'<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
'📒':'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 4v16M11 9h6M11 13h6"/>',
'📤':'<path d="M12 20V8"/><path d="M7.5 12.5L12 8l4.5 4.5"/><path d="M4 4h16"/>',
'📲':'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><path d="M9 7h6M9 10.5h4"/>',
'🔁':'<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8"/><path d="M20 4v4h-4"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 16"/><path d="M4 20v-4h4"/>',
'🖨️':'<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="7" rx="2"/><path d="M7 15h10v6H7z"/>',
'🖨':'<path d="M7 8V3h10v5"/><rect x="4" y="8" width="16" height="7" rx="2"/><path d="M7 15h10v6H7z"/>',
'🖼️':'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4 18l5-5 3.5 3.5L16 13l4 4"/>',
'🖼':'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10" r="1.6"/><path d="M4 18l5-5 3.5 3.5L16 13l4 4"/>',
'🚫':'<circle cx="12" cy="12" r="9"/><path d="M6 18L18 6"/>',
'🧭':'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
'⚠️':'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
'⚠':'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
'☰':'<path d="M4 7h16M4 12h16M4 17h16"/>',
'▦':'<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>'
};
const ICO_DEF='<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>';
function ico(k){return ICO[k]||ICO[String(k||'').replace(/\uFE0F/g,'')]||ICO_DEF;}
function IC(k){return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ico(k)+'</svg>';}

const sb=supabase.createClient(SUPA_URL,SUPA_KEY);
let __PROD=null,__PRODat=0;
async function productsCached(){
 if(__PROD&&Date.now()-__PRODat<300000)return __PROD;
 const {data}=await sb.from('pest_products').select('id,name,unit,price,pack_qty,card').order('name');
 __PROD=data||[];__PRODat=Date.now();return __PROD;
}
function invalidateProducts(){__PROD=null;__PRODat=0;try{localStorage.removeItem('mobidat_products_v1');}catch(e){}}
const root=document.getElementById('root');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=n=>(+n).toLocaleString('en-EG',{maximumFractionDigits:2});
const money=n=>fmt(n)+' ج.م';
/* v207: صفر عبوة بدل 0 في كل مكان قراءة للكمية */
const qtyW=(q,u)=>{const n=+q||0;const un=String(u||'').trim()||'عبوة';return n?fmt(n)+' '+un:'صفر '+un;};
const qtyS=q=>{const n=+q||0;return n?fmt(n):'صفر';};
/* v210: أصناف مطلوبة في حمولة ومش موجودة في المخزن */
const UNAVAIL_NAMES=['تورمالين 1كجم','سوبر هيومات 10لتر','سوبر هيومات 5لتر','هيوميك الحسام 1كجم'];
const isUnavail=(name,qty)=>(+qty||0)<=0.0001&&UNAVAIL_NAMES.indexOf(String(name||'').trim())>-1;
const unavailTag='<b style="color:var(--redInk)">غير متاح بالمخزن</b>';
const PAY={cash:'كاش',wallet:'محفظة',instapay:'انستاباي'};
const cairoDay=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
const AR_MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const __cp=d=>{const o={};new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(d).forEach(x=>{o[x.type]=x.value;});return o;};
const fmtDT=iso=>{const d=new Date(iso);if(isNaN(d.getTime()))return String(iso||'');const o=__cp(d);const h=+o.hour%24;const ap=h<12?'ص':'م';const h12=h%12===0?12:h%12;return (+o.day)+' '+AR_MONTHS[+o.month-1]+' · '+String(h12).padStart(2,'0')+':'+o.minute+' '+ap;};
const LOGO_PNG='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAMHklEQVR42u2daYxlRRXHf1V1396vl+mhaYZlgHEWBIdV0CHIyKKAICgmGjRgZOLKB0ncEpBAJPpJ4o4SFI2aEFmCRAIkoDEsakAHhrBvszcz3dPT0/3Wu1T5oe59777u97pfMysz9yQ3/d5dqur+q845/3Oqup6gvQhAAkH4fTFwPvAJ4HjgCGAovO9gEANsB0aAt4C/AY8DG8PrCtDhfXOKjH0+AbgTGA0fPpSO0fDdT+iATVtR4d8ccBtQixWoAT8clfogBEyH7+ZPe79aiEVuLhCjC0uBp2MF+AcpYN0A6se+PwW8rxOIcfA2hQ94hyhw7YD0ws+bgCXTQYwcxgCwLgaeSY6WI8LkuRArGTnRyO7dlYDXNYh3TvMZnBbqu5+obVd20QNOjXveB2MOIwFq9iPC6AFACWAF8DyQDi8cLOR4b5JuAdSBlRL4WAieTsDrSkSIVQa4SAKXJZi8a7lMhnEuyeib9ygEWCyBBQke71oWiDD+kwkW70q06DZFk8jcqatEEgATABMAEwATSQDcl+LscYreJp4xZu5r7+WQJOGBcZUUMxEypnNH71EAU44gmxatlQmo1DQA+axsrU1ArW7wA3Noq7BSgiAwXHBWkVu+uoiJko+Uwk62CLjmpg1k05I7bzoGNwTLGMhnJDf+cgv/eLaEkoJA718glRIsPiLdMgqlhEpVs3m7t/dtYDol6C8qDKYJoAQlQSnoKypcPwZgVpJy9n8SSIRq2t+j+OMPFlPISYLAnuvJS/69rswXb97QuG+vAag1uK7G9TRSNAE08WsRgIAj7fkDSVzPkHJMA0DXM3i+2TdeOOUIensUvjYo1QRQCjsCe3tiI1BDPrdvRqCUINqkO9uZDCGaR/z7XgVQhw353ysVvv2TzdQ9gxDNJo/u9FFKcMMvttLwFwYcB154o2rL2It8xo7yvVP+HgEwevf1W13Wb3U7csN7H5/oSB268R9CgJKibQfO9vy5p/UwNOjg+8363MDw+H+mqNR0W9u2X4i0EOAoS2Pi1GSuxnXrfKeX261c+6mFnH1ygXJFI6Rt42Q54L8vVSyAB0IkEjUiMrhHDaU4ejhNb0FRyEmkbA9IOiV4+e0az71a7TgSovPLj81w/geLoYmw5zJpwZNry6x7vfPzlZpmqqwpV3Wjk0sVvUeiIGdPjTwTTjtffHYvnzy3j5OW5CjmJVIKlKTtlFUQGPqLit/cN8Zzr1aRAtoNMCkEgTGsXJrjhjXDTJY0Ulon0F9UfP9XI6x7vdq4r52JkDJ0JrHPB4QNjOxbyhHcuGaYK8/vxxio1jU112AwYU+b9l5QQLXe3VCou4bRnT5T5SaAnm+6fv6AdCIitGHfunqIqy4eYHQ8AGGJtFVT05JMmO4ElBRIMT8b6yjRGE2O6v75Aw7AKPy69Jw+rr50kNFxH6kEAtGwb9m0VWMhrH0sVw8w5rw/AYy425UX9OPGuF8E3uZtLs+8VGFsp48XGI4ZTnPJ2b34wezk9KAB0Bp/AYaGLYvUUYZh2PuPz3LS8VlqdWuXIvA2vuPypZs3MD4ZNMo7ZVmOyz7S957OvsxwULNdDLT1lIE2aN1KEaI448ihFD151QiLtDbks5KHn5pkfDIg5QjSKWu3egvqoMsfOu3iRq3hK1cuZMlRGV7bWGNk1GPDiMeOXT7bxr2WBIDNvsQNvcAPDO/s8BDClmWwHbC/01X7BEBjrNaee3oPq1YWKFV1OPoM28Z9Pve9txmfDBo2LJeRMxmKiUUgB/mSJacdIe4rSIp5xfadPl4YP2YzgkpNz+BcE1NBC0jG2ExMPmutg3IERhsEoiN5jeiNkp29fUSIu2UH7QaGae3fMFfZrFfJ3bSBUbXFHsVgn7VXjrINTzuCkVGPar01+H5nzMN1bf4vrsKrTi7Y/Jqr8Xyrvu0ojBA25xZog+vbv9MP19cE2lAJ655Lpj9vDDiOCMESOCH3nCrrlnony/MP75wZrNjA8GCKQk5RqWuksDZMKdg65jVCq4jCvLaxzthEQH9R4QcGKaFc06w6uYeffeconlhbZrIU4AeGFcdmWuyn5YZw3JEZzj+zGIZcTc4YgSWF5ZunLs9bjRCdkw0pR7BqZYF0WmDCNbcpR7B93MN1beQjpY1qLjyryK5yYLNBGooFheOIeYHYqsIhgkcfnkYqWlZMGwMjo35LY6W0Kvzov3ax5oqFjE74pBxbiucbPnpGkQs/1IvvmzArbai7rcBUa5pzTu3hvDOLLWoaRnktZjUIDDVXd1RlbQx9ecWt31jEYL+DH3ZCqRLgBZDPNR/MZeCmLw8jpWi8pjFQc3XDD3QDpNMupTK0wEFJgQmLFlguuGXUndHjUsDt945x6oo8pyzPsXNXYLPRgjDjYQl2p+xuNNpcb+7WzpUdjtpUrmoyad0AUCmBo5q2L5qKrNRnzlfON8kg22VGDxtwbENNs0IvMGwd9cLRYFoMc6mi+e5Pt/DimzUW9DmkU6JBXxB2ZERH25em9Z5OR6CN5aWxww9mJlPNtOc839o5z2/9bBOx0+poU/5s9Mtpl9hc2O8QBHbkGEAq26tT5aDVjcVoz6ZtHtfctIFrrxjkolW9HDmUIuVIhGgG+34w05EYA9m0IJeZP8mO0lm5jGgZpQO9DoN9TRXenamAYkHSN0sA4LRLzRdysmnsjTXsNTegWte0S0xFIFZqmp/fPcpdf93BymU5lhyVoZCTFAsSgWB40OGc03oaZXebUJ0tFs9lJC+8Xmucq7mGPz88Tj4n0bsZc0cJ27e3uLuXTDChwQfRsUERiFJAqap5+vkyTz9fbrnntBU5zjuzSK1uR4Y2hmxG8sTaErffM7ZHkrrVsBP3hrTrXKddGDc24aOUtWEy5HULehXHHZlmZMwj5XReRWCwRlvGpgWVst52+bFZ0o4l5CrqCSPYMeHjKNGyOkHHmW/MyTUoVMwjTI/ToynVPQlcp/edFolYz/H861UuX93f8gLawPWfH2L91s0NZzLbmA3iXz3DYJ/DFav7cb1mIkIg0NqwaZuHHxiMMQS6meGWkhlAeb6xYDuxa05zEjyaKthX0rK4KFKDwwYc7v7RcfQXVYPQamPj3u3jHo88PcnLb9XYMekTBLOrVX9RseLYLB//cC9HH56iFvJAra192bTN4ws3rGeqEjTqF8APr1vEiUuyVGu2efm84NkXq9xyxwjXffYwLjm7l8lygBCCTEqwcZvL9T/eYp0f+27J2QwnIqWdCP/lX0a59etHUPc0EquS1bpmsM9hzRWDaNOdwY+4W901VF1jIxtjVTSfVfz2gTGmKoHNJcYc9NHDaZYvzlIKvXZvQfJOSOSHB1OsOC7L+C4fIQX5tI1n90fewmnnuqUU3P/3CQ4fdPjmVUPsKml8XyOlwPMNdU8zHysT2VIhrC2RUjA04HDH/Tt48J+7rF3TpqXEal1TquoG7RGSBguou5qpSjhNKQU6EI0ldAdERlprG9Pefs8YpYrma59ZSH/RoVzTeL5uIdPzoRwpKegpKCo1zW1/2s6v7xsL1XZmWQNFxdCAQykbjsAeSX/R8rFiQXH4AoeUAiEFubSwWaH9ILOai8gmLTsmw5pPL+SME/IMLXBs/NjOS3aoIapkbMLnuVeq3PnADl54Y3bed/nqPhYtTDUWI2VSgg0jLg89Ocnq03s4cUmOWl3bZIESjE/63PvYBPs6ZzunvZWxJWhDAw4fWJpj0WEpBvscBnpVS4zZjtOUqppSJWDLdp9nXiw3FirKA3Bp214BcHqGZLcrDJ3KXOApOZO0R3zMLpkTM/hnsB8mq+bl8YWIN7x7Kxg5HB2bZD9YJFmlv5uS/KNNAmAC4HsewMQG7kaiRgLjMSaQSLfRqZUdErv1ZSLvTrZJ7J6hYHfjSaTL0D78u14Cj8Q4YSLd82eARwSwDLv5WJZk87Fu7Z8AqsDJEngDeDRR43mr76PAm9HJ00k2YJzPBow+cEYj8RH+/QPJFqDdbgH6+zh2ySa08wNvHdM2oY2HdEuBzeGNbqLODbV1w8+bmWUv6UiVTwDWkmzEPX0j7rU0t4VXcyUXBrBb/XokW8H7IRYD3SZg4jesDA3mofpjBL8LMeiYvRKzMO3pP4dxHnAph8bPYTwEPEYXP4fxf7vS53E79XxbAAAAAElFTkSuQmCC';
const LOGO=`<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="lqg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1C8A7D"/><stop offset="1" stop-color="#0B4A45"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#lqg)"/><path d="M24 9.6c0 0 9.7 10.4 9.7 16.4a9.7 9.7 0 0 1-19.4 0C14.3 20 24 9.6 24 9.6z" fill="#FFFFFF"/><path d="M24 19.4c3.6 3 5 5.7 5 8.2a5 5 0 1 1-10 0c0-2.5 1.4-5.2 5-8.2z" fill="#0B4A45" opacity=".24"/><circle cx="34.6" cy="13.4" r="2.5" fill="#E3B671"/></svg>`;

/* searchable picker: opts=[{v,label,sub}], writes picked value into hidden input, calls onPick */
function quickAddAllowed(kind){
 if(!profile)return false;
 if(kind==='customer')return !!(can('sale.create')||can('collect.payment')||profile.role==='owner');
 if(kind==='supplier')return profile.role==='owner'||can('suppliers.view');
 if(kind==='product')return can('products.manage');
 if(kind==='truck')return profile.role==='owner';
 return false;
}
function quickAddLabel(kind){return kind==='customer'?'عميل جديد':(kind==='supplier'?'مورد جديد':(kind==='product'?'صنف جديد':'عربية جديدة'));}

function openQuickAdd(kind,wrap){
 if(kind==='customer'){
  openNewCustomer({from:'picker',onSaved:(c,dup)=>wrap.addOption({v:c.id,label:c.name,sub:c.phone||''})});
  return;
 }
 if(kind==='product'){openNewProduct({from:'picker',onSaved:async p=>{if(products&&!products.find(x=>x.id===p.id))products.push(p);wrap.addOption({v:p.id,label:p.name,sub:p.unit||''});}});return;}
 if(kind==='supplier'){openSimpleAdd({title:'مورد جديد',fields:[{k:'name',label:'اسم المورد',req:true},{k:'phone',label:'التليفون (اختياري)'}],table:'pest_suppliers',from:'picker',onSaved:r=>wrap.addOption({v:r.id,label:r.name,sub:r.phone||''})});return;}
 if(kind==='truck'){openSimpleAdd({title:'عربية جديدة',fields:[{k:'name',label:'اسم العربية',req:true}],table:'pest_trucks',from:'picker',onSaved:r=>wrap.addOption({v:r.id,label:r.name,sub:''})});return;}
}

function openSimpleAdd(o){
 const ov=document.createElement('div'); ov.className='pk-overlay';
 ov.innerHTML=`<div class="pk-head"><b style="font-size:17px">${esc(o.title)}</b><button type="button" class="pk-x">✕</button></div>
 <div class="nc-body">
 ${o.fields.map(f=>`<label>${esc(f.label)}${f.req?' <span style="color:#c00">*</span>':''}</label><input data-k="${f.k}" ${f.k==='phone'?'inputmode="tel"':''}>`).join('')}
 <div id="qa-msg"></div>
 <button class="big go" id="qa-save" style="margin-top:10px">احفظ</button>
 <button class="big" id="qa-cancel" style="margin-top:8px;background:var(--card);color:var(--ink);border:1.5px solid var(--line)">إلغاء</button>
 </div>`;
 document.body.appendChild(ov);
 const msg=ov.querySelector('#qa-msg'), btn=ov.querySelector('#qa-save');
 const close=()=>ov.remove();
 ov.querySelector('.pk-x').onclick=close; ov.querySelector('#qa-cancel').onclick=close;
 btn.onclick=async()=>{
  const vals={};
  for(const f of o.fields){const el=ov.querySelector('input[data-k="'+f.k+'"]');vals[f.k]=(el.value||'').trim();}
  for(const f of o.fields){if(f.req&&!vals[f.k]){msg.innerHTML=`<div class="msg err">${esc(f.label)} مطلوب.</div>`;return;}}
  btn.disabled=true;btn.textContent='بيتحفظ...';
  try{
   const ins={};o.fields.forEach(f=>{if(vals[f.k])ins[f.k]=vals[f.k];});
   if(o.table==='pest_suppliers'||o.table==='pest_trucks')ins.active=true;
   const {data,error}=await sb.from(o.table).insert(ins).select().single();
   if(error){msg.innerHTML=`<div class="msg err">ما اتحفظش: ${esc(error.message)}</div>`;btn.disabled=false;btn.textContent='احفظ';return;}
   try{await sb.from('pest_audit_log').insert({action:'quick_add',actor:me.id,actor_name:(profile&&profile.display_name)||'',details:{op:'insert',tbl:o.table,row_id:data.id,after:ins,from:o.from||'picker'}});}catch(e){}
   close(); if(o.onSaved)o.onSaved(data);
  }catch(e){msg.innerHTML='<div class="msg err">حصلت مشكلة — جرب تاني.</div>';btn.disabled=false;btn.textContent='احفظ';}
 };
 setTimeout(()=>{const f=ov.querySelector('input');if(f)f.focus();},120);
}

function openNewProduct(o){
 const opts=o||{};
 const ov=document.createElement('div'); ov.className='pk-overlay';
 ov.innerHTML=`<div class="pk-head"><b style="font-size:17px">+ صنف جديد</b><button type="button" class="pk-x">✕</button></div>
 <div class="nc-body">
 <label>اسم الصنف <span style="color:#c00">*</span></label><input id="np-name" placeholder="اسم الصنف زي ما هو في الشرا">
 <label>الوحدة</label><input id="np-unit" value="عبوة" placeholder="عبوة / لتر / كجم">
 <div style="display:flex;gap:8px">
  <div style="flex:1"><label>سعر الشراء</label><input id="np-buy" type="number" min="0" step="0.25" inputmode="decimal" placeholder="—"></div>
  <div style="flex:1"><label>سعر البيع</label><input id="np-sell" type="number" min="0" step="0.5" inputmode="decimal" placeholder="—"></div>
 </div>
 <div style="display:flex;gap:8px">
  <div style="flex:1"><label>الحد الأدنى</label><input id="np-low" type="number" min="0" step="1" inputmode="numeric" placeholder="اختياري"></div>
  <div style="flex:1"><label>عبوات/كرتونة</label><input id="np-pack" type="number" min="0" step="1" inputmode="numeric" placeholder="اختياري"></div>
 </div>
 <label>الكارت</label>
 <select id="np-card"><option value="pesticide">مبيدات</option><option value="fertilizer">مخصبات</option></select>
 <div id="np-msg"></div>
 <button class="big go" id="np-save" style="margin-top:10px">احفظ الصنف</button>
 <button class="big" id="np-cancel" style="margin-top:8px;background:var(--card);color:var(--ink);border:1.5px solid var(--line)">إلغاء</button>
 </div>`;
 document.body.appendChild(ov);
 const msg=ov.querySelector('#np-msg'), btn=ov.querySelector('#np-save');
 const close=()=>ov.remove();
 ov.querySelector('.pk-x').onclick=close; ov.querySelector('#np-cancel').onclick=close;
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
 btn.onclick=async()=>{
  const name=ov.querySelector('#np-name').value.trim();
  const unit=ov.querySelector('#np-unit').value.trim()||'عبوة';
  const buy=ov.querySelector('#np-buy').value, sell=ov.querySelector('#np-sell').value;
  const low=ov.querySelector('#np-low').value, pack=ov.querySelector('#np-pack').value;
  const card=ov.querySelector('#np-card').value;
  if(!name){msg.innerHTML='<div class="msg err">اسم الصنف مطلوب.</div>';return;}
  btn.disabled=true;btn.textContent='بيتحفظ...';
  try{
   const {data:all}=await sb.from('pest_products').select('id,name');
   const dup=(all||[]).find(x=>norm(x.name)===norm(name));
   if(dup){msg.innerHTML=`<div class="msg warn">فيه صنف بنفس الاسم بالفعل: <b>${esc(dup.name)}</b>. مش هينضاف مكرر.</div>`;btn.disabled=false;btn.textContent='احفظ الصنف';return;}
   const row={name,unit,price:(sell===''?0:+sell),active:true,card,price_manual:(sell!=='')};
   if(pack!=='')row.pack_qty=+pack;
   if(low!=='')row.low_stock_at=+low;
   const {data,error}=await sb.from('pest_products').insert(row).select().single();
   if(error){msg.innerHTML=`<div class="msg err">ما اتحفظش: ${esc(error.message)}</div>`;btn.disabled=false;btn.textContent='احفظ الصنف';return;}
   if(buy!==''){
    const {error:eb}=await sb.from('pest_product_costs').upsert({product_id:data.id,buy_price:+buy,updated_at:new Date().toISOString()},{onConflict:'product_id'});
    if(eb){msg.innerHTML=`<div class="msg err">الصنف اتضاف لكن سعر الشراء ما اتحفظش: ${esc(eb.message)}</div>`;btn.disabled=false;btn.textContent='احفظ الصنف';return;}
   }
   try{await sb.from('pest_audit_log').insert({action:'product_add',actor:me.id,actor_name:(profile&&profile.display_name)||'',details:{op:'insert',tbl:'pest_products',row_id:data.id,after:row,from:opts.from||'picker'}});}catch(e){}
   if(products&&!products.find(x=>x.id===data.id))products.push(data);
   close();
   if(opts.onSaved)opts.onSaved(data);
  }catch(e){msg.innerHTML='<div class="msg err">حصلت مشكلة — جرب تاني.</div>';btn.disabled=false;btn.textContent='احفظ الصنف';}
 };
 setTimeout(()=>{const f=ov.querySelector('#np-name');if(f)f.focus();},120);
}

function picker(hidden, opts, onPick, placeholder, addKind){
 const b=document.createElement('button'); b.type='button'; b.className='pk';
 const render=()=>{const o=opts.find(x=>x.v===hidden.value);
 b.innerHTML=o?`<span>${esc(o.label)}</span><span class="chev">▾</span>`:`<span class="ph">${placeholder||'اختار'}</span><span class="chev">▾</span>`;};
 render();
 b.refresh=render;
 b.onclick=()=>{
 const ov=document.createElement('div'); ov.className='pk-overlay';
 ov.innerHTML=`<div class="pk-head"><input id="pk-q" placeholder="اكتب حروف من الاسم..."><button type="button" class="pk-x">✕</button></div><div class="pk-list"></div>`;
 const list=ov.querySelector('.pk-list'), q=ov.querySelector('#pk-q');
 const draw=()=>{
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const t=norm(q.value.trim());
 const hits=(t?opts.filter(o=>norm(o.label).includes(t)):opts).slice(0,150);
 list.innerHTML=hits.length?hits.map((o,i)=>`<button type="button" class="pk-opt" data-i="${opts.indexOf(o)}"><span>${esc(o.label)}</span>${o.sub?`<span class="pr2">${esc(o.sub)}</span>`:''}</button>`).join(''):'<div class="pk-none">مفيش نتايج بالحروف دي</div>';
 list.querySelectorAll('.pk-opt').forEach(x=>x.onclick=()=>{
 const o=opts[+x.dataset.i]; hidden.value=o.v; render();
 if(onPick)onPick(o); ov.remove();
 });
 };
 q.oninput=draw; ov.querySelector('.pk-x').onclick=()=>ov.remove();
 draw(); document.body.appendChild(ov); q.focus();
 };
 const wrap=document.createElement('div'); wrap.className='pkrow';
 wrap.appendChild(b);
 wrap.refresh=render;
 wrap.pickEl=b;
 wrap.addOption=o=>{if(!opts.find(x=>x.v===o.v))opts.push(o);hidden.value=o.v;render();if(onPick)onPick(o);};
 if(addKind&&quickAddAllowed(addKind)){
  const plus=document.createElement('button'); plus.type='button'; plus.className='plusbtn'; plus.title='إضافة '+quickAddLabel(addKind);
  plus.textContent='+';
  plus.onclick=()=>openQuickAdd(addKind,wrap);
  wrap.appendChild(plus);
 }
 return wrap;
}

function openNewCustomer(opts){
 const o=opts||{};
 const ov=document.createElement('div'); ov.className='pk-overlay';
 ov.innerHTML=`<div class="pk-head"><b style="font-size:17px">+ عميل جديد</b><button type="button" class="pk-x">✕</button></div>
 <div class="nc-body">
 <label>اسم العميل <span style="color:#c00">*</span></label><input id="nc-name" autocomplete="off" placeholder="اكتب اسم العميل">
 <label>الموبايل</label><input id="nc-phone" inputmode="tel" autocomplete="off" placeholder="01xxxxxxxxx">
 <label>المنطقة / العنوان (اختياري)</label><input id="nc-area" placeholder="المنطقة أو العنوان">
 <div id="nc-msg"></div>
 <button class="big go" id="nc-save" style="margin-top:10px">احفظ العميل</button>
 <button class="big" id="nc-cancel" style="margin-top:8px;background:var(--card);color:var(--ink);border:1.5px solid var(--line)">إلغاء</button>
 </div>`;
 document.body.appendChild(ov);
 const msg=ov.querySelector('#nc-msg'),nm=ov.querySelector('#nc-name'),ph=ov.querySelector('#nc-phone'),ar=ov.querySelector('#nc-area'),btn=ov.querySelector('#nc-save');
 const close=()=>ov.remove();
 ov.querySelector('.pk-x').onclick=close;
 ov.querySelector('#nc-cancel').onclick=close;
 const digits=x=>String(x||'').replace(/\D/g,'');
 const normP=x=>{let d=digits(x);if(d.indexOf('0020')===0)d=d.slice(4);else if(d.indexOf('20')===0&&d.length>10)d=d.slice(2);if(d.charAt(0)==='0')d=d.slice(1);return d;};
 const fail=t=>{msg.innerHTML=`<div class="msg err">${esc(t)}</div>`;};
 const save=async()=>{
  const name=nm.value.trim(),phone=ph.value.trim(),area=ar.value.trim();
  if(!name){fail('اسم العميل مطلوب.');nm.focus();return;}
  const d=digits(phone);
  if(phone&&(d.length<8||d.length>15)){fail('رقم الموبايل مش صح — أرقام بس من 8 لـ 15 رقم.');ph.focus();return;}
  btn.disabled=true;btn.textContent='بيتحفظ...';
  try{
   if(d){
    const {data:cs}=await sb.from('pest_customers').select('id,name,phone,area');
    const np=normP(phone);
    const dup=(cs||[]).find(c=>c.phone&&normP(c.phone)===np&&np.length>=8);
    if(dup){
     msg.innerHTML=`<div class="msg warn" style="line-height:1.8">فيه عميل مسجل بنفس الرقم: <b>${esc(dup.name)}</b>${dup.area?' — '+esc(dup.area):''}.<br>مش هينضاف عميل مكرر.</div><button class="big go" id="nc-use" style="margin-top:8px">استخدم العميل الموجود</button>`;
     msg.querySelector('#nc-use').onclick=()=>{close();if(o.onSaved)o.onSaved(dup,true);};
     btn.disabled=false;btn.textContent='احفظ العميل';
     return;
    }
   }
   const {data,error}=await sb.from('pest_customers').insert({name,phone:phone||null,area:area||null,created_by:me.id}).select().single();
   if(error){fail('العميل ما اتضافش: '+error.message);btn.disabled=false;btn.textContent='احفظ العميل';return;}
   try{await sb.from('pest_audit_log').insert({action:'customer_add',actor:me.id,actor_name:(profile&&profile.display_name)||'',details:{op:'insert',tbl:'pest_customers',row_id:data.id,after:{name:data.name,phone:data.phone,area:data.area},from:o.from||'customers'}});}catch(e){}
   if(customers&&!customers.find(c=>c.id===data.id))customers.push(data);
   close();
   if(o.onSaved)o.onSaved(data,false);
  }catch(e){fail('حصلت مشكلة — جرب تاني.');btn.disabled=false;btn.textContent='احفظ العميل';}
 };
 btn.onclick=save;
 ph.addEventListener('keydown',e=>{if(e.key==='Enter')save();});
 nm.addEventListener('keydown',e=>{if(e.key==='Enter')ph.focus();});
 setTimeout(()=>nm.focus(),120);
}

const ACCOUNTS=[
 {k:'owner', email:'owner@mobidat.app', user:'admin', ic:'👑', name:'المالك'},
 {k:'store', email:'store@mobidat.app', user:'makhzan1', ic:'🏪', name:'مشرف المخزن'},
 {k:'sales1',email:'sales1@mobidat.app',user:'mandoub1',ic:'🚚', name:'مندوب عربية 1'},
 {k:'sales2',email:'sales2@mobidat.app',user:'mandoub2',ic:'🚚', name:'مندوب عربية 2'},
];
let me=null, profile=null, products=[], trucks=[], customers=[];
const PMAP=new Map();
function pmapSet(){PMAP.clear();(products||[]).forEach(p=>PMAP.set(p.id,p));}

const PROD_KEY='mobidat_products_v1';
function prodCacheGet(){try{const r=localStorage.getItem(PROD_KEY);if(!r)return null;const o=JSON.parse(r);if(!o||!o.d||!o.d.length)return null;if(Date.now()-(o.t||0)>6*3600*1000)return null;return o.d;}catch(e){return null;}}
function prodCacheSet(d){try{localStorage.setItem(PROD_KEY,JSON.stringify({t:Date.now(),d:d}));}catch(e){}}
function prodFetch(){return sb.from('pest_products').select('id,name,unit,price,pack_qty,card,active,supplier_id,low_stock_at').eq('active',true).order('name');}
async function prodListCached(){
 if(products&&products.length)return products;
 const cp=prodCacheGet();
 if(cp&&cp.length){products=cp;pmapSet();return cp;}
 const r=await prodFetch();
 products=(r&&r.data)||[];pmapSet();
 if(products.length)prodCacheSet(products);
 return products;
}
async function reloadRefs(){
 const cp=prodCacheGet();
 const hit=!!(cp&&cp.length);
 if(hit)products=cp;
 const [{data:pr},{data:tr},{data:cu}]=await Promise.all([
 hit?Promise.resolve({data:null}):prodFetch(),
 sb.from('pest_trucks').select('id,name,active').eq('active',true).order('name'),
 sb.from('pest_customers').select('id,name,phone,area,discount_pct,credit_limit,rep_truck_id').order('name')]);
 if(pr&&pr.length){products=pr;pmapSet();prodCacheSet(pr);}
 if(!PMAP.size)pmapSet();
 else if(hit){setTimeout(()=>{try{prodFetch().then(r=>{if(r&&r.data&&r.data.length)prodCacheSet(r.data);});}catch(e){}},2500);}
 trucks=tr||[]; customers=cu||[];
 if(profile&&profile.role==='sales')customers=customers.filter(c=>c.rep_truck_id&&c.rep_truck_id===profile.truck_id);
}

/* ---------- فحص قوة كلمة السر: محلي بالكامل، مفيش أي اتصال بالنت ---------- */
const PW_LIST=('123456 password 12345678 qwerty 123456789 12345 1234567 1234567890 123123 111111 000000 666666 777777 555555 123321 654321 112233 121212 131313 987654321 159753 147258 741852 159357 12341234 1234554321 1q2w3e4r 1q2w3e 1qaz2wsx qazwsx qwe123 qaz123 zxcvbn zxcvbnm qwertyuiop qwerty123 asdfgh asdfghjkl asdf1234 qwer1234 zxcv1234 q1w2e3r4 1q2w3e4r5t 1qaz2wsx3edc abcdef abcdefg abc123 abc12345 abcd1234 a123456 123456a 123456abc pass passw0rd password1 password123 password12 letmein letmein1 welcome welcome1 welcome123 admin admin123 administrator root toor test testing guest changeme secret secret123 master monkey dragon shadow michael jennifer jordan hunter buster soccer harley batman superman starwars sunshine princess sunshine1 iloveyou iloveyou1 iloveyou123 love love123 lovely lovely1 baby babygirl honey sweety flower computer internet samsung iphone google facebook whatsapp yahoo hotmail gmail mobile mail access matrix killer trustno1 freedom ginger cheese pepper cookie chocolate mustang charlie thomas daniel andrew joshua matthew robert michael1 jessica ashley amanda nicole michelle maggie chelsea summer winter spring autumn football baseball hockey ranger dallas austin thunder taylor yankees jordan23 liverpool arsenal barcelona realmadrid manchester chelsea1 mohamed ahmed mohammed mahmoud mostafa mustafa ibrahim hassan hussein ali omar khaled ayman amr adel tarek sherif wael hany samir nabil maged gamal salah ramy karim nour sara mona hoda doaa asmaa fatma aya mai mariam maryam yasmin esraa heba rania shaimaa egypt egypt123 egypt2020 egypt2021 egypt2022 egypt2023 egypt2024 egypt2025 egypt2026 masr misr cairo giza alexandria nile nile123 allah allah123 allahuakbar islam muslim jesus quran quran123 iloveegypt egypt1 welcome2024 welcome2025 welcome2026 qwerty1 123qwe asd123 zxc123 password! Password1 Password123 123456789a aa123456 aaaaaaaa aaaaaa aaaaaaaaaaaa 12345678910 0123456789 9876543210 12121212 11111111 00000000 123456789123456789').split(' ');
const PW_ARKB={q:'ض',w:'ص',e:'ث',r:'ق',t:'ف',y:'غ',u:'ع',i:'ه',o:'خ',p:'ح',a:'ش',s:'س',d:'ي',f:'ب',g:'ل',h:'ا',j:'ت',k:'ن',l:'م',z:'ئ',x:'ء',c:'ؤ',v:'ر',n:'ى',m:'ة'};
const PW_ARDT={'0':'٠','1':'١','2':'٢','3':'٣','4':'٤','5':'٥','6':'٦','7':'٧','8':'٨','9':'٩'};
const PW_SET=(function(){
 const s=new Set();
 PW_LIST.forEach(function(w){
  s.add(w);
  let a=''; for(const ch of w){ a+= (PW_ARKB[ch]||PW_ARDT[ch]||ch); }
  if(a!==w)s.add(a);
  let d=''; for(const ch of w){ d+= (PW_ARDT[ch]||ch); }
  if(d!==w)s.add(d);
 });
 return s;
})();
const PW_ROWS=['0123456789','abcdefghijklmnopqrstuvwxyz','qwertyuiop','asdfghjkl','zxcvbnm','ضصثقفغعهخحج','شسيبلاتنمكط','ئءؤرلاىةوزظ','٠١٢٣٤٥٦٧٨٩'];
function pwSeqRun(s){
 for(const row of PW_ROWS){
  for(let i=0;i+5<row.length;i++){
   const f=row.substr(i,6), r=f.split('').reverse().join('');
   if(s.indexOf(f)>-1||s.indexOf(r)>-1)return true;
  }
 }
 return false;
}
function pwHasName(low,hints){
 for(const h of hints){ const x=String(h||'').toLowerCase(); if(x.length>=3&&low.indexOf(x)>-1)return x; }
 return '';
}
function pwCheck(pw,hints){
 const raw=String(pw||''), low=raw.toLowerCase();
 if(raw.length<12)return {ok:false,msg:'كلمة السر قصيرة: لازم 12 حرف على الأقل. جملة طويلة سهلة عليك أحسن من كلمة قصيرة صعبة.'};
 const norm=low.replace(/[\s\-_.]+/g,'');
 const base=norm.replace(/[0-9٠-٩!@#$%^&*]+$/,'');
 if(/^(.)\1+$/.test(norm))return {ok:false,msg:'كلمة السر كلها نفس الحرف مكرر. خلّط حروف كبيرة وصغيرة وأرقام ورموز.'};
 if(PW_SET.has(norm)||PW_SET.has(base)||PW_SET.has(low.trim()))return {ok:false,msg:'كلمة السر دي من أشهر كلمات السر في الدنيا، وأي حد يخمّنها في ثواني. اختار حاجة خاصة بيك مش موجودة في أي قايمة.'};
 if(pwSeqRun(low)||pwSeqRun(norm))return {ok:false,msg:'كلمة السر فيها سلسلة متتابعة زي 123456 أو abcdef. ابعد عن التتابع.'};
 const h=pwHasName(low,hints);
 if(h)return {ok:false,msg:'كلمة السر فيها اسم المستخدم أو اسم الشركة. أي حد يعرفك هيجرّبها الأول، شيل الاسم منها.'};
 return {ok:true,msg:''};
}
function pwHints(){
 const acc=ACCOUNTS.find(a=>a.email===(me&&me.email))||{};
 const mail=(me&&me.email)||'';
 return [acc.user||'',mail.split('@')[0],'أسراب','asrab','asrabagro','mobidat','مبيدات','pesticide'];
}
async function passwordScreen(back){
 navEnter('passwordScreen',()=>passwordScreen(back));
 const hints=pwHints();
 shell('كلمة السر',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <div class="fld"><label for="pwc-cur">كلمة السر الحالية</label><input id="pwc-cur" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••••••••"></div>
  <div class="fld"><label for="pwc-new">كلمة السر الجديدة</label><input id="pwc-new" type="password" dir="ltr" autocomplete="new-password" placeholder="12 حرف على الأقل"></div>
  <div class="fld"><label for="pwc-new2">اكتبها تاني</label><input id="pwc-new2" type="password" dir="ltr" autocomplete="new-password" placeholder="نفس الكلمة بالظبط"></div>
  <div id="pwm"></div>
  <button class="big go" id="pwc-save" style="width:100%">حفظ</button>
 </div>
 <div class="card"><p class="small">الشروط: 12 حرف على الأقل، مش من كلمات السر الشائعة، مش حرف واحد مكرر، مش سلسلة متتابعة، ومفيهاش اسم المستخدم ولا اسم الشركة. الفحص بيحصل على الموبايل نفسه قبل أي إرسال.</p></div>`);
 document.getElementById('bk').onclick=navBack;
 const msg=h=>{document.getElementById('pwm').innerHTML=h;};
 document.getElementById('pwc-save').onclick=async()=>{
  const cur=document.getElementById('pwc-cur').value, n1=document.getElementById('pwc-new').value, n2=document.getElementById('pwc-new2').value;
  if(!cur){msg('<div class="msg err">اكتب كلمة السر الحالية الأول.</div>');return;}
  if(!n1){msg('<div class="msg err">اكتب كلمة السر الجديدة.</div>');return;}
  if(n1!==n2){msg('<div class="msg err">الكلمتين الجداد مش زي بعض.</div>');return;}
  const chk=pwCheck(n1,hints);
  if(!chk.ok){msg('<div class="msg err">'+esc(chk.msg)+'</div>');return;}
  const b=document.getElementById('pwc-save'); b.disabled=true; b.textContent='بيتحقق…';
  const {error:cerr}=await sb.auth.signInWithPassword({email:me.email,password:cur});
  if(cerr){b.disabled=false;b.textContent='حفظ';msg('<div class="msg err">كلمة السر الحالية غلط.</div>');return;}
  const {error:uerr}=await sb.auth.updateUser({password:n1});
  b.disabled=false;b.textContent='حفظ';
  if(uerr){msg('<div class="msg err">ما اتحفظتش: '+esc(uerr.message)+'</div>');return;}
  msg('<div class="msg ok">اتغيرت ✓ المرة الجاية ادخل بيها.</div>');
  ['pwc-cur','pwc-new','pwc-new2'].forEach(id=>{const e=document.getElementById(id);if(e)e.value='';});
 };
}

/* ---------------- LOGIN ---------------- */
function loginPick(preEmail){
 killBoot();
 const last=(()=>{try{return localStorage.getItem('layeq_user')||''}catch(e){return ''}})();
 const cur=preEmail?(ACCOUNTS.find(a=>a.email===preEmail)||{}).user:(last||'admin');
 root.innerHTML=`<div class="lghero">
  <div class="lgmark">${LOGO}</div>
  <h1>${COMPANY_SHORT}<span>${COMPANY_SUB}</span></h1>
  <p>نظام إدارة التوزيع والمخزون والتحصيل</p>
  <div class="lgpill">صلاحية لكل دور · كل حركة بتتسجل باسم صاحبها</div>
 </div>
 <div class="lgsheet">
  <div class="lghi">👋 أهلاً بيك</div>
  <h2>ادخل على حسابك</h2>
  <label class="lgl" for="un">اسم المستخدم</label>
  <input class="lgin" id="un" dir="ltr" autocapitalize="off" autocorrect="off" autocomplete="username" value="${esc(cur)}" placeholder="admin">
  <label class="lgl" for="pw">كلمة السر</label>
  <input class="lgin" id="pw" type="password" dir="ltr" autocomplete="current-password" placeholder="••••••">
  <div id="lm"></div>
  <button class="lggo" id="go">دخول ←</button>
  <div class="lgdemo"><div class="dt">حسابات تجريبية للعرض — دوس على الدور يكتب اسم المستخدم لوحده</div>
   <div class="dc">${ACCOUNTS.map(a=>`<button class="lgchip" data-u="${a.user}">${a.name}</button>`).join('')}</div></div>
  <div class="lgfoot">نسيت كلمة السر؟ كلم المالك وهو يظبطها لك.</div>
 </div>`;
 const un=document.getElementById('un'), pw=document.getElementById('pw');
 root.querySelectorAll('.lgchip').forEach(b=>{b.onclick=()=>{
  un.value=b.dataset.u;
  pw.focus();
 };});
 const go=async()=>{
  const u=(un.value||'').trim().toLowerCase();
  const acc=ACCOUNTS.find(a=>a.user===u||a.email===u);
  const email=acc?acc.email:(u.indexOf('@')>0?u:'');
  if(!email){document.getElementById('lm').innerHTML='<div class="msg err">اسم المستخدم مش معروف. جرب admin أو اختار من الحسابات التجريبية.</div>';return;}
  if(!pw.value){document.getElementById('lm').innerHTML='<div class="msg err">اكتب كلمة السر الأول.</div>';pw.focus();return;}
  const btn=document.getElementById('go'); btn.disabled=true; btn.textContent='بيدخل…';
  const {error}=await sb.auth.signInWithPassword({email,password:pw.value});
  btn.disabled=false; btn.textContent='دخول ←';
  if(error){document.getElementById('lm').innerHTML='<div class="msg err">اسم المستخدم أو كلمة السر غلط.</div>';return;}
  try{localStorage.setItem('layeq_user',u);}catch(e){}
  boot();
 };
 document.getElementById('go').onclick=go;
 pw.onkeydown=e=>{if(e.key==='Enter')go();};
 un.onkeydown=e=>{if(e.key==='Enter')pw.focus();};
 if(!cur||cur==='admin')un.focus(); else pw.focus();
}
function loginPass(email){loginPick(email);}

/* ---------------- SHELL ---------------- */
function killBoot(){const b=document.getElementById('boot');if(b)b.remove();}
setTimeout(killBoot,4000);
try{if(localStorage.getItem('pest_vm')==='list')document.documentElement.classList.add('vm-list');}catch(e){}

/* ---------- خانة تاريخ عربية (بدون أي حروف لاتينية) ---------- */
const AR_MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function dfSync(el){
 const d=el.parentElement, y=d.querySelector('.df-y').value, m=+d.querySelector('.df-m').value||0;
 const dyEl=d.querySelector('.df-d');
 let dd=+dyEl.value||0;
 const maxD=m?new Date(+y,m,0).getDate():31;
 if(dd>maxD){dd=maxD;dyEl.value=String(dd);}
 const h=d.querySelector('input[type=hidden]');
 h.value=(y&&m&&dd)?(y+'-'+String(m).padStart(2,'0')+'-'+String(dd).padStart(2,'0')):'';
}
function dateField(id,val,cls,optional){
 const parts=String(val||'').split('-');
 const y0=parts[0]||'', m0=+parts[1]||0, d0=+parts[2]||0;
 const now=new Date().getFullYear();
 let yrs='';for(let y=now-1;y<=now+7;y++)yrs+=`<option value="${y}"${String(y)===y0?' selected':''}>${y}</option>`;
 let mons='';AR_MON.forEach((nm,i)=>{mons+=`<option value="${i+1}"${(i+1)===m0?' selected':''}>${nm}</option>`;});
 let days='';for(let d=1;d<=31;d++)days+=`<option value="${d}"${d===d0?' selected':''}>${d}</option>`;
 const em=optional?'<option value="">—</option>':'';
 return `<div class="dfield"><input type="hidden"${id?' id="'+id+'"':''}${cls?' class="'+cls+'"':''} value="${val||''}">`
  +`<select class="df-d" onchange="dfSync(this)">${em}${days}</select>`
  +`<select class="df-m" onchange="dfSync(this)">${em}${mons}</select>`
  +`<select class="df-y" onchange="dfSync(this)">${em}${yrs}</select></div>`;
}

function loadBar(){let b=document.getElementById('lbar');if(!b){b=document.createElement('div');b.id='lbar';document.body.appendChild(b);}b.style.display='block';b.style.width='10%';setTimeout(()=>{const x=document.getElementById('lbar');if(x)x.style.width='75%';},220);}
function loadBarDone(){const b=document.getElementById('lbar');if(!b)return;b.style.width='100%';setTimeout(()=>{const x=document.getElementById('lbar');if(x)x.remove();},180);}
/* ---------- history navigation (mobile back button) ---------- */
const NAVSTACK=[];
let __navPopping=false, __exitArmed=0;
function navEnter(name,self){
 if(__navPopping)return;
 const top=NAVSTACK[NAVSTACK.length-1], now=Date.now();
 if(top&&top.name===name&&(now-top.t)<1500){top.self=self;top.t=now;return;}
 NAVSTACK.push({name,self,t:now});
 try{history.pushState({i:NAVSTACK.length},'');}catch(e){}
}
function navExitToast(){
 const d=document.createElement('div');
 d.id='navtoast';
 d.textContent='دوس رجوع تاني عشان تخرج من التطبيق';
 d.style.cssText='position:fixed;bottom:26px;left:50%;transform:translateX(-50%);background:#1f2937;color:#fff;padding:13px 20px;border-radius:99px;font-family:inherit;font-size:14.5px;font-weight:700;z-index:9999;box-shadow:0 6px 24px rgba(0,0,0,.25);white-space:nowrap';
 document.body.appendChild(d);
 setTimeout(()=>{const x=document.getElementById('navtoast');if(x)x.remove();},2300);
}
function navBack(){
 if(NAVSTACK.length>1){history.back();return;}
 navExitToast();
}
window.addEventListener('popstate',()=>{
 if(!NAVSTACK.length)return;
 if(NAVSTACK.length<=1){
  const now=Date.now();
  if(now-__exitArmed<2000)return;
  try{history.pushState({i:1},'');}catch(e){}
  __exitArmed=now;
  navExitToast();
  return;
 }
 NAVSTACK.pop();
 const top=NAVSTACK[NAVSTACK.length-1];
 __navPopping=true;
 try{if(top&&top.self)top.self();}finally{__navPopping=false;}
});

function shell(title,bodyHTML){
 killBoot(); loadBarDone();
 const __tb=document.querySelector('.tabbar'); if(__tb)__tb.remove();
 const ROLEL={owner:'المالك',storekeeper:'المخزن',sales:'مندوب'};
 root.innerHTML=`<div class="top inline"><div class="brand">${LOGO}<div class="bt"><h1>${COMPANY_SHORT}<span class="hsub">${COMPANY_SUB}</span></h1><div class="who">${esc(profile.display_name)} ${(ROLEL[profile.role]&&ROLEL[profile.role]!==profile.display_name)?'<span class="rolechip">'+ROLEL[profile.role]+'</span>':''} · <a href="#" id="out">خروج</a></div></div></div><div class="ptitle">${esc(title||'')}</div><button id="vm" class="vmtgl" title="عرض شبكة أو قائمة">${IC('▦')}</button><button id="bell" class="bellbtn" title="الإشعارات"><svg class="bellic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg><span id="bellb" class="bbdg" style="display:none"></span></button></div>
 <div class="wrap">${bodyHTML}</div>`;
 document.getElementById('out').onclick=async e=>{e.preventDefault();await sb.auth.signOut();location.reload();};
 const __bl=document.getElementById('bell'); if(__bl){__bl.onclick=()=>notifsPage(homeForRole()); updateBell();}
 const __vm=document.getElementById('vm');
 if(__vm){const on=()=>document.documentElement.classList.contains('vm-list');
  __vm.innerHTML=on()?IC('☰'):IC('▦');
  __vm.onclick=()=>{const l=document.documentElement.classList.toggle('vm-list');try{localStorage.setItem('pest_vm',l?'list':'grid');}catch(e){};__vm.innerHTML=l?IC('☰'):IC('▦');};}
 if(window.__TABS)addTabs(window.__TABS,false); else if(profile)addTabs(defaultTabs(),false);
}
/* ---------- الصلاحيات: ٧٤ بند في ١١ مجموعة، مصفوفة واحدة ---------- */
const PERM_GROUPS=[
 ['شاشة المندوب',[
  [1,'بيع جديد / إنشاء فاتورة','sale.create',0],
  [2,'تعديل سعر الصنف في الفاتورة','price.edit',0],
  [3,'عمل خصم أو سعر أقل من المتفق','price.edit',0],
  [4,'تسليم الفاتورة للعميل وخصم البضاعة من العربية','invoice.deliver',1],
  [5,'إلغاء فاتورة','invoice.cancel',1],
  [6,'تحصيل فلوس من عميل','collect.payment',0],
  [7,'تقفيل اليوم وتسليم كاش العربية','cash.close',1],
  [8,'طلبات العملاء','orders.view',0],
  [9,'طلب من واتساب','orders.view',0],
  [10,'بضاعة عربيتي','stock.view',0],
  [11,'المرتجع المتوقع','stock.ret',0],
  [12,'الفواتير','invoices.view',0],
  [13,'مرتبي','payroll.view',0],
  [14,'المهام','tasks.view',0]]],
 ['شاشة المخزن',[
  [15,'تحميل عربية','stock.load',0],
  [16,'توريد للمخزن','stock.in',0],
  [17,'مرتجع من عربية / استلام المرتجع','stock.ret',0],
  [18,'المرتجع المتوقع','stock.ret',0],
  [19,'إضافة منتج جديد','products.manage',1],
  [20,'الأرصدة','stock.view',0],
  [21,'نواقص المخزن','stock.view',0],
  [22,'صلاحية قريبة','stock.view',0],
  [23,'رصّات الصنف','stock.view',0],
  [24,'حركة العربيات','stock.view',0],
  [25,'استلام كاش العربيات','cash.receive',1],
  [26,'المصروفات / تسجيل مصروف','expenses.add',0],
  [27,'مسح مصروف','data.delete',1],
  [28,'الموردين وفواتير المشتريات','suppliers.view',0],
  [29,'دفعات الموردين','suppliers.pay',1],
  [30,'الفواتير','invoices.view',0],
  [31,'طلبات العملاء','orders.view',0]]],
 ['شاشة المالك — التشغيل والعربيات',[
  [32,'الأوردرات','orders.view',0],
  [33,'حركة العربيات','stock.view',0],
  [34,'تقفيل العربيات','cash.close',1],
  [35,'المرتجع المتوقع','stock.ret',0],
  [36,'طلبات العملاء','orders.view',0],
  [37,'عملاء المناديب','customers.view',0],
  [38,'أداء المناديب','reports.view',0]]],
 ['المخزن عند المالك',[
  [39,'الأرصدة','stock.view',0],
  [40,'نواقص المخزن','stock.view',0],
  [41,'صلاحية قريبة','stock.view',0]]],
 ['الفلوس والتحصيل',[
  [42,'تحصيل النهاردة','collect.payment',0],
  [43,'خزينة اليوم','cash.view',1],
  [44,'المديونية','customers.view',0],
  [45,'كشف حساب عميل','customers.view',0],
  [46,'عملاء متأخرين','customers.view',0],
  [47,'المصروفات','expenses.add',0],
  [48,'تعديل حد الائتمان للعميل','customers.credit',1]]],
 ['الأسعار',[
  [49,'أسعار الأصناف وتعديل سعر البيع','price.base',1],
  [50,'أسعار العملاء والخصومات','price.customer',1],
  [51,'تحديث الأسعار بنسبة ربح جماعية','price.base',1],
  [52,'استيراد أسعار وبضاعة من ملف','data.import',1]]],
 ['الموردين',[
  [53,'فواتير المشتريات','suppliers.view',0],
  [54,'دفعات الموردين','suppliers.pay',1],
  [55,'كشف حساب مورد','suppliers.view',0],
  [56,'أسعار الشراء والتكلفة','cost.view',1]]],
 ['التقارير',[
  [57,'التقارير بالرسم','reports.view',0],
  [58,'ملخص اليوم','reports.view',0],
  [59,'تقرير يوم تاني','reports.view',0],
  [60,'أرباح الأصناف','cost.view',1],
  [61,'الفواتير','invoices.view',0]]],
 ['الفريق',[
  [62,'مهام للفريق','tasks.view',0],
  [63,'إنشاء مهمة لحد','tasks.manage',0],
  [64,'الموظفين والمرتبات','payroll.view',0],
  [65,'الملاحظات','tasks.view',0]]],
 ['السجل',[
  [66,'السجل وسجل التغييرات','audit.view',0]]],
 ['الإعدادات (للمالك)',[
  [67,'إعدادات الشركة','settings.manage',1],
  [68,'صلاحيات المستخدمين','perms.manage',1],
  [69,'معاينة الفاتورة','settings.manage',0],
  [70,'نسخة احتياطية إكسل','backup',1],
  [71,'نسخة JSON كاملة','backup',1],
  [72,'إضافة أو حذف مستخدم','users.manage',1],
  [73,'كلمة السر بتاعتك',null,0],
  [74,'المظهر (الشكل والألوان)',null,0]]]
];
const PERM_ALL=(function(){const o=[];PERM_GROUPS.forEach(g=>g[1].forEach(it=>o.push(it)));return o;})();
const PERM_OWNER_ONLY=['cost.view','price.base','data.delete','backup','perms.manage','users.manage','invoice.deliver','invoice.cancel','customers.credit','price.customer','data.import','settings.manage'];
const PERM_LOCKED=['cost.view','price.base','data.delete','backup','perms.manage','users.manage'];
const PERM_NEW=['invoice.deliver','invoice.cancel','products.manage','cash.receive','suppliers.pay','cash.view','customers.credit','price.customer','data.import','settings.manage'];
const PERM_BY_LABEL={
 'بيع جديد':'sale.create','تحصيل':'collect.payment','تحصيل فلوس':'collect.payment','تقفيل اليوم':'cash.close',
 'الأوردرات':'orders.view','طلبات العملاء':'orders.view',
 'الفواتير':'invoices.view',
 'الأرصدة':'stock.view','بضاعة عربيتي':'stock.view',
 'توريد للمخزن':'stock.in',
 'تحميل عربية':'stock.load','المرتجع':'stock.ret','المرتجع المتوقع':'stock.ret',
 'الموردين':'suppliers.view',
 'المصروفات':'expenses.add',
 'المديونية':'customers.view','كشف حساب عميل':'customers.view','عملاء المناديب':'customers.view','عملاء متأخرين':'customers.view',
 'التقارير':'reports.view','ملخص اليوم':'reports.view','أرباح الأصناف':'reports.view',
 'المرتبات':'payroll.view','مرتبي':'payroll.view',
 'المهام':'tasks.view','مهام المالك':'tasks.view',
 'السجل':'audit.view'
};
let MYPERM={};
function permOwnerOnly(k){return PERM_OWNER_ONLY.indexOf(k)>-1;}
function can(k){
 if(!profile)return false;
 const owner=profile.role==='owner';
 if(owner){
  if(permOwnerOnly(k))return true;
  return MYPERM[k]!==false;
 }
 if(permOwnerOnly(k))return false;
 if(k==='price.edit')return !!MYPERM['price.edit'];
 return MYPERM[k]!==false;
}
function permDeny(msg){alert(msg||'الصلاحية دي مش متاحة لحسابك. كلم المالك.');return false;}
async function loadMyPerms(){
 MYPERM={};
 if(!me)return;
 try{
  const {data}=await sb.from('pest_rep_perms').select('perms,price_edit').eq('user_id',me.id).maybeSingle();
  if(data){MYPERM=Object.assign({},data.perms||{});if(data.price_edit!=null)MYPERM['price.edit']=!!data.price_edit;}
 }catch(e){}
}
async function permsScreen(back){
 navEnter('permsScreen',()=>permsScreen(back));
 if(!profile||profile.role!=='owner'){permDeny('الشاشة دي للمالك بس.');return;}
 const [{data:profs},{data:rows}]=await Promise.all([
  sb.from('pest_profiles').select('user_id,role,display_name').order('role'),
  sb.from('pest_rep_perms').select('user_id,perms,price_edit')]);
 const RL={owner:'المالك',storekeeper:'مخزن',sales:'مندوب'};
 const users=(profs||[]).slice().sort((a,b)=>(a.role==='owner'?-1:(b.role==='owner'?1:0)));
 const PM={};(rows||[]).forEach(r=>{PM[r.user_id]=Object.assign({},r.perms||{});if(r.price_edit!=null)PM[r.user_id]['price.edit']=!!r.price_edit;});
 const cell=(u,it)=>{
  if(!it[2])return '<td class="pmx na">—</td>';
  const m=PM[u.user_id]||{}, owner=u.role==='owner';
  const locked=permOwnerOnly(it[2]);
  let on;
  if(owner)on=locked?true:(m[it[2]]!==false);
  else on=locked?false:(it[2]==='price.edit'?!!m[it[2]]:m[it[2]]!==false);
  const dis=(owner&&locked)||(!owner&&locked)?'disabled':'';
  return `<td class="pmx${locked?' lk':''}"><input type="checkbox" class="pmc" data-u="${u.user_id}" data-k="${it[2]}" ${on?'checked':''} ${dis}></td>`;
 };
 const head=users.map(u=>`<th>${esc(u.display_name||RL[u.role]||'مستخدم')}<div class="cph">${esc(RL[u.role]||u.role)}</div></th>`).join('');
 const body=PERM_GROUPS.map(g=>`<tr class="pg"><td colspan="${users.length+2}">${esc(g[0])}</td></tr>`+g[1].map(it=>`<tr><td class="pn">${it[0]}</td><td class="pl2">${esc(it[1])}${it[3]?' <span class="warnmark">⚠️</span>':''}${PERM_NEW.indexOf(it[2])>-1?' <span class="newmark">جديد</span>':''}</td>${users.map(u=>cell(u,it)).join('')}</tr>`).join('')).join('');
 shell('الصلاحيات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <p class="small" style="margin-bottom:8px">٧٤ بند في ١١ مجموعة. علّم اللي كل مستخدم يقدر يعمله. البنود اللي عليها ⚠️ ممنوعة على السيرفر كمان، مش في الشاشة بس. اللي مكتوب عليه «جديد» مقفول للمالك لحد ما شاشتها تتبني.</p>
  <div style="overflow:auto"><table class="pmt"><tr><th>#</th><th>البند</th>${head}</tr>${body}</table></div>
  <button class="big go" id="pmsave" style="width:100%;margin-top:12px">احفظ الصلاحيات</button>
  <div id="pmmsg"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('pmsave').onclick=async()=>{
  const btn=document.getElementById('pmsave'), msg=document.getElementById('pmmsg');
  btn.disabled=true; btn.textContent='بيحفظ…';
  const byUser={};
  document.querySelectorAll('.pmc').forEach(c=>{const u=c.dataset.u;byUser[u]=byUser[u]||{};byUser[u][c.dataset.k]=!!c.checked;});
  let bad='';
  for(const u of Object.keys(byUser)){
   const p=byUser[u];
   const {error}=await sb.from('pest_rep_perms').upsert({user_id:u,perms:p,price_edit:!!p['price.edit'],updated_at:new Date().toISOString()},{onConflict:'user_id'});
   if(error)bad=error.message;
  }
  btn.disabled=false; btn.textContent='احفظ الصلاحيات';
  if(bad){msg.innerHTML='<div class="msg err">ما اتحفظش: '+esc(bad)+'</div>';return;}
  msg.innerHTML='<div class="msg ok">اتحفظت صلاحيات '+Object.keys(byUser).length+' مستخدم ✔ بتطبق فورًا عليهم.</div>';
  try{await auditLog('perms',null,{users:Object.keys(byUser).length});}catch(e){}
  await loadMyPerms();
 };
}

function homeBtn(ic,title,sub,fn,big,badge){
 const b=document.createElement('button'); b.className='tile';
 const g=ico(ic);
 const _sb=sub?esc(String(sub).replace(/<[^>]*>/g,'')):'';
 b.innerHTML=`<span class="ic2">${g?('<svg viewBox="0 0 24 24">'+g+'</svg>'):''}</span><span class="tt"><b>${title}</b>${_sb?'<small>'+_sb+'</small>':''}</span>${(badge>0)?`<span class="bdg">${badge}</span>`:''}`;
 if(sub)b.title=_sb;
 const __pk=PERM_BY_LABEL[String(title).replace(/<[^>]*>/g,'').trim()];
 if(__pk){b.dataset.perm=__pk;if(!can(__pk))b.style.display='none';}
 b.onclick=()=>{loadBar();fn();}; return b;
}
function signOutNow(){sb.auth.signOut().then(()=>location.reload());}

/* ---------------- THEME ---------------- */
const THEMES={
 gold:{name:'أخضر وذهبي',desc:'أخضر أساسي وذهبي للأزرار والتمييز',top:['#16736B','#0F5B54'],bg:'#F2F5F5',card:'#FFFFFF',acc:'#B8860B'},
 navy:{name:'أخضر وأبيض',desc:'الأخضر والأبيض الهادي',top:['#16736B','#0F5B54'],bg:'#F2F5F5',card:'#FFFFFF',acc:'#16736B'}
};
const THEME_ORDER=['gold','navy'];
function themeName(){try{const t=localStorage.getItem('layeq_theme');return THEMES[t]?t:'gold';}catch(e){return 'gold';}}
const THEME_FONTS={gold:['fa-tajawal.css'],navy:['fa-tajawal.css']};
function ensureThemeFont(n){(THEME_FONTS[n]||[]).forEach(h=>{if(!document.querySelector('link[href="./'+h+'"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='./'+h;document.head.appendChild(l);}});}
function applyTheme(n){
 if(!THEMES[n])n='gold';
 ensureThemeFont(n);
 document.documentElement.setAttribute('data-theme',n);
 const mc=document.querySelector('meta[name="theme-color"]');
 if(mc)mc.setAttribute('content','#F2F5F5');
}
function pickTheme(n){
 if(!THEMES[n])n='gold';
 applyTheme(n);
 try{localStorage.setItem('layeq_theme',n);}catch(e){}
}
applyTheme(themeName());
function themeScreen(back){
 navEnter('themeScreen',()=>themeScreen(back));
 const cur=themeName();
 const cards=THEME_ORDER.map(k=>{const t=THEMES[k];
 return `<button class="thm${k===cur?' on':''}" data-k="${k}"><span class="pv"><i class="pvtop" style="background:linear-gradient(135deg,${t.top[0]},${t.top[1]})"></i><span class="pvbody" style="background:${t.bg}"><i class="pvc" style="background:${t.card}"></i><i class="pvd" style="background:${t.acc}"></i></span></span><span class="tt"><b>${t.name}</b><small>${t.desc}</small></span><span class="ck">${k===cur?'✓':''}</span></button>`;}).join('');
 shell('المظهر',`<button class="back" id="bk">→ رجوع</button>
 <div class="card" style="padding:12px">
 <div class="small" style="margin-bottom:10px;font-weight:700">اختار شكل التطبيق. الاختيار بيتحفظ على الجهاز، وكل واحد في الفريق يختار لنفسه.</div>
 ${cards}
 </div>`);
 document.getElementById('bk').onclick=()=>back?navBack():ownerHome();
 document.querySelectorAll('.thm').forEach(b=>{b.onclick=()=>{pickTheme(b.dataset.k);themeScreen(back);};});
}

function defaultTabs(){
 const r=(profile&&profile.role)||'owner';
 if(r==='sales')return [
 {ic:'🏠',label:'الرئيسية',on:1,fn:salesHome},
 {ic:'🧾',label:'بيع جديد',fn:saleNew},
 {ic:'💰',label:'تحصيل',fn:()=>collect(salesHome)},
 {ic:'📋',label:'المهام',fn:()=>staffTasks(salesHome)},
 {ic:'🚪',label:'خروج',fn:signOutNow}];
 if(r==='storekeeper')return [
 {ic:'🏠',label:'الرئيسية',on:1,fn:storeHome},
 ...(trucks.length?trucks.map(t=>({ic:'🚚',label:'تحميل '+String(t.name).replace('عربية','').trim(),fn:()=>moveStock('load',storeHome,t.id)})):[{ic:'🚚',label:'تحميل',fn:()=>moveStock('load',storeHome)}]),
 {ic:'↩️',label:'المرتجع',fn:()=>expectedReturns(storeHome)},
 {ic:'🚪',label:'خروج',fn:signOutNow}];
 return [
 {ic:'🏠',label:'الرئيسية',on:1,fn:ownerHome},
 {ic:'📊',label:'ملخص اليوم',fn:()=>eodSummary(ownerHome)},
 {ic:'🔔',label:'الإشعارات',fn:()=>notifsPage(ownerHome)},
 {ic:'📋',label:'المهام',fn:()=>tasksPage(ownerHome)},
 {ic:'🚪',label:'خروج',fn:signOutNow}];
}
function addTabs(items,hl){
 items=(items||[]).slice();
 try{ if(!items.some(t=>String(t.label||'').trim()==='الفواتير')){ const __i=items.findIndex(t=>String(t.label||'').trim()==='خروج'); const __t={ic:'🧾',label:'الفواتير',fn:()=>invoicesList({})}; if(__i<0)items.push(__t); else items.splice(__i,0,__t); } }catch(e){}
 items=items.filter(t=>{const k=PERM_BY_LABEL[String(t.label||'').trim()];return !k||can(k);});
 const old=document.querySelector('.tabbar'); if(old)old.remove();
 window.__TABS=items;
 const bar=document.createElement('div'); bar.className='tabbar';
 document.documentElement.classList.add('has-rail');
 bar.innerHTML=`<div class="railhead">${LOGO}<div class="rht"><b>${COMPANY}</b><small>${esc((profile&&profile.display_name)||'')}</small></div></div>`+items.map((t,i)=>{const g=ico(t.ic);return `<button data-i="${i}" class="${(hl!==false&&t.on)?'on':''}">${g?('<svg viewBox="0 0 24 24">'+g+'</svg>'):''}<span>${t.label}</span>${(t.badge>0)?`<span class="tbdg">${t.badge}</span>`:''}</button>`;}).join('');
 items.forEach((t,i)=>{const el=bar.querySelector('button[data-i="'+i+'"]'); el.onclick=()=>{bar.remove();loadBar();t.fn();};});
 document.body.appendChild(bar);
}
function mountHome(title,btns,tabs){
 shell(title,'<div class="grid" id="hm"></div>');
 const hm=document.getElementById('hm');
 btns.forEach(b=>hm.appendChild(b));
 if(tabs)addTabs(tabs);
}

/* ---------------- SALES ---------------- */
async function truckCash(truckId,uid,day){
 let v={paid_cash:0,paid_wallet:0,paid_instapay:0};
 try{const r=await sb.from('pest_v_daily_sales').select('paid_cash,paid_wallet,paid_instapay').eq('truck_id',truckId).eq('day',day).maybeSingle();if(r.data)v=r.data;}catch(e){}
 const coll={cash:0,wallet:0,instapay:0};
 try{
 const r=await sb.from('pest_payments').select('amount,method,created_at,invoice_id').eq('created_by',uid).eq('canceled',false);
 (r.data||[]).forEach(p=>{
 if(p.invoice_id)return;                       // payments made at sale time are already inside the invoice totals
 if(cairoDay(new Date(p.created_at))!==day)return;
 const k=p.method==='wallet'?'wallet':(p.method==='instapay'?'instapay':'cash');
 coll[k]+=+p.amount||0;
 });
 }catch(e){}
 const cash=(+v.paid_cash||0)+coll.cash, wallet=(+v.paid_wallet||0)+coll.wallet, instapay=(+v.paid_instapay||0)+coll.instapay;
 return {cash:cash,wallet:wallet,instapay:instapay,total:cash+wallet+instapay};
}
async function closeDay(back){ if(!can('cash.close')){permDeny();return;}
 navEnter('closeDay',()=>closeDay(back));

 const day=cairoDay(new Date());
 const ex=await truckCash(profile.truck_id,me.id,day);
 const [{data:old},{data:chk}]=await Promise.all([
 sb.from('pest_closings').select('*').eq('truck_id',profile.truck_id).eq('day',day).maybeSingle(),
 sb.from('pest_return_checks').select('id,created_at,pest_return_check_items(product_id,expected,received,diff,stays)').eq('truck_id',profile.truck_id).order('created_at',{ascending:false}).limit(10)]);
 const done=!!old;
 const todays=(chk||[]).filter(c=>cairoDay(new Date(c.created_at))===day);
 const its=todays.flatMap(c=>c.pest_return_check_items||[]);
 const pn={};products.forEach(p=>{pn[p.id]=p;});
 const shortN=its.filter(i=>(+i.diff||0)<-0.0001).length;
 const surN=its.filter(i=>(+i.diff||0)>0.0001).length;
 const hasDiff=shortN>0||surN>0;
 const goodsBox=!todays.length
 ? `<div class="msg" style="background:var(--warnBg,#fff6e5);color:var(--ink,#222)">لسه أمين المخزن ما استلمش مرتجع العربية النهاردة. سلّم البضاعة الأول، وبعدها اقفل اليوم.</div>`
 : `<table><tr><th>الصنف</th><th>المتوقع</th><th>المستلم</th><th>الفرق</th></tr>${its.map(i=>{const d=+i.diff||0;const col=d<-0.0001?'var(--red)':(d>0.0001?'var(--accInk)':'var(--gd)');const t=d<-0.0001?'ناقص '+fmt(-d):(d>0.0001?'زيادة '+fmt(d):'مطابق ✔');return `<tr><td>${esc((pn[i.product_id]||{}).name||'')}</td><td>${fmt(+i.expected||0)}</td><td>${fmt(+i.received||0)}</td><td style="color:${col}"><b>${t}</b></td></tr>`;}).join('')}</table>`
 + (hasDiff?`<div class="msg err" style="margin-top:8px">فيه فرق في المرتجع:${shortN?' ناقص '+shortN+' صنف':''}${surN?' · زيادة '+surN+' صنف':''}</div>`:`<div class="msg ok" style="margin-top:8px">المرتجع مطابق للمتوقع ✔</div>`);
 shell('تقفيل اليوم',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>تقفيل العربية — النهاردة</h2>
 <div class="stats" style="margin-bottom:10px">
 <div class="stat"><div class="v">${money(ex.cash)}</div><div class="l">كاش المفروض معاك</div></div>
 <div class="stat"><div class="v">${money(ex.wallet+ex.instapay)}</div><div class="l">محفظة + انستاباي</div></div>
 </div>
 <p class="small" style="margin-bottom:10px">المحفظة والانستاباي بتتحول لوحدها، مالهاش دعوة بالكاش اللي في إيدك.</p>
 <label>الكاش اللي هتسلّمه للمخزن</label>
 <input id="cl-a" type="number" min="0" step="0.5" inputmode="decimal" placeholder="اكتب المبلغ" value="${done?old.handed_cash:''}">
 <label>ملاحظات (اختياري)</label>
 <input id="cl-n" type="text" placeholder="مثال: 200 ج.م معايا بكرة" value="${done?esc(old.note||''):''}">
 <div id="cm">${done?`<div class="msg ok">اتقفلت النهاردة: سلّمت ${money(old.handed_cash)} — الفرق ${money(old.handed_cash-old.expected_cash)}${old.rep_confirmed_at?' · أكدت الفروقات '+fmtDT(old.rep_confirmed_at):''}</div>`:''}</div>
 ${hasDiff?`<label style="display:flex;align-items:center;gap:8px;margin-top:12px;font-weight:700"><input id="cl-ok" type="checkbox" style="width:22px;height:22px" ${done&&old.rep_confirmed_at?'checked':''}> شفت الفروقات في المرتجع وأكدتها</label>`:''}
 <button class="big go" id="cl-s">${done?'تعديل التقفيل':'اقفل اليوم'}</button>
 </div>
 <div class="card"><h2>مرتجع العربية النهاردة</h2>
 <p class="small" style="margin-bottom:8px">ده عدّ أمين المخزن، مش عدّك. الفرق بيظهر للمالك.</p>
 ${goodsBox}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('cl-s').onclick=async()=>{
 const h=+document.getElementById('cl-a').value;
 if(!(h>=0)){document.getElementById('cm').innerHTML='<div class="msg err">اكتب المبلغ اللي هتسلّمه.</div>';return;}
 const cb=document.getElementById('cl-ok');
 if(hasDiff&&cb&&!cb.checked){document.getElementById('cm').innerHTML='<div class="msg err">فيه فرق في المرتجع — علّم إنك شفت الفروقات الأول.</div>';return;}
 const row={day:day,truck_id:profile.truck_id,expected_cash:ex.cash,handed_cash:h,wallet:ex.wallet,instapay:ex.instapay,note:document.getElementById('cl-n').value||null,created_by:me.id};
 if(hasDiff||done){row.rep_confirmed_at=new Date().toISOString();row.rep_confirmed_by=me.id;}
 const {error}=await sb.from('pest_closings').upsert(row,{onConflict:'day,truck_id'});
 if(error){document.getElementById('cm').innerHTML='<div class="msg err">ما اتقفلش: '+esc(error.message)+'</div>';return;}
 const diff=h-ex.cash;
 const gtxt=todays.length?('مرتجع: '+(hasDiff?((shortN?'ناقص '+shortN+' صنف ':'')+(surN?'زيادة '+surN+' صنف':'')):'مطابق')):'مرتجع: لسه ما اتسلمش';
 document.getElementById('cm').innerHTML='<div class="msg '+(Math.abs(diff)<0.01?'ok':'err')+'">اتقفل ✅ الفرق: '+money(diff)+(Math.abs(diff)<0.01?' — مطابق':' — راجع الفرق ده')+'<div class="cph">'+esc(gtxt)+'</div></div>';
 try{await notify(await roleUids('owner'),'closing','تقفيل '+(profile.display_name||''),money(h)+' من '+money(ex.cash)+' — فرق '+money(diff)+' · '+gtxt,null,null);}catch(e){}
 };
}
const CASH_CH=[['cash','كاش'],['instapay','انستاباي'],['vodafone','فودافون كاش'],['etisalat','اتصالات كاش']];
const CASH_CHN={cash:'كاش',instapay:'انستاباي',vodafone:'فودافون كاش',etisalat:'اتصالات كاش'};
function cashLineHtml(){
 return `<div class="cashln" style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px">
 <label>المبلغ</label><input type="number" class="cl-a" min="0" step="0.5" inputmode="decimal" placeholder="0">
 <label>طريقة الوصول</label><select class="cl-c">${CASH_CH.map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</select>
 <div class="cl-rw" style="display:none"><label>رقم المحفظة / الرقم المحوّل منه</label><input type="tel" class="cl-r" placeholder="01xxxxxxxxx"></div>
 </div>`;
}
function cashWireLines(root,onChange){
 const upd=()=>{root.querySelectorAll('.cashln').forEach(ln=>{const c=ln.querySelector('.cl-c').value;ln.querySelector('.cl-rw').style.display=c==='cash'?'none':'block';});onChange&&onChange();};
 root.querySelectorAll('.cl-c').forEach(s=>s.onchange=upd);
 root.querySelectorAll('.cl-a').forEach(i=>{i.oninput=()=>onChange&&onChange();});
 upd();
}
function cashExpected(c){return c?((+c.expected_cash||0)+(+c.wallet||0)+(+c.instapay||0)):null;}
function cashSum(rows){return (rows||[]).reduce((s,r)=>s+(+r.amount||0),0);}
async function cashReceiveHome(back){
 navEnter('cashReceiveHome',()=>cashReceiveHome(back));
 const day=cairoDay(new Date());
 const start=new Date(day+'T00:00:00+02:00').toISOString();
 const [{data:trs},{data:cls},{data:recs},{data:pays}]=await Promise.all([
 sb.from('pest_trucks').select('id,name').eq('active',true).order('name'),
 sb.from('pest_closings').select('*').eq('day',day),
 sb.from('pest_cash_receipts').select('*').eq('day',day),
 sb.from('pest_payments').select('amount,method,invoice_id,pest_invoices!inner(truck_id)').gte('created_at',start).eq('canceled',false)]);
 const cm={};(cls||[]).forEach(c=>cm[c.truck_id]=c);
 const pm={};(pays||[]).forEach(p=>{const tk=p.pest_invoices&&p.pest_invoices.truck_id;if(tk)pm[tk]=(pm[tk]||0)+ +p.amount;});
 const rows=(trs||[]).map(t=>{
 const c=cm[t.id],e=c?cashExpected(c):(pm[t.id]||0),g=cashSum((recs||[]).filter(r=>r.truck_id===t.id));
 let st=c?'':(e>0?`<b style="color:var(--redInk)">المندوب حصّل ${money(e)} ولسه ما قفلش العربية</b>`:'<span class="small">المندوب لسه ما قفلش العربية</span>');
 if(c){const d=g-e;st=!g?`<b style="color:var(--redInk)">لسه ما اتسلمش</b>`:(Math.abs(d)<0.01?`<b style="color:var(--gd)">اتسلم مطابق ✔ ${money(g)}</b>`:`<b style="color:var(--red)">اتسلم ${money(g)} — ${d<0?'ناقص '+money(-d):'زيادة '+money(d)}</b>`);}
 return `<div class="item" style="text-align:right"><b>${esc(t.name)}</b> · المفروض ${(c||e>0)?money(e):'-'}<div class="small">${st}</div>
 <button class="big go" data-cash="${t.id}" style="margin-top:8px">استلام كاش ${esc(t.name)}</button></div>`;
 }).join('');
 shell('استلام كاش العربيات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💵 استلام كاش العربيات</h2>
 <p class="small" style="margin-bottom:8px">المفروض = إجمالي اللي حصّله المندوب النهاردة (كاش + محفظة + انستاباي). سجّل اللي وصل فعلاً بأي طريقة، والفرق بيظهر للمالك.</p>
 ${rows||'<p class="small">مفيش عربيات</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('[data-cash]').forEach(b=>b.onclick=()=>cashReceive(b.dataset.cash,()=>cashReceiveHome(back)));
}
async function cashReceive(truckId,back){
 navEnter('cashReceive',()=>cashReceive(truckId, back));
 const day=cairoDay(new Date());
 const start=new Date(day+'T00:00:00+02:00').toISOString();
 const [{data:trs},{data:cls},{data:recs},{data:pays}]=await Promise.all([
 sb.from('pest_trucks').select('id,name'),
 sb.from('pest_closings').select('*').eq('day',day).eq('truck_id',truckId).maybeSingle(),
 sb.from('pest_cash_receipts').select('*').eq('day',day).eq('truck_id',truckId).order('created_at'),
 sb.from('pest_payments').select('amount,method,invoice_id,pest_invoices!inner(truck_id)').gte('created_at',start).eq('pest_invoices.truck_id',truckId).eq('canceled',false)]);
 const t=(trs||[]).find(x=>x.id===truckId)||{name:'العربية'};
 const collected=(pays||[]).reduce((s,p)=>s+ +p.amount,0);
 const exp=cls?cashExpected(cls):(collected||null);
 const old=recs||[];
 const got=cashSum(old);
 const roleName=profile.role==='owner'?'المالك':(profile.role==='storekeeper'?'أمين المخزن':'المندوب');
 shell('استلام كاش',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💵 استلام كاش ${esc(t.name)}</h2>
 ${exp===null?`<div class="msg" style="background:var(--warnBg,#fff6e5);color:var(--ink,#222)">المندوب لسه ما قفلش العربية النهاردة، ومفيش تحصيلات مسجلة عليه.</div>`
 :`<div class="stats" style="margin-bottom:6px"><div class="stat"><div class="v">${money(exp)}</div><div class="l">إجمالي حصّله المندوب</div></div><div class="stat"><div class="v">${money(got)}</div><div class="l">${old.length?'وصل قبل كده':'لسه'}</div></div></div>
 ${cls?`<p class="small" style="margin:0 0 10px">منه كاش ${money(cls.expected_cash)} · محفظة ${money(cls.wallet)} · انستاباي ${money(cls.instapay)}</p>`:`<p class="small" style="margin:0 0 10px">المندوب لسه ما قفلش العربية — المتوقع فوق محسوب من التحصيلات اللي سجلها النهاردة.</p>`}`}
 ${old.length?`<p class="small" style="margin:0 0 8px">آخر استلام: ${old.map(r=>esc(CASH_CHN[r.channel]||r.channel)+' '+money(r.amount)+(r.channel_ref?' · '+esc(r.channel_ref):'')).join(' · ')} · ${fmtDT(old[0].created_at)}</p>`:''}
 <div id="clns">${cashLineHtml()}</div>
 <button class="big" id="addl" style="margin-top:8px">+ طريقة تانية</button>
 <label style="margin-top:10px">ملاحظات (اختياري)</label><input id="cr-n" type="text" placeholder="مثال: الباقي مع المندوب بكرة">
 <div id="crm" style="margin-top:10px"></div>
 <button class="big go" id="cr-s">أكدت الاستلام (${esc(roleName)})</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const box=document.getElementById('clns');
 const showTot=()=>{const tot=[...box.querySelectorAll('.cl-a')].reduce((s,i)=>s+(+i.value||0),0);const el=document.getElementById('crm');if(exp===null||!tot)return;const d=tot-exp;el.innerHTML=`<div class="msg ${Math.abs(d)<0.01?'ok':'err'}">الإجمالي ${money(tot)} من ${money(exp)} — ${Math.abs(d)<0.01?'مطابق ✔':(d<0?'ناقص '+money(-d):'زيادة '+money(d))}</div>`;};
 cashWireLines(box,showTot);
 document.getElementById('addl').onclick=()=>{if(box.querySelectorAll('.cashln').length>=3)return;box.insertAdjacentHTML('beforeend',cashLineHtml());cashWireLines(box,showTot);};
 document.getElementById('cr-s').onclick=async()=>{
 const msg=document.getElementById('crm');
 const lines=[...box.querySelectorAll('.cashln')].map(ln=>({amount:+ln.querySelector('.cl-a').value||0,channel:ln.querySelector('.cl-c').value,ref:ln.querySelector('.cl-r').value.trim()})).filter(x=>x.amount>0);
 if(!lines.length){msg.innerHTML='<div class="msg err">اكتب المبلغ اللي وصل.</div>';return;}
 if(lines.find(x=>x.channel!=='cash'&&!x.ref)){msg.innerHTML='<div class="msg err">اكتب رقم المحفظة أو الرقم اللي اتحوّل منه.</div>';return;}
 const note=document.getElementById('cr-n').value.trim()||null;
 const del=await sb.from('pest_cash_receipts').delete().eq('day',day).eq('truck_id',truckId);
 if(del.error){msg.innerHTML='<div class="msg err">ما اتسجلش: '+esc(del.error.message)+'</div>';return;}
 const {error}=await sb.from('pest_cash_receipts').insert(lines.map(x=>({day:day,truck_id:truckId,amount:x.amount,channel:x.channel,channel_ref:x.channel==='cash'?null:x.ref,received_by:me.id,received_by_role:profile.role,note:note})));
 if(error){msg.innerHTML='<div class="msg err">ما اتسجلش: '+esc(error.message)+'</div>';return;}
 const tot=cashSum(lines),d=exp===null?null:tot-exp;
 const chTxt=lines.map(x=>CASH_CHN[x.channel]+' '+money(x.amount)+(x.channel_ref?' ('+x.channel_ref+')':'')).join(' · ');
 msg.innerHTML=`<div class="msg ${d===null||Math.abs(d)<0.01?'ok':'err'}">اتسجل الاستلام ✅<div class="cph">${esc(chTxt)}</div>${d===null?'':`<div class="cph">${Math.abs(d)<0.01?'مطابق للمتوقع ✔':(d<0?'ناقص '+money(-d):'زيادة '+money(d))}</div>`}</div>`;
 try{await sb.from('pest_audit_log').insert({action:'cash_receipt',actor:me.id,actor_name:profile.display_name||'',details:{truck_id:truckId,day:day,total:tot,expected:exp,channel:chTxt,by_role:profile.role}});}catch(e){}
 try{await notify(await roleUids('owner'),'closing','استلام كاش '+(t.name||''),(profile.display_name||roleName)+' استلم '+money(tot)+(d===null?'':' — '+(Math.abs(d)<0.01?'مطابق':(d<0?'ناقص '+money(-d):'زيادة '+money(d)))),null,null);}catch(e){}
 };
}

async function lowStock(back){
 navEnter('lowStock',()=>lowStock(back));
 const [{data:ws},{data:ps}]=await Promise.all([
 sb.from('pest_v_warehouse_stock').select('*'),
 sb.from('pest_products').select('id,name,unit,price,low_stock_at')]);
 const meta={};(ps||[]).forEach(p=>{meta[p.id]=p;});
 const rows=(ws||[]).map(r=>{const p=meta[r.product_id]||{};const th=p.low_stock_at!=null?+p.low_stock_at:10;return {name:r.name||p.name,unit:r.unit||p.unit,qty:+r.qty||0,th:th,pid:r.product_id};}).filter(r=>r.qty<=r.th).sort((a,b)=>a.qty-b.qty);
 const trs=rows.length?rows.map(r=>`<tr><td><b>${esc(r.name)}</b></td><td style="color:${r.qty<=0?'var(--red)':'var(--accInk)'}"><b>${qtyS(r.qty)}</b></td><td class="small">${fmt(r.th)}</td><td class="small">${esc(r.unit||'')}</td></tr>`).join(''):'<tr><td colspan="4">كل الأصناف فوق الحد 👌</td></tr>';
 shell('نواقص المخزن',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>نواقص المخزن</h2>
 <p class="small" style="margin-bottom:8px">الحد الافتراضي 10 وحدات، وأي صنف تحت الحد بيظهر هنا.</p>
 <table><tr><th>الصنف</th><th>المتاح</th><th>الحد</th><th>الوحدة</th></tr>${trs}</table>
 </div>`);
 document.getElementById('bk').onclick=navBack;
}
async function eodSummary(back,day){
 navEnter('eodSummary',()=>eodSummary(back, day));
 const today=cairoDay(new Date());
 const days=[]; for(let i=0;i<7;i++){const dt=new Date();dt.setDate(dt.getDate()-i);days.push(cairoDay(dt));}
 day=day||today;
 const [{data:ds7},{data:cb},{data:ts},{data:ws},{data:cl}]=await Promise.all([
 sb.from('pest_v_daily_sales').select('*').in('day',days),
 sb.from('pest_v_customer_balance').select('*'),
 sb.from('pest_v_truck_stock').select('qty,product_id'),
 sb.from('pest_v_warehouse_stock').select('qty,product_id'),
 sb.from('pest_closings').select('truck_id,day').in('day',days)]);
 const [{data:ps},{data:pays},{data:tr}]=await Promise.all([
 sb.from('pest_products').select('id,price'),
 sb.from('pest_payments').select('amount,method,created_at,invoice_id').eq('canceled',false),
 sb.from('pest_trucks').select('id').eq('active',true)]);
 const price={};(ps||[]).forEach(p=>price[p.id]=+p.price||0);
 const agg={};
 const slot=d=>agg[d]||(agg[d]={sales:0,invs:0,cash:0,wallet:0,insta:0,cashC:0,walletC:0,instaC:0});
 (ds7||[]).forEach(r=>{const a=slot(r.day);a.sales+=+r.total||0;a.invs+=+r.invoices||0;a.cash+=+(r.paid_cash||0);a.wallet+=+(r.paid_wallet||0);a.insta+=+(r.paid_instapay||0);});
 (pays||[]).forEach(p=>{if(p.invoice_id)return;const d=cairoDay(new Date(p.created_at));if(days.indexOf(d)<0)return;const a=slot(d);if(p.method==='wallet')a.walletC+=+p.amount||0;else if(p.method==='instapay')a.instaC+=+p.amount||0;else a.cashC+=+p.amount||0;});
 const cur=slot(day);
 const debt=(cb||[]).reduce((t,c)=>t+ +c.balance,0);
 const stockVal=(ts||[]).reduce((t,r)=>t+(+r.qty||0)*(price[r.product_id]||0),0)+(ws||[]).reduce((t,r)=>t+(+r.qty||0)*(price[r.product_id]||0),0);
 const trucksN=(tr||[]).length;
 const closedN=(cl||[]).filter(c=>c.day===day).length;
 const lbl=d=>d===today?'النهاردة':(d===days[1]?'امبارح':(+d.slice(8,10))+' '+(AR_MONTHS[+d.slice(5,7)-1]||''));
 shell('ملخص اليوم',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>ملخص ${lbl(day)}</h2>
 <div class="stats">
 <div class="stat"><div class="v">${money(cur.sales)}</div><div class="l">مبيعات (${cur.invs} فاتورة)</div></div>
 <div class="stat"><div class="v">${money(cur.cash+cur.cashC)}</div><div class="l">كاش اتقبض</div></div>
 <div class="stat"><div class="v">${money(cur.wallet+cur.walletC)}</div><div class="l">محفظة</div></div>
 <div class="stat"><div class="v">${money(cur.insta+cur.instaC)}</div><div class="l">انستاباي</div></div>
 <div class="stat"><div class="v">${money(debt)}</div><div class="l">مديونية العملاء (دلوقتي)</div></div>
 <div class="stat"><div class="v">${money(stockVal)}</div><div class="l">قيمة البضاعة (دلوقتي)</div></div>
 </div>
 <p class="small" style="margin-top:10px">الكاش اللي المفروض يتسلّم: ${money(cur.cash+cur.cashC)} · تقفيل العربيات ${closedN}/${trucksN}</p>
 </div>
 <div class="card"><h2>آخر 7 أيام</h2>
 <table><tr><th>اليوم</th><th>مبيعات</th><th>كاش</th><th>محفظة</th><th>انستاباي</th><th>فواتير</th></tr>
 ${days.map(d=>{const a=slot(d);return `<tr class="drow" data-d="${d}" style="cursor:pointer;${d===day?'background:var(--gl);font-weight:800':''}"><td>${lbl(d)}</td><td>${money(a.sales)}</td><td>${money(a.cash+a.cashC)}</td><td>${money(a.wallet+a.walletC)}</td><td>${money(a.insta+a.instaC)}</td><td>${a.invs}</td></tr>`;}).join('')}
 </table>
 <p class="small" style="margin-top:6px">اضغط على أي يوم تشوف أرقامه فوق.</p>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.drow').forEach(r=>r.onclick=()=>eodSummary(back,r.dataset.d));
}

async function overdueCustomers(back){
 navEnter('overdueCustomers',()=>overdueCustomers(back));
 let rows=[];
 try{const r=await sb.from('pest_v_overdue').select('*').order('days_overdue',{ascending:false});rows=r.data||[];}catch(e){}
 const over=rows.filter(r=>+r.days_overdue>0);
 let ag=[];
 try{const r2=await sb.from('pest_v_aging').select('*');ag=r2.data||[];}catch(e){}
 const nm={};(rows||[]).forEach(r=>{nm[r.customer_id]=r;});
 const ageRows=ag.filter(a=>+a.total>0.01).map(a=>({name:(nm[a.customer_id]||{}).name||'',phone:(nm[a.customer_id]||{}).phone||'',b0:+a.b0_30||0,b1:+a.b31_60||0,b2:+a.b61_90||0,b3:+a.b90p||0,tot:+a.total||0}))
 .sort((x,y)=>(y.b3-x.b3)||(y.b2-x.b2)||(y.b1-x.b1)||(y.b0-x.b0));
 const sum=k=>ageRows.reduce((t,x)=>t+x[k],0);
 const c0=sum('b0'),c1=sum('b1'),c2=sum('b2'),c3=sum('b3'),ct=sum('tot');
 const cell=v=>`<td style="color:${v>0.01?'var(--red)':'var(--gray)'}">${v>0.01?fmt(v):'-'}</td>`;
 const trs=ageRows.length?ageRows.map(x=>`<tr><td><b>${esc(x.name)}</b><div class="cph">${esc(x.phone||'')}</div></td>${cell(x.b0)}${cell(x.b1)}${cell(x.b2)}${cell(x.b3)}<td><b>${money(x.tot)}</b></td></tr>`).join(''):'<tr><td colspan="6">مفيش ديون 👌</td></tr>';
 const trsOld=over.length?over.map(r=>`<tr><td><b>${esc(r.name)}</b><div class="cph">${esc(r.phone||'')}</div></td><td style="color:var(--red)"><b>${money(r.balance)}</b></td><td>${r.days_overdue} يوم</td><td class="small">${r.credit_limit!=null?money(r.credit_limit):'مفيش حد'}</td></tr>`).join(''):'<tr><td colspan="4">مفيش عملاء متأخرين 👌</td></tr>';
 shell('متأخرين',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>ديون العملاء — الأعمار</h2>
 <p class="small" style="margin-bottom:8px">كل عميل عليه فلوس، مقسومة على عمر الفاتورة، والأقدم فوق. الحساب: أقدم فاتورة بتتسدد الأول من المدفوعات.</p>
 <table><tr><th>العميل</th><th>0-30 يوم</th><th>31-60</th><th>61-90</th><th>أكتر من 90</th><th>الإجمالي</th></tr>${trs}
 <tr style="background:var(--line)"><td><b>الإجمالي</b></td><td><b>${fmt(c0)}</b></td><td><b>${fmt(c1)}</b></td><td><b>${fmt(c2)}</b></td><td><b>${fmt(c3)}</b></td><td><b>${money(ct)}</b></td></tr></table>
 </div>
 <div class="card"><h2>عدّوا 30 يوم</h2>
 <p class="small" style="margin-bottom:8px">أي عميل عنده فاتورة آجلة عدّت 30 يوم.</p>
 <table><tr><th>العميل</th><th>عليه</th><th>متأخر</th><th>حد الائتمان</th></tr>${trsOld}</table>
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

async function ownerClosings(back){
 navEnter('ownerClosings',()=>ownerClosings(back));
 const day=cairoDay(new Date());
 const [{data:trs},{data:cls},{data:stk},{data:chk},{data:wos},{data:profs},{data:crs}]=await Promise.all([
 sb.from('pest_trucks').select('id,name').order('name'),
 sb.from('pest_closings').select('*').eq('day',day),
 sb.from('pest_v_truck_stock').select('truck_id,qty'),
 sb.from('pest_return_checks').select('id,truck_id,created_at,pest_return_check_items(id,product_id,expected,received,stays,diff,follow_note,follow_by,follow_at)').order('created_at',{ascending:false}).limit(30),
 sb.from('pest_writeoffs').select('item_id,qty'),
 sb.from('pest_profiles').select('user_id,display_name'),
 sb.from('pest_cash_receipts').select('*').eq('day',day)]);
 const who={};(profs||[]).forEach(p=>{who[p.user_id]=p.display_name;});
 const rows=(trs||[]).map(t=>{
 const c=(cls||[]).find(x=>x.truck_id===t.id);
 if(!c)return `<tr><td><b>${esc(t.name)}</b></td><td class="small">لسه ما اتقفلتش</td><td>-</td><td>-</td><td>-</td><td class="small">⏳</td></tr>`;
 const diff=+c.handed_cash-+c.expected_cash;
 const cf=c.rep_confirmed_at?`<b style="color:var(--gd)">✔ ${fmtDT(c.rep_confirmed_at)}</b>`:`<b style="color:var(--redInk)">⏳ لسه</b>`;
 return `<tr><td><b>${esc(t.name)}</b></td><td>${money(c.expected_cash)}</td><td>${money(c.handed_cash)}</td><td style="color:${Math.abs(diff)<0.01?'var(--gd)':'var(--red)'}"><b>${money(diff)}</b></td><td class="small">${esc(c.note||'')}</td><td class="small">${cf}</td></tr>`;
 }).join('');
 const wo={};(wos||[]).forEach(w=>{wo[w.item_id]=w;});
 const goods=(trs||[]).map(t=>{
 const left=(stk||[]).filter(r=>r.truck_id===t.id&&+r.qty>0.0001).length;
 const todays=(chk||[]).filter(c=>c.truck_id===t.id&&cairoDay(new Date(c.created_at))===day);
 let st,det='';
 if(!todays.length){
 st=left?`<b style="color:var(--redInk)">لسه ما اتسلمش ⏳</b>`:`<b style="color:var(--gray)">مفيش بضاعة على العربية</b>`;
 det=left?`<div class="small">متوقع يرجع ${left} صنف</div>`:'';
 }else{
 const its=todays.flatMap(c=>c.pest_return_check_items||[]);
 const short=its.filter(i=>+i.diff<-0.0001);
 const openS=short.filter(i=>!wo[i.id]).length, wroteN=short.filter(i=>wo[i.id]).length;
 const stayN=its.filter(i=>+i.stays>0).length;
 st=openS?`<b style="color:var(--redInk)">اتسلم وفيه نقص ⚠️</b>`:`<b style="color:var(--gd)">اتسلم ✔</b>`;
 det=`<div class="small">آخر استلام ${fmtDT(todays[0].created_at)} · ${its.length} صنف</div>`
 +(openS?`<div class="small" style="color:var(--redInk);font-weight:800">نقص مفتوح: ${openS} صنف</div>`:'')
 +(wroteN?`<div class="small">اتشطب: ${wroteN} صنف</div>`:'')
 +(stayN?`<div class="small">فاضل على العربية: ${stayN} صنف</div>`:'')
 +(!openS&&!wroteN&&!stayN?`<div class="small">مطابق للمتوقع</div>`:'');
 if(left)det+=`<div class="small">رصيد العربية دلوقتي: ${left} صنف</div>`;
 }
 const cl0=(cls||[]).find(x=>x.truck_id===t.id);
 if(cl0&&cl0.rep_confirmed_at)det+=`<div class="small" style="color:var(--gd);font-weight:800">المندوب أكد الفروقات · ${fmtDT(cl0.rep_confirmed_at)}</div>`;
 const pn2={};products.forEach(p=>{pn2[p.id]=p;});
 const sl=todays.flatMap(c=>(c.pest_return_check_items||[]).filter(i=>+i.diff<-0.0001&&!wo[i.id]).map(i=>({i,c})));
 const lines=sl.map(({i,c})=>`<div style="border-top:1px solid var(--line);margin-top:8px;padding-top:8px"><b>${esc((pn2[i.product_id]||{}).name||'')}</b> · ناقص ${fmt(-(+i.diff))}
 ${i.follow_at?`<div class="cph" style="color:var(--redInk)">📌 ${esc(who[i.follow_by]||'')} · ${fmtDT(i.follow_at)}${i.follow_note?' · '+esc(i.follow_note):''}</div>`:''}
 <div>${SHORTBTNS(i.id,c.id,!!i.follow_at)}</div></div>`).join('');
 return `<div class="item" style="text-align:right"><b>${esc(t.name)}</b> — ${st}${det}${lines}</div>`;
 }).join('');
 const cashRows=(trs||[]).map(t=>{
 const c=(cls||[]).find(x=>x.truck_id===t.id);
 const e=cashExpected(c);
 const mine=(crs||[]).filter(r=>r.truck_id===t.id);
 const g=cashSum(mine);
 if(!c)return `<tr><td><b>${esc(t.name)}</b></td><td class="small">ما اتقفلتش</td><td>-</td><td>-</td><td>-</td><td><button class="mini" data-cash="${t.id}">استلم</button></td></tr>`;
 const d=g-e;
 const ch=mine.map(r=>esc(CASH_CHN[r.channel]||r.channel)+' '+money(r.amount)+(r.channel_ref?' · '+esc(r.channel_ref):'')).join('<br>')||'-';
 const rc=mine.length?`${esc(who[mine[0].received_by]||'')} · ${fmtDT(mine[0].created_at)}`:'-';
 const diffTxt=!mine.length?'<b style="color:var(--redInk)">لسه</b>':`<b style="color:${Math.abs(d)<0.01?'var(--gd)':'var(--red)'}">${Math.abs(d)<0.01?'مطابق ✔':(d<0?'ناقص '+money(-d):'زيادة '+money(d))}</b>`;
 return `<tr><td><b>${esc(t.name)}</b></td><td>${money(e)}</td><td>${money(g)}</td><td>${diffTxt}</td><td class="small">${ch}</td><td class="small">${rc}<div><button class="mini" data-cash="${t.id}">${mine.length?'تعديل':'استلم'}</button></div></td></tr>`;
 }).join('');
 shell('تقفيل العربيات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>تقفيل النهاردة</h2>
 <p class="small" style="margin-bottom:8px">المفروض = كاش الفواتير + الكاش اللي اتقبض من العملاء.</p>
 <table><tr><th>العربية</th><th>المفروض</th><th>اتسلّم</th><th>الفرق</th><th>ملاحظة</th><th>تأكيد المندوب</th></tr>${rows||'<tr><td colspan="6">مفيش عربيات</td></tr>'}</table>
 </div>
 <div class="card"><h2>البضاعة (المرتجع)</h2>
 <p class="small" style="margin-bottom:8px">هل المندوب سلّم كل البضاعة المخزن؟ حسب عدّ أمين المخزن، مش حسب السيستم.</p>
 ${goods||'<p class="small">مفيش عربيات</p>'}
 <button class="big go" id="gd">تفاصيل الاستلام والنقص</button>
 </div>
 <div class="card"><h2>استلام الكاش</h2>
 <p class="small" style="margin-bottom:8px">المفروض = إجمالي اللي حصّله المندوب (كاش + محفظة + انستاباي). الاستلام من المالك أو أمين المخزن.</p>
 <table><tr><th>العربية</th><th>المفروض</th><th>وصل</th><th>الفرق</th><th>الطريقة</th><th>المستلم</th></tr>${cashRows||'<tr><td colspan="6">مفيش عربيات</td></tr>'}</table>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('gd').onclick=()=>expectedReturns(()=>ownerClosings(back));
 const pn3={};products.forEach(p=>{pn3[p.id]=p;});wireShort(chk,pn3,()=>ownerClosings(back));
 document.querySelectorAll("[data-cash]").forEach(b=>b.onclick=()=>cashReceive(b.dataset.cash,()=>ownerClosings(back)));
}

async function salesHome(){
 navEnter('salesHome',()=>salesHome());
 const nTasks=await openTaskCount();
 mountHome('المندوب',[
 homeBtn('🧾','بيع جديد','اعمل فاتورة لعميل',saleNew,true),
 homeBtn('💰','تحصيل فلوس','سجل دفعة من عميل',()=>collect(salesHome),true),
 homeBtn('📨','ملاحظة للإدارة','العميل مش موجود؟ حاجة ما اتسلمتش؟',()=>noteNew(salesHome)),
 homeBtn('🧾','تقفيل اليوم','سلّم كاش العربية',()=>closeDay(salesHome)),
 homeBtn('📋','مهام المالك','',()=>staffTasks(salesHome),false,nTasks),
 homeBtn('📝','طلبات العملاء','طلب قبل ما العربية تتحمل',()=>ordersPage(salesHome)),
 homeBtn('💬','طلب من واتساب','الصق رسالة العميل وحوّلها لفاتورة',()=>waOrder(salesHome)),
 homeBtn('📦','بضاعة عربيتي','الموجود معاك دلوقتي',()=>myStock(salesHome)),
 homeBtn('↩️','المرتجع المتوقع','اللي المفروض يرجع المخزن',()=>expectedReturns(salesHome)),
 homeBtn('📁','الفواتير','كل يوم في فولدر، وافتح ملف',()=>invoicesByDay(salesHome)),
 homeBtn('💵','مرتبي','مرتبك وسلفك والباقي',()=>myPayroll(salesHome)),
 homeBtn('🔑','كلمة السر','غيّر كلمة السر بتاعتك',()=>passwordScreen(salesHome)),
 homeBtn('🎨','المظهر','الشكل والألوان',()=>themeScreen(salesHome)),
 ],[
 {ic:'🏠',label:'الرئيسية',on:1,fn:salesHome},
 {ic:'🧾',label:'بيع جديد',fn:saleNew},
 {ic:'💰',label:'تحصيل',fn:()=>collect(salesHome)},
 {ic:'📋',label:'المهام',badge:nTasks,fn:()=>staffTasks(salesHome)},
 {ic:'🚪',label:'خروج',fn:signOutNow},
 ]);
 try{
  const __day=cairoDay(new Date()),__start=new Date(__day+'T00:00:00+02:00').toISOString();
  const [{data:__pays},{data:__recs}]=await Promise.all([
   sb.from('pest_payments').select('amount,method,invoice_id,pest_invoices!inner(truck_id)').gte('created_at',__start).eq('canceled',false),
   sb.from('pest_cash_receipts').select('amount,channel,truck_id').eq('day',__day)]);
  const __tk=profile.truck_id;
  const __coll=(__pays||[]).filter(p=>p.method==='cash'&&p.pest_invoices&&p.pest_invoices.truck_id===__tk).reduce((a,p)=>a+ +p.amount,0);
  const __got=(__recs||[]).filter(r=>r.channel==='cash'&&r.truck_id===__tk).reduce((a,r)=>a+ +r.amount,0);
  const __pend=Math.max(0,__coll-__got);
  if(__pend>0){
   const __hm=document.getElementById('hm');
   if(__hm){const d=document.createElement('div');d.className='card';d.style.background='var(--warnBg,#fff6e5)';
    d.innerHTML='<b style="color:var(--redInk)">عليك كاش لسه ما سلّمته: '+money(__pend)+'</b><div class="small">سلّمه لأمين المخزن، وبعدها اعمل «تقفيل اليوم».</div>';
    __hm.parentElement.insertBefore(d,__hm);}
  }
 }catch(e){}
}

/* ---------------- طلب من واتساب ---------------- */
const WA_UNITS=['كرتونه','كرتون','كراتين','كراتينه','علبه','علب','عبوه','عبوات','لتر','لترات','كيس','اكياس','شكاره','شوال','جالون','زجاجه','زجاجات','برميل','براميل','كيلو','كيلوجرام','كجم','جم','جرام','قرص','اقراص','امبول','امبولات','انبوبه','انابيب','اسطوانه','اسطوانات','سرنجه','سرنجات','باكت','باكيت','دسته','دستات','كيسه','حبه','حبات','قطعه','قطع','متر','مل','ملي','باكو'];
function normAr(s){
 return String(s==null?'':s)
 .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/[ىئ]/g,'ي').replace(/ؤ/g,'و').replace(/گ/g,'ك')
 .replace(/[0-9]/g,d=>String('0123456789'.indexOf(d)))
 .replace(/[0-9]/g,d=>String('0123456789'.indexOf(d)))
 .replace(/[×xX*]/g,' ')
 .replace(/[^\w\u0600-\u06FF.]+/g,' ')
 .replace(/\s+/g,' ').trim();
}
function waParse(txt){
 const lines=String(txt||'').split(/[\n\r]+/).map(s=>s.trim()).filter(Boolean);
 const P=products.map(p=>({p,n:normAr(p.name)})).filter(o=>o.n);
 P.forEach(o=>{o.t=o.n.split(' ').filter(Boolean);});
 const rows=[];
 lines.forEach(raw=>{
 const L=normAr(raw); if(!L)return;
 const UNSET=w=>/^\d+(\.\d+)?$/.test(w)||WA_UNITS.indexOf(w)>=0;
 const lt=L.split(' ').filter(w=>w&&!UNSET(w));
 const scored=P.map(o=>{
  let sc=0,mLen=0;
  const idx=o.n?L.indexOf(o.n):-1;
  if(idx>=0){
   const before=idx===0?' ':L[idx-1], after=(idx+o.n.length>=L.length)?' ':L[idx+o.n.length];
   const wb=!/[\u0600-\u06FF\w]/.test(before)&&!/[\u0600-\u06FF\w]/.test(after);
   sc=wb?1:0.6; mLen=o.n.length;
  }
  if(sc<0.9){
   for(const t of o.t){
    if(t.length<3||UNSET(t))continue;
    for(const w of lt){
     if(w===t){sc=Math.max(sc,0.9);mLen=Math.max(mLen,t.length);}
     else if(w.length>=3&&t.length>w.length&&t.indexOf(w)===0){sc=Math.max(sc,0.75);mLen=Math.max(mLen,w.length);}
    }
   }
  }
  if(sc<0.5){
   const hitName=o.t.filter(t=>t.length>=2&&L.indexOf(t)>=0).length;
   const cover=o.t.length?hitName/o.t.length:0;
   const hitLine=lt.filter(w=>w.length>=2&&o.n.indexOf(w)>=0).length;
   const coverL=lt.length?hitLine/lt.length:0;
   sc=Math.min(0.5,cover*0.6+coverL*0.4);
  }
  return {o,sc,mLen};
 }).sort((a,b)=>b.sc-a.sc||b.mLen-a.mLen);
 const best=scored[0]||{o:null,sc:0}, second=scored[1]?scored[1].sc:0;
 let rest=L;
 if(best.o&&L.indexOf(best.o.n)>=0){const i=L.indexOf(best.o.n);rest=L.slice(0,i)+' '+L.slice(i+best.o.n.length);}
 rest=rest.split(' ').filter(t=>t&&WA_UNITS.indexOf(t)<0).join(' ');
 let qty=null,qtyGuess=false;
 const m1=rest.match(/\d+(?:\.\d+)?/);
 if(m1)qty=+m1[0];
 else{const m2=L.match(/\d+(?:\.\d+)?/);if(m2){qty=+m2[0];qtyGuess=true;}}
 if(!(qty>0)){qty=1;qtyGuess=true;}
 let status='no';
 if(best.o){
  if(best.sc>=0.95||(best.sc>=0.7&&(best.sc-second)>=0.2))status='ok';
  else if(best.sc>=0.4)status='ask';
 }
 const cands=scored.filter(x=>x.o&&x.sc>=0.3).slice(0,3).map(x=>x.o.p);
 rows.push({raw,qty,qtyGuess,status,pid:status==='ok'?best.o.p.id:'',cands,skip:false});
 });
 return rows;
}
async function waOrder(back){
 navEnter('waOrder',()=>waOrder(back));
 shell('طلب من واتساب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💬 طلب من واتساب</h2>
 <div class="small" style="margin-bottom:8px;line-height:1.7">الصق رسالة العميل زي ما هي، وبعدين اضغط «اقرأ الطلب». الأرقام والأسماء بتتقرا لوحدها، واللي مش متأكد منه بيتحط في «مش فاهمه» ومش بيدخل الفاتورة.</div>
 <textarea id="wa-t" rows="7" style="width:100%;box-sizing:border-box;font-size:16px;line-height:1.8;padding:12px;border:2px solid var(--line);border-radius:14px;font-family:inherit" placeholder="مثال:&#10;2 كرتونة توبيك&#10;10 لتر ابالون&#10;توبيكان × 3"></textarea>
 <button class="big go" id="wa-read" style="margin-top:10px">📖 اقرأ الطلب</button>
 </div>
 <div id="wa-out"></div>`);
 document.getElementById('bk').onclick=navBack?navBack:salesHome;
 const out=document.getElementById('wa-out');
 let rows=[];
 const price=pid=>+((products.find(p=>p.id===pid)||{}).price||0);
 const unitOf=pid=>((products.find(p=>p.id===pid)||{}).unit||'');
 function render(){
  if(!rows.length){out.innerHTML='';return;}
  const good=rows.filter(r=>r.status==='ok'&&!r.skip);
  const ask=rows.filter(r=>r.status==='ask'&&!r.skip);
  const bad=rows.filter(r=>r.status==='no'||r.skip);
  const tot=good.reduce((t,r)=>t+r.qty*price(r.pid),0);
  let h=`<div class="card"><h2>الطلب اللي فهمته</h2>`;
  if(good.length){
   h+=`<table style="width:100%"><tr><th>الصنف</th><th>الكمية</th><th>السعر</th><th>القيمة</th><th></th></tr>`;
   good.forEach((r,i)=>{h+=`<tr><td>${esc((products.find(p=>p.id===r.pid)||{}).name||'')}${r.qtyGuess?'<div class="small" style="color:#8a4b00">الكمية مش مكتوبة — حسبناها 1</div>':''}</td>
   <td><input class="wa-q" data-i="${rows.indexOf(r)}" type="number" min="1" step="1" value="${r.qty}" inputmode="decimal" style="width:74px;text-align:center"></td>
   <td>${fmt(price(r.pid))}</td><td><b>${fmt(r.qty*price(r.pid))}</b></td>
   <td><button class="del wa-x" data-i="${rows.indexOf(r)}">مسح ✕</button></td></tr>`;});
   h+=`</table><div class="msg ok" style="margin-top:8px">الإجمالي التقديري: ${money(tot)} <span class="small">· السعر النهائي بيظهر حسب العميل في شاشة الفاتورة</span></div>`;
  }
  if(ask.length){
   h+=`<div class="sec"><b>مش متأكد من الصنف — اختار</b></div>`;
   ask.forEach(r=>{
    h+=`<div class="card" style="margin:8px 0;padding:10px"><div class="small" style="margin-bottom:6px">كتب: «${esc(r.raw)}» · الكمية ${fmt(r.qty)}</div>`;
    h+=r.cands.map(c=>`<button class="wa-pick" data-i="${rows.indexOf(r)}" data-p="${c.id}" style="display:block;width:100%;text-align:right;margin:4px 0;padding:10px;border:2px solid var(--line);border-radius:12px;background:#fff;font-family:inherit;font-size:15px">✔ ${esc(c.name)} <span class="small">· ${fmt(+c.price||0)} ج.م</span></button>`).join('');
    h+=`<button class="wa-skip" data-i="${rows.indexOf(r)}" style="display:block;width:100%;text-align:right;margin:4px 0;padding:8px;border:2px dashed #c00;border-radius:12px;background:#fff;color:#c00;font-family:inherit">✕ مش عايزها — سيبه في «مش فاهمه»</button></div>`;
   });
  }
  if(bad.length){
   h+=`<div class="card" style="border:2px solid var(--red);background:#fdecec"><b style="color:var(--redInk)">مش فاهمه — مش هيدخل الفاتورة</b>`;
   bad.forEach(r=>{h+=`<div style="color:var(--redInk);margin-top:6px">• ${esc(r.raw)}${r.skip?' <span class="small">(استبعدتها)</span>':''}</div>`;});
   h+=`<div class="small" style="color:var(--redInk);margin-top:6px">عدّل السطر ده في الفاتورة بنفسك لو الصنف موجود بصيغة تانية.</div></div>`;
  }
  h+=`<button class="big go" id="wa-go" style="margin-top:10px">🧾 حوّل لفاتورة (${good.length} صنف)</button>
  <div class="small" style="margin-top:8px;text-align:center">مفيش حاجة بتتحفظ لوحدها — الفاتورة بتفتح للمراجعة قبل الحفظ.</div></div>`;
  out.innerHTML=h;
  out.querySelectorAll('.wa-q').forEach(inp=>inp.oninput=()=>{const r=rows[+inp.dataset.i];r.qty=+inp.value||0;const b=inp.closest('tr').querySelectorAll('b');if(b[0])b[0].textContent=fmt(r.qty*price(r.pid));});
  out.querySelectorAll('.wa-x').forEach(b=>b.onclick=()=>{rows[+b.dataset.i].skip=true;render();});
  out.querySelectorAll('.wa-skip').forEach(b=>b.onclick=()=>{rows[+b.dataset.i].skip=true;render();});
  out.querySelectorAll('.wa-pick').forEach(b=>b.onclick=()=>{const r=rows[+b.dataset.i];r.pid=b.dataset.p;r.status='ok';render();});
  const go=document.getElementById('wa-go');
  if(go)go.onclick=()=>{
   const its=rows.filter(r=>r.status==='ok'&&!r.skip&&r.pid&&r.qty>0).map(r=>({product_id:r.pid,qty:r.qty}));
   if(!its.length){out.querySelector('#wa-go').insertAdjacentHTML('afterend','<div class="msg err">مفيش أصناف اتأكدت. راجع النص.</div>');return;}
   saleNew({items:its});
  };
 }
 document.getElementById('wa-read').onclick=()=>{
  const t=document.getElementById('wa-t').value;
  if(!t.trim()){out.innerHTML='<div class="msg err">الصق نص الرسالة الأول.</div>';return;}
  rows=waParse(t);
  if(!rows.length){out.innerHTML='<div class="msg err">مفيش سطور مفهومة في النص.</div>';return;}
  render();
 };
}
async function saleNew(preset,src){ if(!can('sale.create')){permDeny();return;}
 const DIRECT=!!(src&&src.direct);
 const DIRECT_TRUCK='0bd937b9-f309-42e6-ba1e-e5185046f1bc';
 const SRC=DIRECT?DIRECT_TRUCK:((src&&src.truck_id)?src.truck_id:profile.truck_id);
 const SRCNAME=DIRECT?'المخزن الرئيسي':(((trucks||[]).find(t=>t.id===SRC)||{}).name||'عربية');
 const NEEDSRC=!DIRECT&&!SRC;
 navEnter('saleNew',()=>saleNew(preset));

 const {data:__stk}=DIRECT?await sb.from('pest_v_warehouse_stock').select('product_id,qty'):(SRC?await sb.from('pest_v_truck_stock').select('product_id,qty').eq('truck_id',SRC):{data:[]});
 const SRCTOT={}; let WHTOT=null;
 if(NEEDSRC){
  try{
   const whs=await sb.from('pest_v_warehouse_stock').select('qty');
   WHTOT=(whs.data||[]).reduce((a,r)=>a+(+r.qty||0),0);
   for(const t of (trucks||[]).filter(x=>x.active!==false&&x.id!==DIRECT_TRUCK)){
    const r=await sb.from('pest_v_truck_stock').select('qty').eq('truck_id',t.id);
    SRCTOT[t.id]=(r.data||[]).reduce((a,x)=>a+(+x.qty||0),0);
   }
  }catch(e){}
 }
 const HAVE={};(__stk||[]).forEach(r=>{HAVE[r.product_id]=+r.qty||0;});
 const AVAILP=products.filter(p=>(HAVE[p.id]||0)>0.0001);
 shell('المندوب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>فاتورة بيع</h2><div class="small" style="margin:-4px 0 8px">مصدر البضاعة: <b>${NEEDSRC?'لسه مختارش':esc(SRCNAME)}</b></div>
 ${NEEDSRC?`<div style="border:1.5px dashed var(--line,#d8dee9);border-radius:14px;padding:12px;margin-bottom:12px">
  <div style="font-weight:800;margin-bottom:4px">هتبيع منين؟</div>
  <div class="small" style="margin-bottom:8px">اختار العربية اللي هتبيع منها، أو بيع مباشر من المخزن.</div>
  <div style="display:flex;flex-wrap:wrap;gap:8px">
   ${(trucks||[]).filter(t=>t.active!==false&&t.id!==DIRECT_TRUCK).map(t=>`<button type="button" class="big" data-src="${t.id}" style="flex:1;min-width:150px;justify-content:center;flex-direction:column;gap:2px"><span>🚚 ${esc(t.name)}</span><span class="small" style="font-weight:700">${SRCTOT[t.id]!=null?qtyW(SRCTOT[t.id]):'—'}</span></button>`).join('')}
   <button type="button" class="big go" data-src="direct" style="flex:1;min-width:150px;justify-content:center;flex-direction:column;gap:2px"><span>🏬 المخزن الرئيسي</span><span class="small" style="font-weight:700">${WHTOT!=null?qtyW(WHTOT):'—'}</span></button>
  </div></div>`:''}
 <div class="sale-cols">
 <div class="sale-cust">
 <label>العميل</label>
 <input type="hidden" id="f-cust"><div id="f-cust-host"></div>
 <div id="ord-host" style="margin-top:8px"></div>

 </div>
 <div class="sale-items">
 <label style="margin-top:14px">الأصناف</label>
 <input id="pick-q" type="search" autocomplete="off" placeholder="ابحث باسم الصنف..." style="width:100%;padding:11px 12px;border-radius:12px;border:1.5px solid var(--line);font-family:inherit;font-size:15px;margin-bottom:6px">
 <div id="pick-none" class="small" style="display:none;padding:8px 2px;font-weight:800">مفيش نتائج — جرّب حروف تانية.</div>
 <div id="items">
 <div class="isec"><div class="isech" style="display:flex;justify-content:space-between;align-items:center;background:var(--gl);border-radius:12px;padding:9px 12px;margin-bottom:8px;font-weight:800"><span>🧪 مبيدات</span><span id="sum-pest" style="font-size:14px">0 ج.م</span></div><div class="pgrid" id="pick-pest"></div><div id="items-pest"></div></div>
 <div class="isec"><div class="isech" style="display:flex;justify-content:space-between;align-items:center;background:var(--gl);border-radius:12px;padding:9px 12px;margin:14px 0 8px;font-weight:800"><span>🌱 مخصبات</span><span id="sum-fert" style="font-size:14px">0 ج.م</span></div><div class="pgrid" id="pick-fert"></div><div id="items-fert"></div></div>
 </div>
 <button class="big" id="add-it" style="padding:12px;font-size:15px;justify-content:center">+ صنف تاني</button>
 </div>
 <div class="sale-pay">
 <label>طريقة الدفع</label>
 <div class="pays"><button class="sel" data-v="cash">💵 كاش</button><button data-v="wallet">📱 محفظة</button><button data-v="instapay">🏦 انستاباي</button></div>
 <label>المدفوع دلوقتي (والباقي يتحسب آجل)</label>
 <input id="f-paid" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0">
 <div class="msg ok" id="f-total" style="font-size:20px">الإجمالي: 0 ج.م</div>
 <div class="msg err" id="f-remain" style="display:none"></div>
 <div id="f-due-wrap"><label>تاريخ الاستحقاق (للفاتورة الآجلة)</label><input id="f-due" type="date" value="${(()=>{const d=new Date();d.setDate(d.getDate()+30);return d.toISOString().slice(0,10);})()}"></div>
 <div id="fm"></div>
 <button class="big go" id="save">احفظ الفاتورة</button>
 </div>
 </div>
 </div>`);
 document.getElementById('bk').onclick=()=>{ if(profile.role==='owner'||profile.role==='storekeeper')navBack(); else salesHome(); };
 document.querySelectorAll('[data-src]').forEach(b=>b.onclick=()=>{const v=b.dataset.src;if(v==='direct')saleNew(null,{direct:true});else saleNew(null,{truck_id:v});});
 ['pick-pest','pick-fert'].forEach(id=>{const h=document.getElementById(id);if(h)h.onclick=e=>{const b=e.target.closest('[data-pid]');if(b)addFromGrid(b.dataset.pid);};});
 const __pq=document.getElementById('pick-q'); if(__pq)__pq.oninput=()=>{try{refreshPicks();}catch(e){}};
 const items=document.getElementById('items');
 const copts=customers.map(c=>({v:c.id,label:c.name,sub:c.phone||''}));
 const custHidden=document.getElementById('f-cust');
 if(copts.length)custHidden.value=copts[0].v;
 let CP={},CANDISC=0,CANPRICE=false;
 CANPRICE=can('price.edit');
 const effPrice=pid=>{const b=+((PMAP.get(pid)||{}).price||0);if(CP[pid]!=null)return +CP[pid];return Math.round(b*(1-(+CANDISC||0)/100)*100)/100;};
 const loadCust=async cid=>{CP={};CANDISC=0;const c=(customers||[]).find(x=>x.id===cid);if(c)CANDISC=+c.discount_pct||0;
  try{const {data:rows}=await sb.from('pest_customer_prices').select('product_id,price').eq('customer_id',cid);(rows||[]).forEach(r=>{CP[r.product_id]=+r.price;});}catch(e){}};
 if(copts.length)await loadCust(copts[0].v);
 const reprice=()=>{items.querySelectorAll('.item').forEach(d=>{const pid=d.querySelector('.pd').value;if(pid&&d.__setBase)d.__setBase(effPrice(pid));});calc();};
 const cpk=picker(custHidden,copts,async o=>{await loadCust(o.v);reprice();await onCustOrder(o);},'اختار العميل','customer');
 document.getElementById('f-cust-host').appendChild(cpk);
 const paidIn=document.getElementById('f-paid');
 paidIn.addEventListener('input',()=>{paidIn.dataset.t='1';showRemain();});
 function showRemain(){
 let t=0;
 items.querySelectorAll('.item').forEach(d=>{t+=(+d.querySelector('.q').value||0)*(+d.querySelector('.pr').value||0);});
 const r=Math.max(0,t-(+paidIn.value||0));
 const el=document.getElementById('f-remain');
 if(r>0){el.style.display='block';el.textContent='الباقي آجل على العميل: '+money(r);}else el.style.display='none';
 }
 function calc(){
 let t=0,sp=0,sf=0;
 items.querySelectorAll('.item').forEach(d=>{const v=(+d.querySelector('.q').value||0)*(+d.querySelector('.pr').value||0);t+=v;
  if(d.closest('#items-fert'))sf+=v;else sp+=v;});
 const ep=document.getElementById('sum-pest'),ef=document.getElementById('sum-fert');
 if(ep)ep.textContent=money(sp);
 if(ef)ef.textContent=money(sf);
 document.getElementById('f-total').textContent='الإجمالي: '+money(t);
 if(!paidIn.dataset.t)paidIn.value=t||'';
 showRemain();
 }
 async function onCustOrder(o){
 window.__ord=null;
 const host=document.getElementById('ord-host'); if(!host)return; host.innerHTML='';
 const {data:ords}=await sb.from('pest_orders').select('*, pest_order_items(product_id,qty)').eq('customer_id',o.v).eq('status','open').order('created_at',{ascending:false}).limit(1);
 const ord=(ords||[])[0];
 if(!ord||!ord.pest_order_items||!ord.pest_order_items.length)return;
 host.innerHTML=`<div class="msg ok" style="display:flex;justify-content:space-between;align-items:center;gap:8px;text-align:right"><span>📝 للعميل ده طلب محفوظ (${ord.pest_order_items.length} صنف)</span><button type="button" class="back" id="ord-load" style="margin:0;white-space:nowrap">📥 حمّله</button></div>`;
 document.getElementById('ord-load').onclick=()=>{
 items.querySelectorAll('.item').forEach(x=>x.remove());
 ord.pest_order_items.forEach(it=>addItem(it.product_id,it.qty));
 window.__ord=ord.id;
 host.innerHTML='<div class="msg ok">اتحمل الطلب ✔ كمّل الفاتورة عادي.</div>';
 };
 }
 const secOf=pid=>{const p=products.find(x=>x.id===pid)||{};return (p.card==='fertilizer')?'items-fert':'items-pest';};
 const usedAll=id=>{let t=0;items.querySelectorAll('.item').forEach(x=>{if(x.querySelector('.pd').value===id)t+=(+x.querySelector('.q').value||0);});return t;};
 if(!document.getElementById('pgrid-css')){const st=document.createElement('style');st.id='pgrid-css';st.textContent='.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(114px,1fr));gap:8px;max-height:265px;overflow:auto;padding:4px 2px 10px}.pico{display:flex;flex-direction:column;justify-content:space-between;gap:6px;border:1.5px solid #d7e3e0;background:#fff;border-radius:14px;padding:9px 8px;min-height:76px;font-family:inherit;cursor:pointer;text-align:right}.pico.pest{background:#f2fbf8;border-color:#c7e5dd}.pico.fert{background:#fdf8ee;border-color:#ecdcbd}.pico:active{transform:scale(.97)}.pico-n{font-size:12.5px;font-weight:800;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:32px}.pico-m{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;font-weight:800}.pico-q{color:#0a7a4a}.pico-p{color:#8a5a00}.pico.flash{box-shadow:0 0 0 3px #0b7a5a}';document.head.appendChild(st);}
 const usedMap=()=>{const m={};items.querySelectorAll('.item').forEach(x=>{const p=x.querySelector('.pd').value;if(p)m[p]=(m[p]||0)+(+x.querySelector('.q').value||0);});return m;};
 let picksBuilt=false;
 const normPick=s=>String(s||'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652\u0640]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
 const pickQuery=()=>{const el=document.getElementById('pick-q');return normPick(el?el.value:'');};
 const refreshPicks=()=>{const m=usedMap();const q=pickQuery();let shown=0;
  document.querySelectorAll('.pico[data-pid]').forEach(b=>{const pid=b.dataset.pid;const av=(HAVE[pid]||0)-(m[pid]||0);const qe=b.querySelector('.pico-q');if(qe)qe.textContent=qtyS(av>0?av:0);
   const nm=normPick(((PMAP.get(pid)||{}).name)||'');
   const ok=(av>0.0001)&&(!q||nm.indexOf(q)>=0);
   b.style.display=ok?'':'none'; if(ok)shown++;});
  const nr=document.getElementById('pick-none'); if(nr)nr.style.display=(shown===0&&q)?'block':'none';
 };
 const drawPicks=()=>{
  if(picksBuilt){refreshPicks();return;}
  const mk=(hostId,list)=>{
   const host=document.getElementById(hostId); if(!host)return;
   if(!list.length){host.innerHTML='<div class="small" style="padding:6px 2px">مفيش أصناف متاحة هنا.</div>';return;}
   host.innerHTML=list.map(p=>{const av=HAVE[p.id]||0;const pr=+(p.price||0);
    return `<button type="button" class="pico ${p.card==='fertilizer'?'fert':'pest'}" data-pid="${p.id}"><span class="pico-n">${esc(p.name)}</span><span class="pico-m"><span class="pico-q">${qtyS(av>0?av:0)}</span>${pr>0?`<span class="pico-p">${fmt(pr)} ج</span>`:''}</span></button>`;}).join('');
  };
  const live=AVAILP.filter(p=>(HAVE[p.id]||0)>0.0001);
  mk('pick-pest',live.filter(p=>p.card!=='fertilizer'));
  mk('pick-fert',live.filter(p=>p.card==='fertilizer'));
  picksBuilt=true; refreshPicks();
 };
 const flashItem=(d,msg)=>{try{d.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){}d.classList.add('flash');setTimeout(()=>{try{d.classList.remove('flash');}catch(e){}},900);
  const f=document.getElementById('fm');if(f)f.innerHTML='<div class="msg ok">'+msg+'</div>';};
 const addFromGrid=pid=>{
  const pname=((PMAP.get(pid)||{}).name)||'الصنف';
  const __q=document.getElementById('pick-q'); if(__q&&__q.value){__q.value='';try{refreshPicks();}catch(e){}}
  const all=[...items.querySelectorAll('.item')];
  const ex=all.find(d=>d.querySelector('.pd').value===pid&&(+d.querySelector('.q').value||0)>0);
  if(ex){const u=ex.querySelector('.un');u.value=Math.max(0,+u.value||0)+1;u.dispatchEvent(new Event('input',{bubbles:true}));flashItem(ex,'اتضاف ✓ '+esc(pname));return;}
  const empties=all.filter(d=>(+d.querySelector('.q').value||0)===0);
  if(all.length===1&&empties.length===1){
   const d=empties[0],wr=d.querySelector('.pk-host .pkrow');
   if(wr&&wr.addOption){wr.addOption({v:pid,label:pname,sub:'متاح '+qtyW(HAVE[pid]||0)});const u=d.querySelector('.un');u.value=1;u.dispatchEvent(new Event('input',{bubbles:true}));flashItem(d,'اتضاف ✓ '+esc(pname));return;}
  }
  const made=addItem(pid);
  if(made===false){const f=document.getElementById('fm');if(f)f.innerHTML='<div class="msg ok">الصنف ده كله في الفاتورة خلاص.</div>';}
  else flashItem(made,'اتضاف ✓ '+esc(pname));
 };
 const place=d=>{const host=document.getElementById(secOf(d.querySelector('.pd').value))||items;if(d.parentNode!==host)host.appendChild(d);};
 function addItem(pid,pqty){
 const usedQ=id=>{let t=0;items.querySelectorAll('.item').forEach(x=>{if(x.querySelector('.pd').value===id)t+=(+x.querySelector('.q').value||0);});return t;};
 if(pid&&!(((HAVE[pid]||0)-usedQ(pid))>0.0001))return false;
 const freeOpts=AVAILP.filter(p=>(((HAVE[p.id]||0)-usedQ(p.id))>0.0001)).map(p=>({v:p.id,label:p.name,sub:'متاح '+qtyW((HAVE[p.id]||0)-usedQ(p.id))}));
 if(!pid&&!freeOpts.length)return false;
 const d=document.createElement('div'); d.className='item';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
 <input type="hidden" class="pd"><div class="pk-host" style="flex:1"></div>
 <button class="del">مسح ✕</button></div>
 <div class="qty" style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center">
 <label class="ct-l" style="display:none;align-items:center;gap:6px"><span class="small">كراتين</span><input class="ct" type="number" min="0" step="1" placeholder="0" inputmode="numeric" style="width:74px;text-align:center"></label>
 <span class="ct-eq small" style="display:none;font-weight:700"></span>
 <span class="small" style="font-weight:700">عبوات</span>
 <button type="button" class="mn">−</button><input class="un" type="number" min="0" step="1" placeholder="0" inputmode="numeric"><button type="button" class="pl">+</button>
</div>
<div class="qtline small" style="margin-top:6px;font-weight:800">الإجمالي: <b class="qtot">0</b> عبوة</div>
<input class="q" type="hidden" value="0">
 <div class="prl" style="display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap">
 <span class="small">السعر (تقدر تغيّره)</span>
 <input class="prv" type="number" min="0" step="0.25" inputmode="decimal" style="width:96px;text-align:center">
 <span class="small bhint"></span></div>
 <input class="pr" type="hidden">`;
 const pd=d.querySelector('.pd'), q=d.querySelector('.q'), pr=d.querySelector('.pr');
 const ct=d.querySelector('.ct'), un=d.querySelector('.un'), qtot=d.querySelector('.qtot'), ctEq=d.querySelector('.ct-eq'), ctL=d.querySelector('.ct-l');
 const packOf=()=>{const p=PMAP.get(pd.value)||{};return +p.pack_qty||0;};
 const unitOf=()=>{const p=PMAP.get(pd.value)||{};return p.unit||'عبوة';};
 const sync=()=>{const n=packOf();const c=Math.max(0,Math.floor(+ct.value||0)), u=Math.max(0,+un.value||0);
  const tot=c*n+u; q.value=tot; qtot.textContent=fmt(tot);
  if(n>0){ctL.style.display='inline-flex';ctEq.style.display='inline';ctEq.textContent='× '+fmt(n)+' = '+fmt(c*n)+' '+unitOf();}
  else{ctL.style.display='none';ctEq.style.display='none';}
  return tot;};
 d.__sync=sync;
 const prv=d.querySelector('.prv'), bhint=d.querySelector('.bhint');
 const markBase=()=>{const b=+d.dataset.base||0,v=+prv.value||0,cat=+((PMAP.get(pd.value)||{}).price||0);
  const bits=['الأساس '+fmt(cat)];
  if(Math.abs(b-cat)>0.001)bits.push((CP[pd.value]!=null?'سعر العميل ':'خصم '+fmt(CANDISC)+'% ← ')+fmt(b));
  bhint.style.color='';
  if(v<b-0.001){bits.push('أقل');bhint.style.color='#c00';}
  else if(v>b+0.001){bits.push('أعلى');bhint.style.color='#0a7a4a';}
  bhint.textContent=bits.join(' · ');};
 const setBase=v=>{d.dataset.base=v;pr.value=v;prv.value=(+v>0?v:'');markBase();};
 d.__setBase=setBase;
 const CANEDIT=CANPRICE||profile.role==='owner';
 if(!CANEDIT){prv.readOnly=true;prv.style.background='#eef2f7';prv.style.color='#334';prv.title='السعر محدد من المالك';}
 prv.oninput=()=>{if(!CANEDIT){prv.value=d.dataset.base;return;}pr.value=prv.value;markBase();calc();};
 const opts=freeOpts;
 if(pid){pd.value=pid;setBase(effPrice(pid));}
 else if(opts.length){pd.value=opts[0].v;setBase(effPrice(opts[0].v));}
 if(pqty){un.value=pqty;q.value=pqty;}
 else if(pid){un.value=1;}
 const stkLine=document.createElement('div'); stkLine.className='cph'; stkLine.style.marginTop='6px';
 d.appendChild(stkLine);
 const packLine=document.createElement('div'); packLine.className='cph pk-pack'; packLine.style.marginTop='4px';
 d.appendChild(packLine);
 const updPack=()=>{const n=packOf();
  if(!n){packLine.textContent='';return;}
  packLine.textContent='الكرتونة = '+fmt(n)+' '+unitOf();};
 const othersQty=pid=>{let t=0;items.querySelectorAll('.item').forEach(x=>{if(x!==d&&x.querySelector('.pd').value===pid)t+=+x.querySelector('.q').value||0;});return t;};
 const avail=()=>(HAVE[pd.value]||0)-othersQty(pd.value);
 const updStk=()=>{const av=avail();
 if(av<=0){stkLine.innerHTML='<b style="color:#c00">غير متاح '+(DIRECT?'في المخزن':'على العربية')+' — المتاح صفر '+esc(unitOf())+(HAVE[pd.value]?' (كله محجوز في الفاتورة دي)':'')+'</b>';stkLine.style.color='#c00';}
 else{stkLine.textContent='المتاح '+(DIRECT?'في المخزن':'على العربية')+': '+qtyW(av,(PMAP.get(pd.value)||{}).unit);stkLine.style.color='';}
 return av;};
 const cap=()=>{const av=avail();const tot=+q.value||0;
  if(av>=0&&tot>av+0.0001){
   const n=packOf(),c=Math.max(0,Math.floor(+ct.value||0)),u=Math.max(0,+un.value||0);
   const maxC=n>0?Math.floor(av/n):0, maxU=n>0?(av-maxC*n):av;
   stkLine.innerHTML='<b style="color:#c00">طلبت '+fmt(tot)+' '+(DIRECT?'· المتاح في المخزن ':'· المتاح على العربية ')+qtyW(av)+' — ناقص '+fmt(tot-av)+'</b>'+(n>0?'<div style="color:#c00">أقصى حاجة: '+fmt(maxC)+' كرتونة'+(maxU>0?' + '+fmt(maxU)+' عبوة':'')+'</div>':'');
   stkLine.style.color='#c00';
  } else { updStk(); }
  return av;};
 const pk=picker(pd,opts,o=>{setBase(effPrice(o.v));un.value=Math.max(0,+un.value||0);ct.value=0;sync();place(d);updStk();cap();updPack();calc();},'اختار الصنف','product');
 d.querySelector('.pk-host').appendChild(pk); pk.refresh();
 d.querySelector('.mn').onclick=()=>{un.value=Math.max(0,(+un.value||0)-1);sync();cap();updPack();calc();refreshPicks();};
 d.querySelector('.pl').onclick=()=>{un.value=Math.max(0,+un.value||0)+1;sync();cap();updPack();calc();refreshPicks();};
 un.oninput=()=>{sync();cap();updPack();calc();refreshPicks();};
 ct.oninput=()=>{sync();cap();updPack();calc();refreshPicks();};
 d.querySelector('.del').onclick=()=>{d.remove();calc();drawPicks();};
 sync(); sync(); place(d); updStk(); updPack(); calc(); drawPicks(); return d;
 }
 document.getElementById('add-it').onclick=()=>{if(addItem()===false){const f=document.getElementById('fm');if(f)f.innerHTML='<div class="msg ok">كل اللي '+(DIRECT?'في المخزن':'على العربية')+' اتضاف للفاتورة دي.</div>';}};
 if(addItem()===false){
 items.innerHTML='<div class="msg ok" style="text-align:center;line-height:1.7">'+(NEEDSRC?'اختار العربية أو المخزن من فوق الأول.':(DIRECT?'المخزن مفيهوش رصيد<br><span class="small">مفيش أي صنف عليه رصيد في المخزن.</span>':'مفيش أصناف متحمّلة على العربية دي<br><span class="small">مفيش أي صنف محمّل على العربية دي. كلم المخزن يحمّل العربية الأول.</span>'))+'</div>';
 document.getElementById('add-it').style.display='none';
 }
 if(preset&&(preset.orderId||(preset.items&&preset.items.length))){
 if(preset.custId){custHidden.value=preset.custId; cpk.refresh();}
 else{custHidden.value=''; cpk.refresh(); CP={}; CANDISC=0;}
 items.querySelectorAll('.item').forEach(x=>x.remove());
 (preset.items||[]).forEach(it=>addItem(it.product_id,it.qty));
 if(!(preset.items||[]).length)addItem();
 window.__ord=preset.orderId||null;
 document.getElementById('ord-host').innerHTML='<div class="msg ok">اتحمل الطلب ✔ اختار العميل وراجع الكميات والدفع، وبعدين احفظ الفاتورة.</div>';
 }
 document.querySelectorAll('.pays button').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('.pays button').forEach(x=>x.classList.remove('sel')); b.classList.add('sel');
 });
 const askBelowCost=(lines,totDiff)=>new Promise(res=>{
  const f=document.getElementById('fm');
  const rowsHtml=lines.map(l=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid #f3d7d7"><span style="font-weight:800">${esc(l.product)}</span><span class="cph" style="font-size:12px">البيع ${fmt(l.price)} · التكلفة ${fmt(l.cost)} · الفرق ${fmt(l.diff)}</span></div>`).join('');
  f.innerHTML=`<div class="msg err" style="text-align:right">
   <div style="font-weight:800;font-size:15px;margin-bottom:6px">⚠ تنبيه: سعر البيع أقل من التكلفة</div>
   ${rowsHtml}
   <div style="margin-top:8px;font-weight:800">إجمالي الفرق ${money(totDiff)} على الكمية</div>
   <div style="margin:8px 0 10px;font-weight:800">متأكد تبيع بالسعر ده؟</div>
   <div style="display:flex;gap:8px">
    <button type="button" class="big" id="bc-yes" style="flex:1;background:#c62828">أيوه، احفظ</button>
    <button type="button" class="big" id="bc-no" style="flex:1;background:var(--card);color:var(--ink);border:1.5px solid var(--line)">لأ، رجّعني</button>
   </div></div>`;
  try{f.scrollIntoView({block:'center',behavior:'smooth'});}catch(e){}
  const sv=document.getElementById('save'); if(sv)sv.disabled=true;
  document.getElementById('bc-yes').onclick=()=>{f.innerHTML='';res(true);};
  document.getElementById('bc-no').onclick=()=>{f.innerHTML='<div class="msg err">الفاتورة ما اتحفظتش — سعر أقل من التكلفة.</div>';if(sv)sv.disabled=false;res(false);};
 });
 document.getElementById('save').onclick=async()=>{
 const cid=document.getElementById('f-cust').value;
 if(!cid){document.getElementById('fm').innerHTML='<div class="msg err">اختار العميل.</div>';return;}
 const rawRows=[...items.querySelectorAll('.item')].map(d=>({product_id:d.querySelector('.pd').value,qty:+d.querySelector('.q').value||0,unit_price:+d.querySelector('.pr').value||0}));
 const merged={};rawRows.forEach(r=>{merged[r.product_id]=merged[r.product_id]||{product_id:r.product_id,qty:0,unit_price:r.unit_price};merged[r.product_id].qty+=r.qty;});
 const rows=rawRows, agg=Object.values(merged);
 if(!rows.length||rows.some(r=>r.qty<=0)){document.getElementById('fm').innerHTML='<div class="msg err">راجع الكميات.</div>';return;}
 const total=rows.reduce((t,r)=>t+r.qty*r.unit_price,0);
 if(total<=0.001){
  if(profile.role!=='owner'){document.getElementById('fm').innerHTML='<div class="msg err">الأسعار مش متحددة — كلّم المالك يحدد سعر البيع الأول. مش هينفع تحفظ فاتورة بإجمالي صفر.</div>';return;}
  if(!confirm('الإجمالي 0 ج.م — البضاعة هتخرج من غير فلوس.\n\nمتأكد إنك عايز تحفظ الفاتورة كده؟')){document.getElementById('fm').innerHTML='<div class="msg err">الفاتورة ما اتحفظتش (الإجمالي صفر).</div>';return;}
  window.__zeroSale=true;
 }
 let paid=+document.getElementById('f-paid').value||0;
 if(paid<0)paid=0;
 window.__excessPay=null;
 const pmethod=document.querySelector('.pays .sel').dataset.v;
 if(paid>total+0.001){
  const __prev=await custBal(cid);
  const __excess=Math.round((paid-total)*100)/100;
  const __after=Math.round((__prev-__excess)*100)/100;
  const __tail=__after>=-0.001
   ?'(من '+money(__prev)+' لـ '+money(__after)+')'
   :'(من '+money(__prev)+' لـ صفر)، وهيبقى ليه عندنا '+money(-__after);
  if(!confirm('العميل دفع زيادة '+money(__excess)+' — هتتسجل على حسابه وتتخصم من مديونيته '+__tail+'.\n\nالفاتورة '+money(total)+' كاش، والزيادة '+money(__excess)+' دفعة على الحساب.\n\nنحفظ كده؟')){
   document.getElementById('fm').innerHTML='<div class="msg err">الفاتورة ما اتحفظتش — عدّل المبلغ المدفوع.</div>';return;
  }
  window.__excessPay={amount:__excess,prev:__prev,after:__after};
  paid=total;
 }
 const ptype=paid>=total?'cash':'credit';
 try{
  const pids=[...new Set(rows.map(r=>r.product_id))];
  const {data:cs}=await sb.from('pest_product_costs').select('product_id,buy_price,avg_cost').in('product_id',pids);
  const cm={};(cs||[]).forEach(c=>{cm[c.product_id]=(c.avg_cost!=null&&+c.avg_cost>0)?+c.avg_cost:((c.buy_price!=null&&+c.buy_price>0)?+c.buy_price:null);});
  const low=rows.filter(r=>cm[r.product_id]!=null&&(+r.unit_price)>0.001&&(+r.unit_price)<cm[r.product_id]-0.001);
  if(low.length){
   const lines=low.map(r=>{const c=cm[r.product_id],pr=+r.unit_price,d=c-pr;return {product:((PMAP.get(r.product_id)||{}).name||'صنف'),qty:+r.qty||0,price:pr,cost:c,diff:Math.round(d*100)/100};});
   const totDiff=Math.round(lines.reduce((a,l)=>a+l.diff*l.qty,0)*100)/100;
   if(!(await askBelowCost(lines,totDiff)))return;
   window.__belowCost={lines:lines,diff:totDiff};
  }
 }catch(e){}
 if(ptype==='credit'){
 const {data:crow}=await sb.from('pest_customers').select('credit_limit').eq('id',cid).maybeSingle();
 const lim=(crow&&crow.credit_limit!=null)?+crow.credit_limit:null;
 if(lim!==null){
 const bal=await custBal(cid), extra=total-paid, after=bal+extra;
 if(after>lim+0.001){
 if(profile.role!=='owner'){
 document.getElementById('fm').innerHTML='<div class="msg err">العميل ده وصل حد الائتمان ('+money(lim)+'). عليه دلوقتي '+money(bal)+'، والفاتورة هتزوده '+money(extra)+'. لازم المالك يعدّي الحد، أو تقبض كاش أكتر.</div>';
 return;
 }
 if(!confirm('العميل عدّى حد الائتمان ('+money(lim)+').\nعليه دلوقتي '+money(bal)+' والفاتورة هتزوده '+money(extra)+' فيبقى '+money(after)+'.\n\nتعدّي الحد وتحفظ الفاتورة؟ (هيتسجل في السجل إن المالك عدّى)')){document.getElementById('fm').innerHTML='<div class="msg err">الفاتورة ما اتحفظتش — العميل عدّى حد الائتمان.</div>';return;}
 window.__creditOverride={lim:lim,bal:bal,extra:extra,after:after};
 }
 }
 }
 document.getElementById('save').disabled=true;
 const {data:stk}=DIRECT?await sb.from('pest_v_warehouse_stock').select('product_id,qty'):await sb.from('pest_v_truck_stock').select('product_id,qty').eq('truck_id',SRC);
 const have={};(stk||[]).forEach(r=>{have[r.product_id]=+r.qty||0;});
 const short=agg.filter(r=>(have[r.product_id]||0)+0.001<r.qty);
 if(short.length){
 const lines=short.map(r=>{const nm=((products.find(p=>p.id===r.product_id)||{}).name||'');const av=qtyW(have[r.product_id]||0);const pk=+((products.find(p=>p.id===r.product_id)||{}).pack_qty)||0;return '• '+nm+': طلبت '+fmt(r.qty)+' · '+(DIRECT?'المتاح في المخزن ':'المتاح على العربية ')+av+' — ناقص '+fmt(r.qty-(have[r.product_id]||0))+(pk>0?' (الكرتونة = '+fmt(pk)+')':'');});
 document.getElementById('fm').innerHTML='<div class="msg err">مش هينفع البيع، الكمية أكتر من اللي '+(DIRECT?'في المخزن':'على العربية')+':<br>'+lines.join('<br>')+'<br>'+(SRC?'حمّل العربية من المخزن الأول.':'راجع رصيد المخزن.')+'</div>';
 document.getElementById('save').disabled=false;return;
 }
 const prevBal=await custBal(cid);
 const __duev=(()=>{try{const __d=document.getElementById('f-due');return (ptype==='credit'&&__d&&__d.value)?__d.value:null;}catch(e){return null;}})();
 const {data:inv,error:e1}=await sb.from('pest_invoices').insert({truck_id:SRC,customer_id:cid,payment_type:ptype,pay_method:pmethod,paid_amount:paid,total,created_by:me.id,delivered:false,prev_balance:prevBal,due_date:__duev,note:(window.__excessPay?('زيادة مدفوعة: '+window.__excessPay.amount):'')}).select().single();
 if(e1){document.getElementById('fm').innerHTML='<div class="msg err">الفاتورة ما اتسجلتش: '+esc(e1.message)+'</div>';document.getElementById('save').disabled=false;return;}
 const {data:__its2,error:e2}=await sb.from('pest_invoice_items').insert(rows.map(r=>({...r,invoice_id:inv.id}))).select('id,product_id,qty');
 if(!e2&&__its2){try{for(const __i of __its2){const {data:__c}=await sb.rpc('pest_batch_sell',{p_truck:inv.truck_id,p_product:__i.product_id,p_qty:__i.qty,p_ref:__i.id,p_by:me.id});}}catch(e){}}
 if(e2){document.getElementById('save').disabled=false;document.getElementById('fm').innerHTML='<div class="msg err">الأصناف ما اتسجلتش. الفاتورة لسه معلقة، راجع الإدارة.</div>';return;}
 const {error:edlv}=await sb.from('pest_invoices').update({delivered:true}).eq('id',inv.id);
 if(edlv){document.getElementById('save').disabled=false;document.getElementById('fm').innerHTML='<div class="msg err">الفاتورة اتسجلت معلقة، التسليم ما اتسجلش: '+esc(edlv.message)+'</div>';return;}
 if(ptype==='credit'&&paid>0)await sb.from('pest_payments').insert({customer_id:cid,amount:paid,method:pmethod,created_by:me.id,invoice_id:inv.id});
 if(window.__excessPay){
  const __x=window.__excessPay;window.__excessPay=null;
  const {error:__xe}=await sb.from('pest_payments').insert({customer_id:cid,amount:__x.amount,method:pmethod,created_by:me.id,invoice_id:null,note:'زيادة على فاتورة '+inv.invoice_no});
  if(__xe){document.getElementById('fm').innerHTML='<div class="msg err">الفاتورة اتسجلت، بس دفعة الزيادة ما اتسجلتش: '+esc(__xe.message)+' — سجّلها من كارت العميل.</div>';}
  else{try{await auditLog('excess_payment',inv.id,{customer:cid,customer_name:((customers||[]).find(c=>c.id===cid)||{}).name||'',invoice_no:inv.invoice_no,amount:__x.amount,balance_before:__x.prev,balance_after:__x.after,by:(profile.display_name||'')});}catch(e){}}
 }
 if(window.__creditOverride){const __o=window.__creditOverride;window.__creditOverride=null;try{await auditLog('credit_override',inv.id,{customer:cid,customer_name:((customers||[]).find(c=>c.id===cid)||{}).name||'',limit:__o.lim,balance_before:__o.bal,extra:__o.extra,after:__o.after,invoice_no:inv.invoice_no,by:(profile.display_name||'')});}catch(e){}}
 document.getElementById('save').disabled=false;
 if(e2){document.getElementById('fm').innerHTML='<div class="msg err">اتسجلت بدون أصناف، كلم الإدارة.</div>';return;}
 if(window.__ord){await sb.from('pest_orders').update({status:'done',invoice_id:inv.id}).eq('id',window.__ord);window.__ord=null;}
 const dev=rows.filter(r=>Math.abs(r.unit_price-effPrice(r.product_id))>0.001).map(r=>({product:(products.find(x=>x.id===r.product_id)||{}).name||'',base:effPrice(r.product_id),sold:r.unit_price,qty:r.qty}));
 try{ if(dev.length)await auditLog('invoice_price',inv.id,{invoice_no:inv.invoice_no,truck:SRC,truck_name:SRCNAME,customer:cid,lines:dev}); }catch(e){}
 if(window.__zeroSale){window.__zeroSale=null;try{await auditLog('zero_price_sale',inv.id,{invoice_no:inv.invoice_no,truck:SRC,truck_name:SRCNAME,total:total,items:rows.map(r=>({product:((PMAP.get(r.product_id)||{}).name||''),qty:r.qty,price:r.unit_price}))});}catch(e){}}
 if(window.__belowCost){const bc=window.__belowCost;window.__belowCost=null;try{await auditLog('below_cost_sale',inv.id,{invoice_no:inv.invoice_no,truck:SRC,truck_name:SRCNAME,role:profile.role,total:total,diff:bc.diff,items:bc.lines});}catch(e){}}
 try{
 await notify(await roleUids('owner'),'invoice_new','فاتورة جديدة رقم '+inv.invoice_no,(profile.display_name||'مندوب')+' · '+money(total)+(dev.length?' · '+dev.length+' صنف بسعر مختلف عن المتفق':''),inv.id,null);
 if(!DIRECT)await notifyLowStock(SRC,(trucks.find(t=>t.id===SRC)||{}).name,rows.map(r=>r.product_id));
 }catch(e){}
 saleDone(inv.id);
 };
}

function waPhone(p){let d=String(p||'').replace(/\D/g,'');if(d.startsWith('0020'))d=d.slice(2);if(d.startsWith('0'))d='2'+d;else if(!d.startsWith('20'))d='20'+d;return d.length>8?d:'';}
function waOpen(inv,its){
 const ph=waPhone(inv.pest_customers&&inv.pest_customers.phone);
 if(!ph){alert('مفيش موبايل مسجل للعميل ده.');return;}
 const lines=(its||[]).map((it,i)=>`${i+1}. ${it.pest_products.name} — ${qtyS(it.qty)} × ${fmt(it.unit_price)} = ${fmt(it.qty*it.unit_price)}`);
 const pd=inv.payment_type==='cash'?+inv.total:+(inv.paid_amount||0), rm=+inv.total-pd;
 const txt=[COMPANY,'فاتورة رقم '+inv.invoice_no+' — '+fmtDT(inv.created_at),'العميل: '+inv.pest_customers.name,'--------------',...lines,'--------------','الإجمالي: '+money(inv.total),'المدفوع: '+money(pd)+' ('+(PAY[inv.pay_method]||'كاش')+')',rm>0.001?('الباقي آجل: '+money(rm)):'خالص ✅','شكراً لتعاملكم معنا'].join('\n');
 window.open('https://wa.me/'+ph+'?text='+encodeURIComponent(txt),'_blank');
}
async function custBal(cid){try{const {data,error}=await sb.rpc('pest_cust_balance',{p_cid:cid});return error||data==null?0:+data;}catch(e){return 0;}}
function payLine(p){
 const m=({cash:'كاش',wallet:'محفظة',instapay:'انستاباي'}[p&&p.method]||'');
 const n=String((p&&p.note)||'').trim();
 if(n.indexOf('زيادة على')===0){const ref=n.replace(/^زيادة على\s*/,'');return 'دفعة زيادة على '+ref+' — اتخصمت من المديونية';}
 if(n==='advance')return 'دفعة مقدمة ('+m+')';
 return 'دفعة '+m;
}
window.payLine=payLine;
async function captureRootToPdf(fname,title){
 await loadPdfLibs();
 if(typeof html2canvas!=='function'||!window.jspdf||!window.jspdf.jsPDF)throw new Error('مكتبات الملفات محملتش، ممكن النت ضعيف');
 try{await document.fonts.ready;await document.fonts.load('400 16px Cairo');await document.fonts.load('700 16px Cairo');await document.fonts.load('800 16px Cairo');}catch(e){}
 const el=document.getElementById('print-root');
 const prev=el.getAttribute('style')||'';
 el.style.cssText='display:block;position:fixed;left:-10000px;top:0;width:820px;min-width:820px;background:var(--card);z-index:-1;direction:rtl;font-family:Cairo,system-ui,-apple-system,sans-serif;color:#111';
 await new Promise(r=>setTimeout(r,60));
 const w=Math.max(820,el.scrollWidth+8);
 el.style.width=w+'px'; el.style.minWidth=w+'px';
 await new Promise(r=>setTimeout(r,120));
 let canvas;
 try{canvas=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',windowWidth:w,scrollX:0,scrollY:0,useCORS:true});}
 finally{el.setAttribute('style',prev);}
 const pdf=new jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
 const pw=190,mTop=8,contentH=297-mTop-10;
 const mmPerPx=pw/canvas.width;
 const pagePx=Math.max(1,Math.floor(contentH/mmPerPx));
 let y=0,first=true;
 while(y<canvas.height){
 const h=Math.min(pagePx,canvas.height-y);
 const tmp=document.createElement('canvas');
 tmp.width=canvas.width;tmp.height=h;
 const ctx=tmp.getContext('2d');
 ctx.fillStyle='#ffffff';ctx.fillRect(0,0,tmp.width,tmp.height);
 ctx.drawImage(canvas,0,y,canvas.width,h,0,0,canvas.width,h);
 if(!first)pdf.addPage();
 pdf.addImage(tmp.toDataURL('image/jpeg',0.95),'JPEG',10,mTop,pw,h*mmPerPx);
 first=false;y+=h;
 }
 return new File([pdf.output('blob')],fname,{type:'application/pdf'});
}
async function sharePrintRoot(fname,title){
 invBar('⏳ بيجهز الملف… استنى ثواني');
 let file=null,blobUrl=null;
 try{
 file=await captureRootToPdf(fname,title);
 blobUrl=URL.createObjectURL(file);
 }catch(e){invBar(null);alert('مشكلة في تجهيز الملف: '+(e&&e.message?e.message:e));return;}
 if(navigator.canShare&&navigator.canShare({files:[file]})){
 try{await navigator.share({files:[file],title});invBar(null);return;}catch(e){if(e&&e.name==='AbortError'){invBar(null);return;}}
 }
 invBar('✅ جاهز<div style="display:flex;gap:8px;margin-top:8px"><a href="'+blobUrl+'" download="'+fname+'" style="flex:1;background:var(--g);color:#fff;border-radius:10px;padding:13px 12px;font-size:15px;font-weight:700;text-decoration:none;font-family:inherit">⬇️ تحميل</a><button id="ib-x" style="background:#0B4A44;border:0;color:#fff;border-radius:10px;padding:12px 14px;font-size:15px;font-family:inherit">✖</button></div>');
 const x=document.getElementById('ib-x'); if(x)x.onclick=()=>invBar(null);
}
function renderReceipt(cust,pay,bal){
 document.getElementById('print-root').innerHTML=`
 <div class="ph2"><div><div class="cname">${COMPANY}</div><div class="csub">إيصال تحصيل</div></div><div class="invno">إيصال</div></div>
 <p style="font-size:12px;color:var(--ink)">التاريخ: ${fmtDT(pay.created_at||new Date().toISOString())} &nbsp;·&nbsp; الدفع: ${PAY[pay.method]||'كاش'}</p>
 <p style="font-size:13px;margin-top:6px">العميل: <b>${esc(cust.name)}</b>${cust.phone?' &nbsp;·&nbsp; '+esc(cust.phone):''}</p>
 <table style="margin-top:10px"><tr><th>البيان</th><th>المبلغ</th></tr><tr><td>تحصيل من العميل</td><td>${money(pay.amount)}</td></tr></table>
 <div class="tot"><span>المدفوع</span><span>${money(pay.amount)}</span></div>
 ${bal!=null?`<p style="font-size:13px;margin-top:6px">الرصيد المتبقي على العميل بعد الدفعة: <b>${money(bal)}</b></p>`:''}
 <div class="sig"><span>توقيع المستلم: ＿＿＿＿＿＿</span><span>توقيع العميل: ＿＿＿＿＿＿</span></div>
 <div class="foot">شكراً لتعاملكم معنا &nbsp;—&nbsp; ${COMPANY}</div>`;
}
function invBar(html){
 let bar=document.getElementById('inv-bar');
 if(!bar){bar=document.createElement('div');bar.id='inv-bar';
 bar.style.cssText='position:fixed;left:12px;right:12px;bottom:14px;z-index:9999;background:#0F2A27;color:#fff;padding:14px;border-radius:16px;text-align:center;font-size:15px;box-shadow:0 10px 34px rgba(0,0,0,.45);line-height:1.9;font-family:inherit';
 document.body.appendChild(bar);}
 if(html===null){bar.remove();return;}
 bar.innerHTML=html;
}
async function shareInvoice(inv,its){
 invBar('⏳ بيجهز الفاتورة ملف… استنى ثواني');
 const fname=invBaseName(Object.assign({},inv,{__multi:await invMultiSameDay(inv)}))+'.pdf';
 const ph=waPhone(inv.pest_customers&&inv.pest_customers.phone);
 const waUrl=ph?('https://wa.me/'+ph+'?text='+encodeURIComponent('الفاتورة الرسمية اتنزلت عندك. ارفقها هنا من علامة المشبك.')):'';
 let file=null,blobUrl=null;
 try{
 renderPrint(inv,its);
 file=await captureRootToPdf(fname,'فاتورة أسراب أجرو رقم '+inv.invoice_no);
 blobUrl=URL.createObjectURL(file);
 }catch(e){
 invBar(null);
 alert('حصلت مشكلة في تجهيز الملف ('+(e&&e.message?e.message:'خطأ غير معروف')+'). هفتح واتساب بالفاتورة نص بدلها.');
 waOpen(inv,its);
 return;
 }
 if(navigator.canShare&&navigator.canShare({files:[file]})){
 try{await navigator.share({files:[file],title:'فاتورة أسراب أجرو رقم '+inv.invoice_no});invBar(null);return;}
 catch(e){if(e&&e.name==='AbortError'){invBar(null);return;}}
 }
 const canFiles=!!(navigator.canShare&&navigator.canShare({files:[file]}));
 invBar('✅ الفاتورة جاهزة<div style="display:flex;gap:8px;margin-top:8px">'
 +'<button id="ib-share" style="flex:1.5;background:var(--g);border:0;color:#fff;border-radius:10px;padding:13px 12px;font-size:15.5px;font-weight:800;font-family:inherit">📤 ابعت الفاتورة ملف</button>'
 +'<a href="'+blobUrl+'" download="'+fname+'" style="flex:1;background:var(--g);color:#fff;border-radius:10px;padding:13px 12px;font-size:15px;font-weight:700;text-decoration:none;font-family:inherit">⬇️ تحميل</a>'
 +(waUrl?'<a href="'+waUrl+'" target="_blank" rel="noopener" style="flex:1;background:var(--accInk);color:#fff;border-radius:10px;padding:13px 12px;font-size:15px;font-weight:700;text-decoration:none;font-family:inherit">💬 شات العميل</a>':'')
 +'<button id="ib-x" style="background:#0B4A44;border:0;color:#fff;border-radius:10px;padding:12px 14px;font-size:15px;font-family:inherit">✖</button></div>'
 +(canFiles?'':'<div style="font-size:12.5px;color:#D5E3E0;margin-top:8px;line-height:1.7">متصفحك مابيدعمش إرسال الملفات مباشرة. الفاتورة نزلت في التنزيلات: ابعتها من واتساب بعلامة المشبك، أو افتح التطبيق من جوجل كروم وابعت بضغطة واحدة.</div>'));
 if(!canFiles){try{const a=document.createElement('a');a.href=blobUrl;a.download=fname;document.body.appendChild(a);a.click();a.remove();}catch(e){}}
 document.getElementById('ib-x').onclick=()=>invBar(null);
 document.getElementById('ib-share').onclick=async()=>{
 try{await navigator.share({files:[file],title:'فاتورة أسراب أجرو رقم '+inv.invoice_no});invBar(null);}
 catch(e){
 if(e&&e.name==='AbortError')return;
 alert('المشاركة المباشرة مش شغالة على المتصفح ده. دوس ⬇️ تحميل، وبعدين ابعت الملف من واتساب بعلامة المشبك.');
 }
 };
}
function fileSafe(s){return String(s||'').replace(/[\\/:*?"<>|]/g,' ').replace(/\s+/g,' ').trim()||'عميل';}
function invBaseName(inv){
 const nm=fileSafe((inv.pest_customers&&inv.pest_customers.name)||'عميل');
 const d=cairoDay(new Date(inv.created_at));
 return nm+' - '+d+(inv.__multi?' - '+inv.invoice_no:'');
}
async function invMultiSameDay(inv){
 try{const d=cairoDay(new Date(inv.created_at));
  const {data:rr}=await sb.from('pest_invoices').select('id').eq('customer_id',inv.customer_id).gte('created_at',d+'T00:00:00+02:00').lte('created_at',d+'T23:59:59+02:00');
  return (rr||[]).length>1;}catch(e){return false;}
}
window.invBaseName=invBaseName;
function invExcess(inv){const m=String((inv&&inv.note)||'').match(/زيادة مدفوعة:\s*([0-9.]+)/);return m?+m[1]:0;}
function invTotals(inv){
 const sales=+inv.total||0;
 const prev=(inv.prev_balance==null?0:+inv.prev_balance);
 const paid=(inv.payment_type==='cash')?((+inv.paid_amount||0)>0?+inv.paid_amount:sales):(+inv.paid_amount||0);
 const ex=invExcess(inv);
 const grand=prev+sales;
 const paidTotal=paid+ex;
 const invLeft=Math.max(0,sales-paid);
 const after=grand-paidTotal;
 return {sales:sales,prev:prev,paid:paidTotal,ex:ex,grand:grand,invLeft:invLeft,after:after};
}
window.invTotals=invTotals;
function renderPrint(inv,its){
 const isF=it=>((it.pest_products&&it.pest_products.card)==='fertilizer');
 const T=invTotals(inv);
 const line=it=>{const v=(+it.qty||0)*(+it.unit_price||0);
  return `<tr><td>${esc(it.pest_products.name)}</td><td class="c">${qtyW(it.qty,it.pest_products.unit)}</td><td class="c">${fmt(it.unit_price)}</td><td class="c">${fmt(v)}</td></tr>`;};
 const head=`<tr><th>الصنف/الوحدة</th><th class="c">الكمية</th><th class="c">السعر</th><th class="c">الإجمالي</th></tr>`;
 const secHead=t=>`<tr class="sec"><td colspan="4">${t}</td></tr>`;
 const secSum=(t,v)=>`<tr class="sub"><td colspan="3">مجموع ${t}</td><td class="c">${fmt(v)}</td></tr>`;
 const pIt=its.filter(x=>!isF(x)),fIt=its.filter(isF);
 const sumOf=a=>a.reduce((t,x)=>t+(+x.qty||0)*(+x.unit_price||0),0);
 const both=pIt.length>0&&fIt.length>0;
 const rows=(pIt.length?secHead('مبيدات')+pIt.map(line).join('')+(both?secSum('المبيدات',sumOf(pIt)):''):'')
  +(fIt.length?secHead('مخصبات')+fIt.map(line).join('')+(both?secSum('المخصبات',sumOf(fIt)):''):'')
  +`<tr class="sub"><td colspan="3">${both?'الإجمالي الكلي':'إجمالي المبيعات'}</td><td class="c">${fmt(T.sales)}</td></tr>`;
 const tr=(l,v,k)=>`<tr${k?' class="'+k+'"':''}><td>${l}</td><td class="v">${fmt(v)}</td></tr>`;
 const box=tr('إجمالي المبيعات',T.sales)
  +tr('السابق (مديونية قديمة)',T.prev)
  +tr('إجمالي',T.grand,'sum')
  +tr('المدفوع',T.paid)
  +(T.ex>0.001?tr('زيادة مدفوعة نزلت من المديونية',T.ex,'ex'):'')
  +tr('المتبقي على الفاتورة',T.invLeft)
  +tr('رصيد الحساب بعد الدفع',T.after,'bal');
 const wasNow=(T.prev>0.001||T.ex>0.001)?`<div class="pwas"><span>كانت مديونيته: <b>${fmt(T.prev)}</b></span><span>←</span><span>بقت: <b>${fmt(T.after)}</b> بعد الدفع</span></div>`:'';
 document.getElementById('print-root').innerHTML=`
 <div class="phead3">
  <div><div class="cname">${COMPANY}</div><div class="csub">فاتورة مبيعات</div></div>
  <div class="ptitle">فاتورة</div>
  <div style="text-align:left;font-size:12px;line-height:1.9"><div><span class="invno">رقم: ${inv.invoice_no}</span></div><div style="margin-top:4px">التاريخ: ${fmtDT(inv.created_at)}</div></div>
 </div>
 <div class="pcust">المطلوب من السيد: <b>${esc(inv.pest_customers?inv.pest_customers.name:'')}</b>${(inv.pest_customers&&inv.pest_customers.phone)?' &nbsp;·&nbsp; '+esc(inv.pest_customers.phone):''}</div>
 <table class="it">${head}${rows}</table>
 <table class="pttot">${box}</table>
 ${wasNow}
 <div class="sig"><span>المستلم: ＿＿＿＿＿＿＿＿＿＿</span><span>يعتمد: ＿＿＿＿＿＿＿＿＿＿</span></div>
 <div class="foot">شكراً لتعاملكم معنا &nbsp;—&nbsp; ${COMPANY}</div>`;
}
async function saleDone(invId,back){
 navEnter('saleDone',()=>saleDone(invId, back));
 const {data:inv}=await sb.from('pest_invoices').select('*, pest_customers(name,phone,area), pest_trucks(name)').eq('id',invId).single();
 const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').eq('invoice_id',invId);
 let __cm={};
 if(profile.role==='owner'&&its&&its.length){const {data:__cs}=await sb.from('pest_invoice_item_costs').select('item_id,cost_price').in('item_id',its.map(i=>i.id));(__cs||[]).forEach(c=>{__cm[c.item_id]=+c.cost_price||0;});}
 renderPrint(inv,its);
 shell('المندوب',`<div class="card done">
 <div class="tick">${inv.delivered?'✅':'🧾'}</div>
 <div class="no">اتسجلت فاتورة رقم ${inv.invoice_no}</div>
 <p class="small">${esc(inv.pest_customers.name)} · ${money(inv.total)} · ${inv.payment_type==='cash'?(PAY[inv.pay_method]||'كاش'):'اتدفع '+money(inv.paid_amount)+' والباقي آجل'}</p>
 ${inv.delivered?'':'<div class="msg" style="margin-top:14px;background:var(--accBg);color:var(--accInk)">⏳ الفاتورة دي لسه ما اتسلمتش. البضاعة ما بتنزلش من العربية غير لما تدوس «تسليم».</div>'}
 ${profile.role==='owner'?(()=>{const its2=its||[];const sale=its2.reduce((a,x)=>a+(+x.qty||0)*(+x.unit_price||0),0);const cost=its2.reduce((a,x)=>a+(+x.qty||0)*(+__cm[x.id]||0),0);const pr=sale-cost;const known=its2.some(x=>+__cm[x.id]>0);return `<div class="msg" style="margin-top:12px;text-align:right;background:var(--gl);color:var(--ink)"><b>ربح الفاتورة: ${money(pr)}</b><div class="cph">بيع ${money(sale)} · تكلفة ${money(cost)}${known?'':' · التكلفة غير معروفة لبعض الأصناف'}</div></div>`;})():''}
 <div id="dn" style="margin-top:16px"></div>
 <div id="th-host" style="margin-top:14px"></div>
 </div>`);
 thermalSheet(inv,its||[],'th-host');
 const dn=document.getElementById('dn'); dn.className='grid';
 if(!inv.delivered){
 dn.appendChild(homeBtn('✅','تسليم للعميل','ينزل البضاعة من العربية',async()=>{
 const r=await deliverInvoice(inv.id);
 if(!r.ok){alert(r.msg);return;}
 saleDone(inv.id,back);
 },true));
 }
 dn.appendChild(homeBtn('🖨️','اطبع أو احفظ','للعميل',()=>window.print(),true));
 dn.appendChild(homeBtn('📲','ابعت الفاتورة واتساب','فاتورة رسمية للعميل',()=>shareInvoice(inv,its),true));
 const homeBack=back||(profile.role==='sales'?salesHome:(profile.role==='storekeeper'?storeHome:ownerHome));
 const isSales=profile.role==='sales';
 dn.appendChild(homeBtn('🧾',isSales?'بيع تاني':'طلب تاني',isSales?'فاتورة جديدة':'رجوع للطلبات',isSales?()=>saleNew():()=>ordersPage(homeBack)));
 dn.appendChild(homeBtn('🏠','الرئيسية','',homeBack));
}

async function collect(back){ if(!can('collect.payment')){permDeny();return;}
 navEnter('collect',()=>collect(back));

 const {data:bals}=await sb.from('pest_v_customer_balance').select('*').order('name');
 shell('المندوب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>تحصيل فلوس من عميل</h2>
 <label>العميل</label>
 <select id="c-c">${(bals||[]).map(c=>`<option value="${c.customer_id}">${esc(c.name)} — متبقي ${fmt(c.balance)}</option>`).join('')}</select>
 <label>الفلوس اللي قبضتها</label>
 <input id="c-a" type="number" min="0" step="0.5" inputmode="decimal" placeholder="المبلغ">
 ${profile.role==='owner'?'<label style="display:flex;align-items:center;gap:8px;font-weight:700;margin-top:6px"><input type="checkbox" id="c-adv" style="width:20px;height:20px"> دفعة مقدمة (أكبر من المستحق)</label>':''}
 <label>طريقة الدفع</label>
 <div class="pays" id="c-pays"><button class="sel" data-v="cash">💵 كاش</button><button data-v="wallet">📱 محفظة</button><button data-v="instapay">🏦 انستاباي</button></div>
 <div id="cm"></div>
 <button class="big go" id="c-s">سجل التحصيل</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('#c-pays button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#c-pays button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');});
 document.getElementById('c-s').onclick=async()=>{
 const amt=+document.getElementById('c-a').value||0;
 if(amt<=0){document.getElementById('cm').innerHTML='<div class="msg err">اكتب المبلغ.</div>';return;}
 const __cid0=document.getElementById('c-c').value;
 const __row0=(bals||[]).find(x=>x.customer_id===__cid0)||{};
 const __due=+((__row0.balance)||0);
 const __advEl=document.getElementById('c-adv');
 const __adv=!!(__advEl&&__advEl.checked);
 if(amt>__due+0.001&&!__adv){
  document.getElementById('cm').innerHTML='<div class="msg err">المبلغ أكبر من المستحق على العميل ('+money(__due)+'). عدّل المبلغ'+(profile.role==='owner'?'، أو علّم «دفعة مقدمة» لو العميل بيدفع زيادة على حسابه.':'')+'.</div>';
  return;
 }
 if(__adv){try{await auditLog('advance_payment',null,{customer:__cid0,customer_name:(__row0.name||''),amount:amt,balance:__due,by:(profile.display_name||'')});}catch(e){}}
 const {error}=await sb.from('pest_payments').insert({customer_id:__cid0,amount:amt,method:document.querySelector('#c-pays .sel').dataset.v,created_by:me.id,note:__adv?'advance':null});
 document.getElementById('cm').innerHTML=error?'<div class="msg err">ما اتسجلش: '+esc(error.message)+'</div>':'<div class="msg ok">اتسجل تحصيل '+money(amt)+' ✅<div style="margin-top:8px"><button id="rcpt" style="background:var(--card);color:var(--g);border:1.5px solid var(--g);border-radius:12px;padding:10px 14px;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer">🧾 إيصال تحصيل</button></div></div>';
 if(!error){document.getElementById('rcpt').onclick=async()=>{
 const cid=document.getElementById('c-c').value;
 const cc=(bals||[]).find(x=>x.customer_id===cid)||{name:'عميل',phone:''};
 const bal2=await custBal(cid);
 renderReceipt(cc,{amount:amt,method:document.querySelector('#c-pays .sel').dataset.v,created_at:new Date().toISOString()},bal2);
 sharePrintRoot(fileSafe(cc.name)+' - '+cairoDay(new Date())+'.pdf','إيصال تحصيل');
 };}
 if(!error){try{const __cid=document.getElementById('c-c').value;const __c=(bals||[]).find(c=>c.customer_id===__cid);const __to=(await roleUids('owner')).concat(await roleUids('storekeeper'));
 await notify(__to,'payment','تحصيل '+money(amt)+' 💰','من '+(__c?__c.name:'عميل')+' · '+money(amt)+' · '+(PAY[document.querySelector('#c-pays .sel').dataset.v]||'كاش')+' · '+(profile.display_name||'مندوب'),null,null);
 }catch(e){console.warn('notify payment',e);}}
 if(!error)document.getElementById('c-a').value='';
 };
}

async function myStock(back){
 navEnter('myStock',()=>myStock(back));
 const [{data:stk},{data:lds},{data:sld},{data:rts}]=await Promise.all([
 sb.from('pest_v_truck_stock').select('*').eq('truck_id',profile.truck_id),
 sb.from('pest_loads').select('product_id,qty').eq('truck_id',profile.truck_id),
 sb.from('pest_invoice_items').select('product_id,qty,pest_invoices!inner(truck_id)').eq('pest_invoices.truck_id',profile.truck_id).eq('pest_invoices.delivered',true),
 sb.from('pest_returns').select('product_id,qty').eq('truck_id',profile.truck_id)]);
 const m={};
 const rec=pid=>m[pid]||(m[pid]={name:'',unit:'',loaded:0,sold:0,ret:0,remain:0});
 (stk||[]).forEach(r=>{const x=rec(r.product_id);x.name=r.name;x.unit=r.unit;x.remain=+r.qty||0;});
 (lds||[]).forEach(r=>{rec(r.product_id).loaded+=+r.qty||0;});
 (sld||[]).forEach(r=>{rec(r.product_id).sold+=+r.qty||0;});
 (rts||[]).forEach(r=>{rec(r.product_id).ret+=+r.qty||0;});
 const list=Object.values(m).filter(x=>x.name&&(x.remain>0||x.loaded>0||x.sold>0)).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 const tq=list.reduce((t,x)=>t+x.remain,0);
 shell('المندوب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>البضاعة اللي معاك</h2>
 <div class="stats" style="margin-bottom:12px">
 <div class="stat"><div class="v">${list.length}</div><div class="l">صنف معاك</div></div>
 <div class="stat"><div class="v">${fmt(tq)}</div><div class="l">إجمالي الباقي</div></div>
 </div>
 ${list.length?`<table><tr><th>الصنف</th><th>الباقي معاك</th></tr>`+list.map(x=>`<tr><td>${esc(x.name)}<div class="cph">استلمت ${fmt(x.loaded)} · اتنزل ${fmt(x.sold)}${x.ret?' · مرتجع '+fmt(x.ret):''}</div></td><td><b>${qtyW(x.remain,x.unit)}</b></td></tr>`).join('')+`</table>`:'<p class="small">فاضية على السيستم.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

async function myToday(back){
 navEnter('myToday',()=>myToday(back));
 const {data:invs}=await sb.from('pest_invoices').select('*, pest_customers(name,phone), pest_trucks(name)').eq('truck_id',profile.truck_id).order('created_at',{ascending:false}).limit(100);
 const today=cairoDay(new Date());
 const list=(invs||[]).filter(i=>cairoDay(new Date(i.created_at))===today);
 const sum=list.filter(i=>!i.canceled).reduce((t,i)=>t+ +i.total,0);
 shell('المندوب',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>فواتير النهاردة (${list.length})</h2>
 <p style="font-weight:800;margin-bottom:10px">إجمالي: ${money(sum)}</p>
 ${list.length?`<table><tr><th>رقم</th><th>العميل</th><th>القيمة</th><th>المدفوع</th><th>الباقي</th><th></th></tr>`+list.map((i,ix)=>{const pd=i.payment_type==='cash'?+i.total:+(i.paid_amount||0),rm=+i.total-pd;return `<tr><td>${i.invoice_no}${i.canceled?'<div class="cph" style="color:var(--redInk);font-weight:800">❌ ملغية</div>':''}</td><td>${esc(i.pest_customers.name)}</td><td><b>${fmt(i.total)}</b></td><td>${fmt(pd)}<div class="cph">${PAY[i.pay_method]||'كاش'}</div></td><td>${rm>0.001?`<b style="color:#c00">${fmt(rm)}</b>`:'✔'}</td><td style="white-space:nowrap"><button class="wab" data-i="${ix}" title="ابعت واتساب" style="font-size:18px;background:none;border:0;cursor:pointer">📲</button><button class="opn2" data-i="${ix}" style="font-size:13px">فتح</button></td></tr>`}).join('')+`</table>`:'<p class="small">لسه مفيش فواتير.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.wab').forEach(b=>b.onclick=async()=>{const i=list[+b.dataset.i];const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').eq('invoice_id',i.id);shareInvoice(i,its);});
 document.querySelectorAll('.opn2').forEach(b=>b.onclick=()=>{const i=list[+b.dataset.i];invoiceDetail(i.id,()=>myToday(back));});
}

/* ---------------- ORDERS ---------------- */
async function ordersPage(back){ if(!can('orders.view')){permDeny();return;}
 navEnter('ordersPage',()=>ordersPage(back));

 const {data:OS}=await sb.rpc('pest_orders_screen',{p_truck:(profile.role==='sales'&&profile.truck_id)?profile.truck_id:null});
 const ords=OS&&OS.ords, dords=OS&&OS.dords;
 const list=ords||[];
 const today=cairoDay(new Date());
 const doneList=(dords||[]).filter(o=>cairoDay(new Date(o.created_at))===today);
 const canEdit=profile.role==='sales'||profile.role==='owner';
 const isSales=profile.role==='sales';
 const pm={};products.forEach(p=>{pm[p.id]=p;});
 const est=o=>(o.pest_order_items||[]).reduce((s,it)=>s+(+(it.unit_price!=null?it.unit_price:(pm[it.product_id]||{}).price)||0)*(+it.qty||0),0);
 const totEst=list.reduce((s,o)=>s+est(o),0);
 const cards=list.length?list.map((o,ix)=>`
 <div class="card ocard">
  <div class="otop"><b>${esc(o.pest_customers.name)}</b><span class="cph">${esc((o.pest_trucks&&o.pest_trucks.name)||'-')} · ${fmtDT(o.created_at)}</span></div>
  <div class="oits">${(o.pest_order_items||[]).map(it=>`<div class="oit"><span>${esc(it.pest_products.name)}${(+it.unit_price>0)?` <span class="cph">· ${fmt(it.unit_price)} ج.م</span>`:''}</span><b>${qtyW(it.qty,it.pest_products.unit)}</b></div>`).join('')}</div>
  ${o.note?`<div class="cph" style="margin-top:6px">ملاحظة: ${esc(o.note)}</div>`:''}
  <div class="ofoot"><span class="cph">تقديري بالأسعار الحالية</span><b>${est(o)>0?money(est(o)):'<span class="cph" style="font-size:14px">من غير سعر</span>'}</b></div>
  <div class="oacts">${isSales?`<button class="big go o-inv" data-i="${ix}">اعمله فاتورة</button>`:''}${canEdit?`<button class="big o-del" data-i="${ix}">إلغاء الطلب</button>`:''}</div>
 </div>`).join(''):'<div class="card emptyc"><b>مفيش طلبات مفتوحة</b><p class="small">أي طلب تسجله من الزرار اللي فوق هيبان هنا لحد ما يتعمله فاتورة.</p></div>';
 const doneCards=doneList.length?doneList.map((o,ix)=>{const iv=o.pest_invoices||{};const pd=iv.payment_type==='cash'?+iv.total:+(iv.paid_amount||0);const rm=+iv.total-pd;
 return `<div class="card ocard">
  <div class="otop"><b>${esc(o.pest_customers.name)}</b><span class="cph">${esc((o.pest_trucks&&o.pest_trucks.name)||'-')} · ${fmtDT(o.created_at)}</span></div>
  <div class="ofoot"><span>فاتورة #${esc(iv.invoice_no||'-')}</span><b>${money(iv.total||0)}</b></div>
  <div class="cph" style="margin-top:2px">${rm>0.001?`<span style="color:var(--red);font-weight:800">باقي ${fmt(rm)}</span>`:'<span style="color:var(--gd);font-weight:800">مدفوعة ✔</span>'}${iv.delivered?'':' · <span style="color:var(--accInk);font-weight:800">⏳ مستنية تسليم</span>'}</div>
  <div class="oacts">${iv.delivered?'':`<button class="big go o-dlv" data-i="${ix}">✅ تسليم</button>`}<button class="big d-inv" data-i="${ix}">📲 واتساب</button></div>
 </div>`}).join(''):'';
 shell('طلبات العملاء',`<button class="back" id="bk">→ رجوع</button>
 <div class="kpis2">
  <div class="kpi hero"><div class="kh"><svg viewBox="0 0 24 24"><path d="M8 4h8l2 3v13H6V7z"/><path d="M9 11h6M9 15h6"/></svg> طلبات مفتوحة</div><div class="kv">${list.length}</div><div class="ks">${list.length?'مستنية فاتورة':'مفيش ولا طلب'}</div></div>
  <div class="kpi"><div class="kh"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h5"/></svg> قيمة الطلبات</div><div class="kv">${totEst>0?money(totEst):'—'}</div><div class="ks">${totEst>0?'تقديري بالأسعار الحالية':'الأسعار لسه مش متحددة'}</div></div>
 </div>
 <button class="big go" id="o-new" style="width:100%;margin:2px 0 12px">+ سجل طلب جديد</button>
 <div class="sec"><b>الطلبات المفتوحة</b></div>
 ${cards}
 ${doneList.length?`<div class="sec"><b>فواتير طلبات النهاردة</b><span class="cph">${doneList.length}</span></div>${doneCards}`:''}
 `);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('o-new').onclick=()=>orderNew(back);
 document.querySelectorAll('.o-inv').forEach(b=>b.onclick=()=>{
 const o=list[+b.dataset.i];
 saleNew({orderId:o.id,custId:o.customer_id,items:(o.pest_order_items||[]).map(it=>({product_id:it.product_id,qty:it.qty}))});
 });
 document.querySelectorAll('.o-del').forEach(b=>b.onclick=async()=>{if(!confirm('تلغي الطلب ده؟'))return;await sb.from('pest_orders').update({status:'canceled'}).eq('id',list[+b.dataset.i].id);ordersPage(back);});
 document.querySelectorAll('.o-dlv').forEach(b=>b.onclick=async()=>{
 const o=doneList[+b.dataset.i];
 b.disabled=true;
 const r=await deliverInvoice(o.invoice_id);
 if(!r.ok){b.disabled=false;alert(r.msg);return;}
 ordersPage(back);
 });
 document.querySelectorAll('.d-inv').forEach(b=>b.onclick=async()=>{
 const o=doneList[+b.dataset.i];
 const {data:inv}=await sb.from('pest_invoices').select('*, pest_customers(name,phone,area), pest_trucks(name)').eq('id',o.invoice_id).single();
 const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').eq('invoice_id',o.invoice_id);
 shareInvoice(inv,its||[]);
 });
}

/* ---------------- المشتريات والموردين ---------------- */
function dueTxt(d){
 const v=+d||0;
 if(Math.abs(v)<0.005)return 'الحساب مظبوط';
 return v>0?('عليك للمورد '+money(v)):('ليه عندك '+money(-v));
}
async function suppliersPage(back){ if(!can('suppliers.view')){permDeny();return;}
 navEnter('suppliersPage',()=>suppliersPage(back));

 const {data}=await sb.from('pest_v_supplier_balance').select('*').order('name');
 const list=data||[];
 const __mn=((await sb.from('pest_suppliers').select('id,is_main')).data||[]).filter(x=>x.is_main).map(x=>x.id);
 const __isOwner=profile&&profile.role==='owner';
 shell('الموردين',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>الموردين</h2>
  <p class="small">اكتب رصيد المورد: إما فلوس عليك له، أو فلوس ليك عنده.</p>
  ${list.length?list.map(s=>`<div class="suprow">
   <div class="sup-h"><b class="sup-n">${esc(s.name)}${__mn.includes(s.supplier_id)?'<span class="sup-tag">رئيسي</span>':''}</b><span class="sup-c">${s.inv_count} فاتورة</span></div>
   <div class="sup-due ${(+s.due||0)>0.001?'neg':'pos'}">${dueTxt(s.due)}</div>
   <div class="sup-acts"><button class="opn2 pri" data-pr="${s.supplier_id}">افتح المورد</button><button class="opn2" data-ed="${s.supplier_id}">تعديل</button>${__isOwner?(__mn.includes(s.supplier_id)?`<button class="opn2" data-mn="0">شيل علامة الرئيسي</button>`:`<button class="opn2" data-mn="${s.supplier_id}">خليه الرئيسي</button>`):''}</div>
  </div>`).join(''):'<p class="small">مفيش موردين لسه.</p>'}
  <button class="big" id="sp-rep" style="margin:6px 0 4px;padding:13px;justify-content:center">تقرير المشتريات</button>
 </div>
 <div class="card">
  <h2>مورد جديد</h2>
  <p class="small">اكتب بيانات المورد ورصيده الافتتاحي لو فيه.</p>
  <div class="fld"><label for="sp-name">اسم المورد</label><input id="sp-name" autocomplete="off"></div>
  <div class="fld"><label for="sp-phone">الموبايل</label><input id="sp-phone" inputmode="tel" autocomplete="off"></div>
  <div class="fld"><label>الرصيد الافتتاحي</label>
   <div class="pays" id="sp-dir"><button type="button" class="sel" data-v="1">عليّا للمورد</button><button type="button" data-v="-1">ليّا عند المورد</button></div>
   <input id="sp-open" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0"></div>
  <div id="sp-m"></div><button class="big go" id="sp-save" style="margin-top:10px">احفظ المورد</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 let DIRV=1;
 document.querySelectorAll('#sp-dir button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#sp-dir button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');DIRV=+b.dataset.v;});
 document.querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>supplierDetail(b.dataset.pr,()=>suppliersPage(back)));
 document.getElementById('sp-rep').onclick=()=>purchasesReport(()=>suppliersPage(back));
 document.querySelectorAll('[data-mn]').forEach(b=>b.onclick=async()=>{const v=b.dataset.mn;const r1=await sb.from('pest_suppliers').update({is_main:false}).eq('is_main',true);if(r1.error){alert(r1.error.message);return;}if(v!=='0'){const r2=await sb.from('pest_suppliers').update({is_main:true}).eq('id',v);if(r2.error){alert(r2.error.message);return;}}suppliersPage(back);});
 let EDIT=null;
 document.querySelectorAll('[data-ed]').forEach(b=>b.onclick=async()=>{const s=list.find(x=>x.supplier_id===b.dataset.ed);if(!s)return;EDIT=s.supplier_id;document.getElementById('sp-name').value=s.name||'';document.getElementById('sp-phone').value=s.phone||'';let obv=0;try{const ob=await sb.from('pest_suppliers').select('opening_balance').eq('id',EDIT).maybeSingle();obv=+((ob.data&&ob.data.opening_balance)||0);}catch(e){}const dv=obv<0?-1:1;DIRV=dv;document.querySelectorAll('#sp-dir button').forEach(x=>x.classList.toggle('sel',+x.dataset.v===dv));document.getElementById('sp-open').value=Math.abs(obv);window.scrollTo(0,0);});
 document.getElementById('sp-save').onclick=async()=>{
  const name=document.getElementById('sp-name').value.trim();
  const m=document.getElementById('sp-m');
  if(!name){m.innerHTML='<div class="msg err">اكتب اسم المورد</div>';return;}
  const body={name,phone:document.getElementById('sp-phone').value.trim(),opening_balance:Math.abs(+document.getElementById('sp-open').value||0)*DIRV};
  const r=EDIT?await sb.from('pest_suppliers').update(body).eq('id',EDIT):await sb.from('pest_suppliers').insert({name:body.name,phone:body.phone,opening_balance:body.opening_balance,created_by:me.id});
  if(r.error){m.innerHTML='<div class="msg err">'+esc(r.error.message)+'</div>';return;}
  suppliersPage(back);
 };
}


function payName(m){return ({cash:'كاش',wallet:'محفظة',instapay:'انستاباي',bank:'تحويل بنكي'})[m]||'كاش';}
function fmtDate(x){try{const d=new Date(x);if(isNaN(d.getTime()))return String(x||'').slice(0,10);const o=__cp(d);return (+o.day)+' '+AR_MONTHS[+o.month-1]+' '+o.year;}catch(e){return String(x||'').slice(0,10);}}
function docCanvas(opt){
 const W=384,pad=14;
 const cv=document.createElement('canvas'),c=cv.getContext('2d');
 const F=(sz,w)=>`${w||700} ${sz}px 'Cairo','PlexArabic',Tahoma,Arial,sans-serif`;
 const L=[];
 L.push({center:true,t:COMPANY,sz:18,w:800,gap:26});
 if(opt.title)L.push({center:true,t:opt.title,sz:13,w:700,gap:22});
 (opt.meta||[]).forEach(m=>L.push({r:m,sz:11,w:500,gap:17}));
 if((opt.meta||[]).length)L.push({dash:true,gap:14});
 (opt.rows||[]).forEach(r=>L.push({r:r[0],l:r[1],sz:r[2]||12,w:r[3]||600,gap:r[4]||21}));
 L.push({dash:true,gap:14});
 (opt.totals||[]).forEach(t=>L.push({r:t,sz:13,w:800,gap:20}));
 if(opt.foot)L.push({center:true,t:opt.foot,sz:11,w:500,gap:24});
 const H=pad*2+L.reduce((a,x)=>a+(x.gap||20),0)+10;
 cv.width=W;cv.height=H;c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#000';
 let y=pad+16;
 L.forEach(x=>{
  if(x.dash){c.setLineDash([3,3]);c.beginPath();c.moveTo(pad,y-7);c.lineTo(W-pad,y-7);c.strokeStyle='#000';c.lineWidth=1;c.stroke();c.setLineDash([]);}
  else if(x.center){c.textAlign='center';c.font=F(x.sz,x.w);c.fillText(x.t,W/2,y);}
  else{if(x.r){c.textAlign='right';c.font=F(x.sz,x.w);c.fillText(x.r,W-pad,y);}if(x.l){c.textAlign='left';c.font=F(x.sz,x.w);c.fillText(x.l,pad,y);}}
  y+=x.gap||20;
 });
 const px=c.getImageData(0,0,W,H).data;let last=H-1;
 for(let yy=H-1;yy>=0;yy--){let ink=false;for(let xx=0;xx<W;xx++){const k=(yy*W+xx)*4;if(px[k]<245){ink=true;break;}}if(ink){last=yy;break;}}
 const out=document.createElement('canvas');out.width=W;out.height=Math.max(40,Math.min(H,Math.ceil(last+pad)));
 out.getContext('2d').drawImage(cv,0,0);return out;
}
function docSheet(cv,hostId){
 const host=document.getElementById(hostId||'doc-host');if(!host)return;
 host.innerHTML='';
 const img=new Image();img.src=cv.toDataURL('image/png');
 img.style.cssText='width:100%;max-width:384px;background:#fff;border:1px solid var(--line);border-radius:10px;margin:0 auto;display:block';
 host.appendChild(img);
 const b=document.createElement('button');b.className='big go';b.style.marginTop='10px';b.textContent='🖨️ اطبع';
 b.onclick=()=>{const b64=cv.toDataURL('image/png').split(',')[1];const url='intent:base64,'+b64+'#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end';try{window.location.href=url;}catch(e){}};
 host.appendChild(b);
}
function purchaseDoc(inv,its){
 const sup=(inv.pest_suppliers&&inv.pest_suppliers.name)||'';
 const rows=(its||[]).map(it=>{const nm=(it.pest_products&&it.pest_products.name)||'صنف';const q=+it.qty||0,cs=+it.unit_cost||0;return [nm,fmt(q)+' × '+fmt(cs)+' = '+fmt(q*cs),12,600,22];});
 const tot=+inv.total||0, paid=+inv.paid||0, rem=Math.max(0,tot-paid);
 const totals=['الإجمالي: '+money(tot),'المدفوع: '+money(paid)];
 if(rem>0.001)totals.push('الباقي على المورد: '+money(rem));
 return docCanvas({title:'فاتورة مشتريات رقم '+inv.inv_no,meta:['المورد: '+sup,((inv.pest_suppliers&&inv.pest_suppliers.phone)?('موبايل: '+inv.pest_suppliers.phone):null),fmtDT(inv.created_at)].filter(Boolean),rows,totals,foot:COMPANY});
}
async function purchaseDetail(invId,back){
 navEnter('purchaseDetail',()=>purchaseDetail(invId, back));
 const [{data:inv},{data:its}]=await Promise.all([
  sb.from('pest_purchase_invoices').select('*, pest_suppliers(name,phone)').eq('id',invId).maybeSingle(),
  sb.from('pest_purchase_items').select('qty,unit_cost,pest_products(name,unit)').eq('invoice_id',invId)]);
 if(!inv){alert('الفاتورة مش موجودة.');return;}
 const items=its||[];
 shell('فاتورة مشتريات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>🧾 فاتورة مشتريات رقم ${esc(inv.inv_no)}</h2>
  <div class="cph">${fmtDT(inv.created_at)} · ${esc((inv.pest_suppliers&&inv.pest_suppliers.name)||'')}</div>
  <table style="width:100%;margin-top:8px"><tr><th style="text-align:right">الصنف</th><th>كمية × سعر</th><th>إجمالي</th></tr>
  ${items.map(it=>`<tr><td style="text-align:right">${esc((it.pest_products&&it.pest_products.name)||'')}</td><td>${qtyS(+it.qty||0)} × ${fmt(+it.unit_cost||0)}</td><td>${money((+it.qty||0)*(+it.unit_cost||0))}</td></tr>`).join('')}
  </table>
  <div class="msg ok" style="font-size:17px">الإجمالي: ${money(inv.total)} · المدفوع: ${money(inv.paid)}${((+inv.total-+inv.paid)>0.001)?(' · الباقي: '+money(+inv.total-+inv.paid)):''}</div>
  <div id="doc-host" style="margin-top:10px"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 docSheet(purchaseDoc(inv,items),'doc-host');
}
async function supplierPaymentNew(sid,back){
 navEnter('supplierPaymentNew',()=>supplierPaymentNew(sid, back));
 const {data:bal}=await sb.from('pest_v_supplier_balance').select('*').eq('supplier_id',sid).maybeSingle();
 const name=(bal&&bal.name)||'مورد';
 shell('دفعة للمورد',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💵 دفعة لـ ${esc(name)}</h2>
  <div class="cph" style="margin-bottom:6px">${dueTxt(bal&&bal.due)}</div>
  <label>المبلغ</label><input id="py-a" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0">
  <label style="margin-top:10px">طريقة الدفع</label>
  <div class="pays" id="py-m"><button type="button" class="sel" data-v="cash">💵 كاش</button><button type="button" data-v="wallet">📱 محفظة</button><button type="button" data-v="instapay">🏦 انستاباي</button><button type="button" data-v="bank">🏛️ تحويل</button></div>
  <div id="py-msg"></div>
  <button class="big go" id="py-s" style="margin-top:12px">احفظ الدفعة</button>
  <p class="small" style="margin-top:8px">الدفعة بتنزل من اللي عليك للمورد.</p>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 let MV='cash';
 document.querySelectorAll('#py-m button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#py-m button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');MV=b.dataset.v;});
 document.getElementById('py-s').onclick=async()=>{
  const amt=+document.getElementById('py-a').value;
  const m=document.getElementById('py-msg');
  if(!(amt>0)){m.innerHTML='<div class="msg err">اكتب مبلغ أكبر من صفر</div>';return;}
  const bt=document.getElementById('py-s');bt.disabled=true;
  const {error}=await sb.from('pest_supplier_payments').insert({supplier_id:sid,amount:amt,method:MV,created_by:me.id});
  bt.disabled=false;
  if(error){m.innerHTML='<div class="msg err">'+esc(error.message)+'</div>';return;}
  m.innerHTML='<div class="msg ok">اتسجلت الدفعة ✔</div>';
  setTimeout(()=>{if(back)navBack();},700);
 };
}
async function supplierStatement(sid,back){
 navEnter('supplierStatement',()=>supplierStatement(sid, back));
 const [{data:sup},{data:invs},{data:pms}]=await Promise.all([
  sb.from('pest_suppliers').select('id,name,phone,opening_balance').eq('id',sid).maybeSingle(),
  sb.from('pest_purchase_invoices').select('inv_no,total,paid,payment_type,created_at').eq('supplier_id',sid).limit(500),
  sb.from('pest_supplier_payments').select('amount,method,created_at').eq('supplier_id',sid).limit(500)]);
 const name=(sup&&sup.name)||'مورد';
 const evs=[{d:null,t:'رصيد افتتاحي',amt:+((sup&&sup.opening_balance)||0)}];
 (invs||[]).forEach(v=>{const tot=+v.total||0;const paid=v.payment_type==='cash'?tot:(+v.paid||0);
  evs.push({d:v.created_at,t:'فاتورة مشتريات '+v.inv_no,amt:tot});
  if(paid>0.001)evs.push({d:v.created_at,t:'مدفوع مع الفاتورة '+v.inv_no,amt:-paid});});
 (pms||[]).forEach(p=>evs.push({d:p.created_at,t:'دفعة للمورد ('+payName(p.method)+')',amt:-(+p.amount||0)}));
 evs.sort((a,b)=>{if(!a.d)return -1;if(!b.d)return 1;return new Date(a.d)-new Date(b.d);});
 let run=0;evs.forEach(e=>{run+=e.amt;e.bal=run;});
 const rows=evs.map(e=>[(e.d?fmtDate(e.d)+' · ':'')+e.t,(e.amt>=0?'+':'−')+money(Math.abs(e.amt)),11,600,20]);
 const doc=docCanvas({title:'كشف حساب مورد',meta:['المورد: '+name,((sup&&sup.phone)?('موبايل: '+sup.phone):null),'حتى '+fmtDate(new Date())].filter(Boolean),rows,totals:[dueTxt(run)],foot:COMPANY});
 shell('كشف حساب المورد',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📄 كشف حساب ${esc(name)}</h2>
  <div class="msg ok" style="font-size:18px;font-weight:800">${dueTxt(run)}</div>
  ${evs.length>1?`<div style="margin-top:10px">${evs.map(e=>`<div class="item" style="text-align:right"><div style="display:flex;justify-content:space-between;gap:8px"><span>${esc(e.t)}</span><b style="color:${e.amt>=0?'#c00':'#0a7a4a'}">${e.amt>=0?'+':'−'}${money(Math.abs(e.amt))}</b></div><div class="cph">${e.d?fmtDate(e.d):''} · الرصيد بعدها: ${dueTxt(e.bal)}</div></div>`).join('')}</div>`:'<p class="small">مفيش حركات لسه.</p>'}
  <div id="doc-host" style="margin-top:12px"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 docSheet(doc,'doc-host');
}
async function supplierDetail(sid,back){
 navEnter('supplierDetail',()=>supplierDetail(sid, back));
 const [{data:bal},{data:pur},{data:pays}]=await Promise.all([
  sb.from('pest_v_supplier_balance').select('*').eq('supplier_id',sid).maybeSingle(),
  sb.from('pest_purchase_invoices').select('id,inv_no,total,paid,payment_type,created_at').eq('supplier_id',sid).order('created_at',{ascending:false}).limit(500),
  sb.from('pest_supplier_payments').select('id,amount,method,created_at').eq('supplier_id',sid).order('created_at',{ascending:false}).limit(200)]);
 const name=(bal&&bal.name)||'مورد', due=+(bal&&bal.due)||0;
 const invs=pur||[], pms=pays||[];
 const byMon={};let tot=0;
 invs.forEach(v=>{tot+=(+v.total||0);const k=String(v.created_at).slice(0,7);byMon[k]=(byMon[k]||0)+(+v.total||0);});
 const again=()=>supplierDetail(sid,back);
 shell('المورد',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>🏭 ${esc(name)}</h2>
  <div class="msg" style="font-size:18px;font-weight:800;text-align:right;background:var(--gl);border:1.5px solid var(--g);color:var(--ink)">${dueTxt(due)}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
   <button class="big" id="sd-new" style="padding:14px;font-size:15px;justify-content:center">🧾 فاتورة مشتريات</button>
   <button class="big" id="sd-pay" style="padding:14px;font-size:15px;justify-content:center">💵 دفعة للمورد</button>
   <button class="big" id="sd-price" style="padding:14px;font-size:15px;justify-content:center">📦 أصنافه وأسعاره</button>
   <button class="big" id="sd-st" style="padding:14px;font-size:15px;justify-content:center">📄 كشف الحساب</button>
  </div>
 </div>
 <div class="card"><h2>🧾 فواتير المشتريات (${invs.length})</h2>
  ${invs.length?invs.map(v=>`<div class="item" data-inv="${v.id}" style="text-align:right;cursor:pointer"><div style="display:flex;justify-content:space-between;gap:8px"><b>فاتورة ${esc(v.inv_no)}</b><b>${money(v.total)}</b></div><div class="cph">${fmtDate(v.created_at)} · ${v.payment_type==='cash'?'كاش':'آجل'}${((+v.total-+v.paid)>0.001)?(' · باقي '+money(+v.total-+v.paid)):''}</div></div>`).join(''):'<p class="small">مفيش فواتير لسه.</p>'}
 </div>
 <div class="card"><h2>📊 مشتريات المورد</h2>
  <div class="msg ok" style="font-size:17px">إجمالي المشتريات منه: ${money(tot)}</div>
  ${Object.keys(byMon).length?Object.entries(byMon).sort().reverse().map(([k,v])=>`<div class="item" style="display:flex;justify-content:space-between;text-align:right"><span>${esc(k)}</span><b>${money(v)}</b></div>`).join(''):'<p class="small">—</p>'}
 </div>
 <div class="card"><h2>💵 الدفعات (${pms.length})</h2>
  ${pms.length?pms.map(p=>`<div class="item" style="text-align:right"><div style="display:flex;justify-content:space-between;gap:8px"><b>${money(p.amount)}</b><span class="cph">${fmtDate(p.created_at)} · ${payName(p.method)}</span></div></div>`).join(''):'<p class="small">مفيش دفعات لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('sd-new').onclick=()=>purchaseNew(again,sid);
 document.getElementById('sd-pay').onclick=()=>supplierPaymentNew(sid,again);
 document.getElementById('sd-price').onclick=()=>supplierPrices(sid,again);
 document.getElementById('sd-st').onclick=()=>supplierStatement(sid,again);
 document.querySelectorAll('[data-inv]').forEach(b=>b.onclick=()=>purchaseDetail(b.dataset.inv,again));
}

async function supplierPrices(sid,back){
 navEnter('supplierPrices',()=>supplierPrices(sid, back));
 const [{data:sup},{data:rows},{data:pr}]=await Promise.all([
  sb.from('pest_suppliers').select('id,name,phone').eq('id',sid).maybeSingle(),
  sb.from('pest_supplier_prices').select('id,product_id,price,pest_products(name,unit,price)').eq('supplier_id',sid),
  sb.from('pest_products').select('id,name,unit,price').eq('active',true).order('name')]);
 const list=(rows||[]).slice().sort((a,b)=>((a.pest_products&&a.pest_products.name)||'').localeCompare(((b.pest_products&&b.pest_products.name)||''),'ar'));
 const prods=pr||[];
 shell('أصناف المورد',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>🏭 ${esc((sup&&sup.name)||'مورد')}</h2>
  <p class="small">أسعار الشراء من المورد ده. لما تختار المورد في فاتورة مشتريات، السعر بيتحط لوحده.</p>
  <div id="sd-m"></div>
  ${list.length?list.map(r=>`<div class="item" style="display:flex;gap:8px;align-items:center"><div style="flex:1;text-align:right"><b>${esc((r.pest_products&&r.pest_products.name)||'—')}</b><div class="cph">بيع ${fmt((r.pest_products&&r.pest_products.price)||0)} ج.م</div></div><input class="sd-p" data-id="${r.id}" type="number" min="0" step="0.25" inputmode="decimal" value="${+r.price||0}" style="width:100px;display:inline-block"><button class="mini sd-sv" data-id="${r.id}">حفظ</button><button class="mini sd-del" data-id="${r.id}" style="color:#c00">✕</button></div>`).join(''):'<p class="small">مفيش أصناف مسجلة للمورد ده لسه.</p>'}
  <div style="margin-top:14px"><label>ضيف صنف للمورد</label><input type="hidden" id="sd-np"><div id="sd-pk"></div>
  <label style="margin-top:8px">سعر الشراء من المورد</label><input id="sd-npv" type="number" min="0" step="0.25" inputmode="decimal" placeholder="0">
  <button class="big" id="sd-add" style="margin-top:10px">+ أضف الصنف</button></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const m=()=>document.getElementById('sd-m');
 document.querySelectorAll('.sd-sv').forEach(b=>b.onclick=async()=>{
  const inp=document.querySelector('.sd-p[data-id="'+b.dataset.id+'"]');
  const v=+inp.value;
  if(!(v>=0)){m().innerHTML='<div class="msg err">اكتب سعر صحيح</div>';return;}
  const {error}=await sb.from('pest_supplier_prices').update({price:v,updated_at:new Date().toISOString()}).eq('id',b.dataset.id);
  m().innerHTML=error?'<div class="msg err">'+esc(error.message)+'</div>':'<div class="msg ok">اتحفظ السعر ✔</div>';
 });
 document.querySelectorAll('.sd-del').forEach(b=>b.onclick=async()=>{
  const {error}=await sb.from('pest_supplier_prices').delete().eq('id',b.dataset.id);
  if(error){m().innerHTML='<div class="msg err">'+esc(error.message)+'</div>';return;}
  supplierPrices(sid,back);
 });
 const np=document.getElementById('sd-np');
 const popts=prods.filter(p=>!list.some(r=>r.product_id===p.id)).map(p=>({v:p.id,label:p.name,sub:'بيع '+fmt(p.price)}));
 document.getElementById('sd-pk').appendChild(picker(np,popts,()=>{},'اختار الصنف'));
 document.getElementById('sd-add').onclick=async()=>{
  if(!np.value){m().innerHTML='<div class="msg err">اختار الصنف</div>';return;}
  const v=+document.getElementById('sd-npv').value;
  if(!(v>=0)){m().innerHTML='<div class="msg err">اكتب سعر الشراء</div>';return;}
  const {error}=await sb.from('pest_supplier_prices').upsert({supplier_id:sid,product_id:np.value,price:v,updated_at:new Date().toISOString(),created_by:me.id},{onConflict:'supplier_id,product_id'});
  if(error){m().innerHTML='<div class="msg err">'+esc(error.message)+'</div>';return;}
  supplierPrices(sid,back);
 };
}

async function purchaseNew(back,presetSup){
 navEnter('purchaseNew',()=>purchaseNew(back, presetSup));
 const {data:sup}=await sb.from('pest_suppliers').select('id,name').eq('active',true).order('name');
 const sups=sup||[];
 shell('فاتورة مشتريات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>🧾 فاتورة مشتريات</h2>
  <label>المورد</label><input type="hidden" id="p-sup"><div id="p-sup-host"></div>
  <label style="margin-top:12px">الأصناف</label><div id="p-items"></div>
  <button class="big" id="p-add" style="padding:12px;font-size:15px;justify-content:center">+ صنف</button>
  <label style="margin-top:12px">طريقة الدفع</label>
  <div class="pays" id="p-pays"><button class="sel" data-v="cash">💵 كاش</button><button data-v="credit">📝 آجل على المورد</button></div>
  <label>المدفوع دلوقتي</label><input id="p-paid" type="number" step="0.5" inputmode="decimal" placeholder="0">
  <div class="msg ok" id="p-total" style="font-size:20px">الإجمالي: 0 ج.م</div>
  <div id="p-m"></div>
  <button class="big go" id="p-save">احفظ الفاتورة وزوّد المخزن</button>
  <p class="small">المشتريات بتنزل المخزن الرئيسي، والتحميل على العربية خطوة لوحده من شاشة المخزن.</p>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const host=document.getElementById('p-sup-host'), hid=document.getElementById('p-sup');
 if(sups.length)hid.value=sups[0].id;
 const opts=sups.map(s=>({v:s.id,label:s.name,sub:s.phone||''}));
 const itemsEl=document.getElementById('p-items'), paidIn=document.getElementById('p-paid');
 const calc=()=>{let t=0;itemsEl.querySelectorAll('.pi').forEach(d=>{t+=(+d.querySelector('.q').value||0)*(+d.querySelector('.c').value||0);});document.getElementById('p-total').textContent='الإجمالي: '+money(t);return t;};
 let SP={};
 const loadSP=async sid=>{SP={};if(!sid)return;try{const {data}=await sb.from('pest_supplier_prices').select('product_id,price').eq('supplier_id',sid);(data||[]).forEach(r=>{SP[r.product_id]=+r.price;});}catch(e){}};
 const fillCosts=()=>{itemsEl.querySelectorAll('.pi').forEach(d=>{const c=d.querySelector('.c');if(!(+c.value>0)||c.dataset.auto==='1'){const v=SP[d.querySelector('.pd').value];if(v!=null){c.value=v;c.dataset.auto='1';}}});calc();};
 const popts=products.map(p=>({v:p.id,label:p.name,sub:'بيع '+fmt(p.price)}));
 const addLine=()=>{
  const d=document.createElement('div');d.className='pi item';
  d.innerHTML=`<div style="display:flex;gap:8px;align-items:center"><input type="hidden" class="pd"><div class="pk-host" style="flex:1"></div><button class="del">مسح ✕</button></div>
  <div style="display:flex;gap:8px;margin-top:8px"><div style="flex:1"><span class="small">الكمية</span><input class="q" type="number" min="0" step="1" value="1" inputmode="decimal"></div>
  <div style="flex:1"><span class="small">سعر الشراء</span><input class="c" type="number" min="0" step="0.25" inputmode="decimal" placeholder="0"></div></div>
  <div style="margin-top:8px"><span class="small">تاريخ الانتهاء (اختياري)</span><input class="e" type="date"></div>`;
  const pd=d.querySelector('.pd');
  const pk=picker(pd,popts,()=>{const v=SP[pd.value];const c=d.querySelector('.c');if(v!=null&&(!(+c.value>0)||c.dataset.auto==='1')){c.value=v;c.dataset.auto='1';}calc();},'اختار الصنف','product');
  if(popts.length)pd.value=popts[0].v;
  d.querySelector('.pk-host').appendChild(pk);pk.refresh();
  d.querySelector('.q').oninput=calc;d.querySelector('.c').oninput=()=>{d.querySelector('.c').dataset.auto='0';calc();};
  d.querySelector('.del').onclick=()=>{d.remove();calc();};
  itemsEl.appendChild(d);calc();
 };
 document.getElementById('p-add').onclick=addLine;
 addLine();
 const pkSup=picker(hid,opts,async o=>{await loadSP(o.v);fillCosts();},'اختار المورد','supplier');
 host.appendChild(pkSup);
 if(presetSup){hid.value=presetSup;pkSup.refresh();loadSP(presetSup).then(fillCosts);}
 else if(opts.length){hid.value=opts[0].v;loadSP(opts[0].v).then(fillCosts);}
 let PAYV='cash';
 document.querySelectorAll('#p-pays button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#p-pays button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');PAYV=b.dataset.v;});
 document.getElementById('p-save').onclick=async()=>{
  const m=document.getElementById('p-m');m.innerHTML='';
  const lines=[...itemsEl.querySelectorAll('.pi')].map(d=>({pid:d.querySelector('.pd').value,qty:+d.querySelector('.q').value||0,cost:+d.querySelector('.c').value||0,e:(d.querySelector('.e')&&d.querySelector('.e').value)||null})).filter(l=>l.pid&&l.qty>0&&l.cost>=0);
  if(!hid.value){m.innerHTML='<div class="msg err">اختار المورد الأول</div>';return;}
  if(!lines.length){m.innerHTML='<div class="msg err">ضيف صنف بكمية وسعر شراء</div>';return;}
  const total=lines.reduce((s,l)=>s+l.qty*l.cost,0);
  const paid=+paidIn.value||0;
  const ins=await sb.from('pest_purchase_invoices').insert({supplier_id:hid.value,total,paid,payment_type:PAYV,created_by:me.id}).select().single();
  if(ins.error){m.innerHTML='<div class="msg err">'+esc(ins.error.message)+'</div>';return;}
  const inv=ins.data;
  const it=await sb.from('pest_purchase_items').insert(lines.map((l,i)=>({invoice_id:inv.id,product_id:l.pid,qty:l.qty,unit_cost:l.cost,line_no:i+1})));
  if(it.error){m.innerHTML='<div class="msg err">'+esc(it.error.message)+'</div>';return;}
  const warns=[];
  for(const l of lines){
   const ws=await sb.from('pest_v_warehouse_stock').select('qty').eq('product_id',l.pid).maybeSingle();
   const oldQ=+(ws&&ws.data&&ws.data.qty||0);
   const pr=await sb.from('pest_products').select('price,name').eq('id',l.pid).single();
   const cst=await sb.from('pest_product_costs').select('avg_cost').eq('product_id',l.pid).maybeSingle();
   const oldA=+(cst&&cst.data&&cst.data.avg_cost||0);
   const newA=(oldQ>0&&oldA>0)?((oldQ*oldA)+(l.qty*l.cost))/(oldQ+l.qty):l.cost;
   await sb.from('pest_product_costs').upsert({product_id:l.pid,avg_cost:Math.round(newA*1000)/1000,updated_at:new Date().toISOString()},{onConflict:'product_id'});
   if(pr.data&&l.cost>+pr.data.price+0.001)warns.push(pr.data.name+' — شراء '+fmt(l.cost)+' · بيع '+fmt(pr.data.price));
   const wi=await sb.from('pest_warehouse_in').insert({product_id:l.pid,qty:l.qty,supplier_id:hid.value,note:'فاتورة مشتريات رقم '+inv.inv_no});
   if(wi.error){m.innerHTML='<div class="msg err">'+esc(wi.error.message)+'</div>';return;}
   try{await sb.rpc('pest_batch_receive',{p_product:l.pid,p_supplier:hid.value,p_qty:l.qty,p_cost:l.cost,p_expiry:l.e||null,p_source:'purchase',p_source_id:inv.id,p_by:me.id});}catch(e){}
  }
  let __spErr=false;try{const __last={};lines.forEach(l=>{__last[l.pid]=l.cost;});const __rows=Object.keys(__last).map(pid=>({supplier_id:hid.value,product_id:pid,price:__last[pid],updated_at:new Date().toISOString(),created_by:me.id}));const __u=await sb.from('pest_supplier_prices').upsert(__rows,{onConflict:'supplier_id,product_id'});if(__u.error)__spErr=true;}catch(e){__spErr=true;}
  m.innerHTML='<div class="msg ok">اتحفظت الفاتورة رقم '+inv.inv_no+' ونزلت المخزن ✔'+(__spErr?'<br><small>سعر المورد في قايمة أسعاره ما اتحدثش، عدّله من أصناف المورد.</small>':'')+'</div>'+(presetSup?'<button class="big" id="p-back" style="margin-top:8px;padding:12px;justify-content:center">→ رجوع للمورد</button>':'')+(warns.length?'<div class="msg err" style="text-align:right"><b>تنبيه: سعر الشراء أعلى من سعر البيع</b><br>'+warns.map(w=>esc(w)).join('<br>')+'</div>':'');
  const pb=document.getElementById('p-back');if(pb&&back)pb.onclick=()=>navBack();
 };
}

async function profitReport(back){
 navEnter('profitReport',()=>profitReport(back));
 const {data:rows}=await sb.from('pest_invoice_items').select('id,qty,unit_price,product_id,pest_products(name,unit,pack_qty),pest_invoices!inner(delivered,canceled)').eq('pest_invoices.delivered',true).eq('pest_invoices.canceled',false).limit(3000);
 const {data:__pc}=await sb.from('pest_invoice_item_costs').select('item_id,cost_price').limit(10000);
 const __pcm={};(__pc||[]).forEach(c=>{__pcm[c.item_id]=+c.cost_price||0;});
 const agg={};
 (rows||[]).forEach(r=>{const k=r.product_id;const nm=(r.pest_products&&r.pest_products.name)||'—';const a=agg[k]=agg[k]||{name:nm,qty:0,sale:0,cost:0,known:true};a.qty+=+r.qty||0;a.sale+=(+r.qty||0)*(+r.unit_price||0);a.cost+=(+r.qty||0)*(__pcm[r.id]||0);if(!((__pcm[r.id]||0)>0))a.known=false;});
 const list=Object.values(agg).map(a=>({...a,profit:a.sale-a.cost})).sort((x,y)=>y.profit-x.profit);
 const tot=list.reduce((s,a)=>s+a.profit,0);
 shell('أرباح الأصناف',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💹 أرباح الأصناف</h2>
  <p class="small">الربح = سعر البيع − متوسط التكلفة وقت البيع. الشاشة دي للمالك بس.</p>
  <div class="msg ok" style="font-size:18px">إجمالي الربح: ${money(tot)}</div>
  ${list.length?list.map(a=>`<div class="item" style="text-align:right"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(a.name)}</b><b style="color:${a.profit>=0?'#0a7a4a':'#c00'}">${money(a.profit)}</b></div><div class="cph">${qtyS(a.qty)} وحدة · بيع ${money(a.sale)} · تكلفة ${money(a.cost)}${a.known?'':' · التكلفة غير معروفة'}</div></div>`).join(''):'<p class="small">مفيش مبيعات لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

async function purchasesReport(back){
 navEnter('purchasesReport',()=>purchasesReport(back));
 const {data}=await sb.from('pest_purchase_invoices').select('total,paid,payment_type,created_at,pest_suppliers(name)').order('created_at',{ascending:false}).limit(500);
 const rows=data||[];
 const bySup={},byMon={};
 rows.forEach(r=>{const n=(r.pest_suppliers&&r.pest_suppliers.name)||'—';bySup[n]=(bySup[n]||0)+(+r.total||0);const m=String(r.created_at).slice(0,7);byMon[m]=(byMon[m]||0)+(+r.total||0);});
 const all=rows.reduce((s,r)=>s+(+r.total||0),0);
 shell('تقرير المشتريات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📊 المشتريات</h2>
  <div class="msg ok" style="font-size:18px">إجمالي المشتريات: ${money(all)}</div>
  <h2 style="margin-top:12px">لكل مورد</h2>
  ${Object.keys(bySup).length?Object.entries(bySup).map(([k,v])=>`<div class="item" style="display:flex;justify-content:space-between;text-align:right"><span>${esc(k)}</span><b>${money(v)}</b></div>`).join(''):'<p class="small">مفيش مشتريات لسه.</p>'}
  <h2 style="margin-top:12px">لكل شهر</h2>
  ${Object.keys(byMon).length?Object.entries(byMon).map(([k,v])=>`<div class="item" style="display:flex;justify-content:space-between;text-align:right"><span>${esc(monthName(k))}</span><b>${money(v)}</b></div>`).join(''):'<p class="small">—</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

function orderNew(back){
 navEnter('orderNew',()=>orderNew(back));
 shell('طلب جديد',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>طلب جديد من عميل</h2>
 <div class="sale-cols">
 <div class="sale-cust">
 <label>العميل</label>
 <input type="hidden" id="o-cust"><div id="o-cust-host"></div>
 ${profile.truck_id?'':`<label style="margin-top:10px">العربية اللي هتخدمه</label><select id="o-truck">${trucks.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>`}
 </div>
 <div class="sale-items">
 <label style="margin-top:14px">الأصناف المطلوبة</label>
 <div id="o-items"></div>
 <button class="big" id="o-add" style="padding:12px;font-size:15px;justify-content:center">+ صنف تاني</button>
 </div>
 <div class="sale-pay">
 <label>ملاحظة (اختياري)</label><input id="o-note" placeholder="مثال: يتسلم بدري">
 <label style="margin-top:14px">طريقة الدفع</label>
 <div class="pays" id="o-pays"><button class="sel" data-v="cash">💵 كاش</button><button data-v="wallet">📱 محفظة</button><button data-v="instapay">🏦 انستاباي</button></div>
 <label>المدفوع دلوقتي (والباقي آجل)</label>
 <input id="o-paid" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0">
 <button class="back" id="o-paid-all" style="width:100%;margin:8px 0 0">💵 اتدفع كله</button>
 <div class="msg ok" id="o-total" style="font-size:19px">الإجمالي: 0 ج.م</div>
 <div class="msg err" id="o-remain" style="display:none"></div>
 <div id="om"></div>
 <button class="big go" id="o-save">احفظ الطلب وطلّع الفاتورة</button>
 </div>
 </div>
 <p class="small" style="margin-top:10px">أول ما تحفظ، الفاتورة بتطلع على طول بأسعار النهاردة والطلب بيتقفل. سيب المدفوع صفر لو العميل لسه ما دفعش. عميل جديد؟ ضيفه الأول من شاشة بيع جديد.</p>
 </div>`);
 document.getElementById('bk').onclick=()=>ordersPage(back);
 const oItems=document.getElementById('o-items');
 const custHidden=document.getElementById('o-cust');
 const copts=customers.map(c=>({v:c.id,label:c.name,sub:c.phone||''}));
 if(copts.length)custHidden.value=copts[0].v;
 document.getElementById('o-cust-host').appendChild(picker(custHidden,copts,null,'اختار العميل','customer'));
 const paidIn=document.getElementById('o-paid');
 const oTotal=()=>{
 let t=0;
 oItems.querySelectorAll('.item').forEach(d=>{
 const pid=d.querySelector('.pd').value;
 const q=+d.querySelector('.q').value||0;
 const p=+((products.find(x=>x.id===pid)||{}).price||0);
 t+=q*p;
 });
 return t;
 };
 const oCalc=()=>{
 const t=oTotal();
 document.getElementById('o-total').textContent='الإجمالي: '+money(t);
 const paid=+paidIn.value||0;
 const el=document.getElementById('o-remain');
 if(paid>t+0.001){el.style.display='block';el.textContent='المدفوع أكتر من الإجمالي.';}
 else if(t-paid>0.001){el.style.display='block';el.textContent='الباقي آجل على العميل: '+money(t-paid);}
 else el.style.display='none';
 };
 function oAdd(){
 const d=document.createElement('div'); d.className='item';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
 <input type="hidden" class="pd"><div class="pk-host" style="flex:1"></div>
 <button class="del">مسح ✕</button></div>
 <div class="qty" style="margin-top:10px"><button type="button" class="mn">−</button><input class="q" type="number" min="1" step="1" value="1" inputmode="decimal"><button type="button" class="pl">+</button></div>`;
 const pd=d.querySelector('.pd'), q=d.querySelector('.q');
 const opts=products.map(p=>({v:p.id,label:p.name,sub:fmt(p.price)}));
 if(opts.length)pd.value=opts[0].v;
 d.querySelector('.pk-host').appendChild(picker(pd,opts,()=>oCalc(),'اختار الصنف','product'));
 d.querySelector('.mn').onclick=()=>{q.value=Math.max(1,(+q.value||1)-1);oCalc();};
 d.querySelector('.pl').onclick=()=>{q.value=(+q.value||0)+1;oCalc();};
 q.oninput=oCalc;
 d.querySelector('.del').onclick=()=>{d.remove();oCalc();};
 oItems.appendChild(d); oCalc();
 }
 document.getElementById('o-add').onclick=oAdd; oAdd();
 document.querySelectorAll('#o-pays button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#o-pays button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');});
 paidIn.addEventListener('input',oCalc);
 document.getElementById('o-paid-all').onclick=()=>{paidIn.value=oTotal()||'';oCalc();};
 document.getElementById('o-save').onclick=async()=>{
 const cid=custHidden.value;
 const om=document.getElementById('om');
 if(!cid){om.innerHTML='<div class="msg err">اختار العميل.</div>';return;}
 const rows=[...oItems.querySelectorAll('.item')].map(d=>{
 const pid=d.querySelector('.pd').value;
 return {product_id:pid,qty:+d.querySelector('.q').value||0,unit_price:+((products.find(p=>p.id===pid)||{}).price||0)};
 }).filter(r=>r.product_id);
 if(!rows.length||rows.some(r=>r.qty<=0)){om.innerHTML='<div class="msg err">راجع الكميات.</div>';return;}
 const total=rows.reduce((t,r)=>t+r.qty*r.unit_price,0);
 if(total<=0){om.innerHTML='<div class="msg err">الأصناف دي ملهاش سعر مسجل. ظبط السعر الأول.</div>';return;}
 let paid=+paidIn.value||0; if(paid<0)paid=0;
 if(paid>total+0.001){om.innerHTML='<div class="msg err">المدفوع أكتر من الإجمالي.</div>';return;}
 const pmethod=document.querySelector('#o-pays .sel').dataset.v;
 const ptype=paid>=total?'cash':'credit';
 const tid=profile.truck_id||(document.getElementById('o-truck')?document.getElementById('o-truck').value:null);
 if(!tid){om.innerHTML='<div class="msg err">اختار العربية.</div>';return;}
 document.getElementById('o-save').disabled=true;
 const {data:ord,error:e1}=await sb.from('pest_orders').insert({customer_id:cid,truck_id:tid,note:document.getElementById('o-note').value.trim()||null,created_by:me.id}).select().single();
 if(e1){om.innerHTML='<div class="msg err">الطلب ما اتسجلش: '+esc(e1.message)+'</div>';document.getElementById('o-save').disabled=false;return;}
 const {error:e2}=await sb.from('pest_order_items').insert(rows.map(r=>({product_id:r.product_id,qty:r.qty,order_id:ord.id,unit_price:+r.unit_price||+((products.find(p=>p.id===r.product_id)||{}).price)||0})));
 if(e2){om.innerHTML='<div class="msg err">الطلب اتسجل بدون أصناف. افتحه من قايمة الطلبات.</div>';document.getElementById('o-save').disabled=false;return;}
 const prevBal=await custBal(cid);
 const {data:inv,error:e3}=await sb.from('pest_invoices').insert({truck_id:tid,customer_id:cid,payment_type:ptype,pay_method:pmethod,paid_amount:paid,total,created_by:me.id,delivered:false,prev_balance:prevBal}).select().single();
 if(e3){om.innerHTML='<div class="msg err">الطلب اتسجل بس الفاتورة ما اتعملتش ('+esc(e3.message)+'). اعملها من قايمة الطلبات بزرار 🧾.</div>';document.getElementById('o-save').disabled=false;return;}
 const {data:__its4,error:e4}=await sb.from('pest_invoice_items').insert(rows.map(r=>({...r,invoice_id:inv.id}))).select('id,product_id,qty');
 if(!e4&&__its4){try{for(const __i of __its4){const {data:__c}=await sb.rpc('pest_batch_sell',{p_truck:inv.truck_id,p_product:__i.product_id,p_qty:__i.qty,p_ref:__i.id,p_by:me.id});}}catch(e){}}
 if(ptype==='credit'&&paid>0)await sb.from('pest_payments').insert({customer_id:cid,amount:paid,method:pmethod,created_by:me.id,invoice_id:inv.id});
 await sb.from('pest_orders').update({status:'done',invoice_id:inv.id}).eq('id',ord.id);
 try{const __u=(await roleUids('owner')).concat(await roleUids('storekeeper'));await notify(__u,'order_new','طلب عميل جديد 📝',(profile.display_name||'')+' · الإجمالي '+money(total),inv.id,null);}catch(e){}
 document.getElementById('o-save').disabled=false;
 if(e4){om.innerHTML='<div class="msg err">الفاتورة اتسجلت بدون أصناف، كلم الإدارة.</div>';return;}
 saleDone(inv.id,back);
 };
}

/* ---------------- STOREKEEPER ---------------- */
async function storeHome(){
 navEnter('storeHome',()=>storeHome());
 const nTasks=await openTaskCount();
 const nNotes=await openNoteCount();
 mountHome('المخزن',[
 ...(trucks.length?[homeBtn('🚚','تحميل عربية','بضاعة من المخزن لعربية',()=>moveStock('load',storeHome),true)]:[homeBtn('🚚','تحميل عربية','اطلع بضاعة من المخزن لعربية',()=>moveStock('load',storeHome),true)]),
 homeBtn('🏭','الموردين','فواتير المشتريات والدفعات وكشف الحساب',()=>suppliersPage(storeHome),true),
 homeBtn('📦','المخزن','التوريد والنواقص والصلاحية والمرتجع',()=>groupPage('المخزن','كل حاجة عن بضاعة المخزن',[
  {ic:'⬇️',label:'توريد للمخزن',fn:()=>moveStock('win',storeHome)},
  {ic:'↩️',label:'مرتجع صنف واحد',fn:()=>moveStock('ret',storeHome)},
  {ic:'➕',label:'إضافة منتج',fn:()=>addProd(storeHome)},
  {ic:'🆕',label:'صنف جديد (فورم سريع)',fn:()=>openNewProduct({from:'store',onSaved:()=>{}})},
  {ic:'📥',label:'استيراد أصناف من ملف',fn:()=>importProducts(storeHome)},
  {ic:'📊',label:'الأرصدة',fn:()=>storeStocks(storeHome)},
  {ic:'🚚',label:'حركة العربيات',fn:()=>trucksDash(storeHome)},
  {ic:'📝',label:'طلبات العملاء',fn:()=>ordersPage(storeHome)},
  {ic:'📁',label:'الفواتير',fn:()=>invoicesByDay(storeHome)},
  {ic:'📉',label:'نواقص المخزن',fn:()=>lowStock(storeHome)},
  {ic:'📦',label:'رصّات الصنف',fn:()=>batchList(storeHome)},
  {ic:'⏳',label:'صلاحية قريبة',fn:()=>expirySoon(storeHome)},
  {ic:'↩️',label:'المرتجع المتوقع',fn:()=>expectedReturns(storeHome)}],storeHome)),
 homeBtn('💵','الكاش','استلام كاش العربيات والمرتب',()=>groupPage('الكاش','فلوس العربيات ومرتبك',[
  {ic:'💵',label:'استلام كاش العربيات',fn:()=>cashReceiveHome(storeHome)},
  {ic:'💵',label:'مرتبي',fn:()=>myPayroll(storeHome)}],storeHome),true),
 homeBtn('🧾','المصروفات','سجّل مصروف: بنزين، صيانة، نقل',()=>expensesPage(storeHome),true),
 homeBtn('📋','المهام والملاحظات','مهام المالك والملاحظات',()=>groupPage('المهام والملاحظات','',[
  {ic:'📋',label:'مهام المالك',fn:()=>staffTasks(storeHome),badge:nTasks},
  {ic:'📨',label:'الملاحظات',fn:()=>notesPage(storeHome),badge:nNotes},
  {ic:'✍️',label:'ملاحظة للمالك',fn:()=>storeNoteNew(storeHome)},
  {ic:'📤',label:'مهمة للمندوبين',fn:()=>tasksPage(storeHome)}],storeHome)),
 homeBtn('🗂️','السجل','حركاتك انت بس: المخزن والعربيات',()=>ownerAudit(storeHome,'store'),true),
 homeBtn('🔑','كلمة السر','غيّر كلمة السر بتاعتك',()=>passwordScreen(storeHome)),
 homeBtn('⚙️','الإعدادات','الشكل والألوان',()=>themeScreen(storeHome))
],[
 {ic:'🏠',label:'الرئيسية',on:1,fn:storeHome},
 ...(trucks.length?trucks.map(t=>({ic:'🚚',label:'تحميل '+String(t.name).replace('عربية','').trim(),fn:()=>moveStock('load',storeHome,t.id)})):[{ic:'🚚',label:'تحميل',fn:()=>moveStock('load',storeHome)}]),
 {ic:'↩️',label:'المرتجع',fn:()=>expectedReturns(storeHome)},
 {ic:'🚪',label:'خروج',fn:signOutNow},
 ]);
}

async function renderLoadedList(host,truckId,truckName){
 if(!host)return;
 host.innerHTML='<h2>اللي اتحمّل النهاردة'+(truckName?' — '+esc(truckName):'')+'</h2><p class="small">جاري التحميل...</p>';
 const {data,error}=await sb.from('pest_loads').select('product_id,qty,created_at,note').eq('truck_id',truckId).order('created_at',{ascending:false}).limit(300);
 if(error){host.innerHTML='<h2>اللي اتحمّل النهاردة</h2><div class="msg err">'+esc(error.message)+'</div>';return;}
 const day=cairoDay(new Date());
 const rows=(data||[]).filter(r=>cairoDay(new Date(r.created_at))===day&&!String(r.note||'').startsWith('مرتجع عميل'));
 const pm={};products.forEach(p=>{pm[p.id]=p;});
 let tot=0;
 const trs=rows.map(r=>{const p=pm[r.product_id]||{};const pr=+p.price||0;const lt=pr*(+r.qty||0);tot+=lt;
  const isX=String(r.note||'').startsWith('زيادة');
  return `<tr><td>${esc(p.name||'صنف')}${isX?' <span class="cph" style="color:var(--accInk);font-weight:800">زيادة</span>':''}</td><td>${qtyW(r.qty,p.unit)}</td><td>${fmt(pr)}</td><td>${fmt(lt)}</td></tr>`;}).join('');
 host.innerHTML='<h2>اللي اتحمّل النهاردة'+(truckName?' — '+esc(truckName):'')+'</h2>'+(rows.length?`<table><tr><th>الصنف</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr>${trs}<tr><td colspan="3"><b>إجمالي المحمّل</b></td><td><b>${money(tot)}</b></td></tr></table><p class="small" style="margin-top:6px">السعر هو سعر البيع الحالي للصنف.</p>`:'<p class="small">لسه ما اتحمّلش حاجة النهاردة على العربية دي.</p>');
}
async function moveStock(kind,back,fixedTruck){ if(kind==='win'&&!can('stock.in')){permDeny();return;}
 navEnter('moveStock',()=>moveStock(kind, back, fixedTruck));
 if(kind==='load'&&!can('stock.load')){permDeny();return;}
 if(kind==='ret'&&!can('stock.ret')){permDeny();return;}

 const ft=(kind==='load'||kind==='ret')&&fixedTruck?trucks.find(t=>t.id===fixedTruck):null;
 const ftName=ft?ft.name:'';
 const ftCol=(function(){const i=trucks.findIndex(t=>t.id===fixedTruck);return ['var(--g)','var(--accInk)','#B8860B','#7c3aed'][(i<0?0:i)%4];})();
 const titles={load:'تحميل عربية',ret:'مرتجع من عربية',win:'توريد للمخزن'};
 let avail={};
 let __sups=[];
 if(kind==='win'){__sups=(await sb.from('pest_suppliers').select('id,name,is_main').eq('active',true).order('name')).data||[];}
 if(kind!=='win'){
 const {data}=await sb.from(kind==='load'?'pest_v_warehouse_stock':'pest_v_truck_stock').select('*');
 (data||[]).forEach(r=>{avail[(kind==='load'?r.product_id:r.truck_id+'|'+r.product_id)]=r;});
 }
 shell('المخزن',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${titles[kind]}${ftName?' — '+esc(ftName):''}</h2>
 ${ft?`<div class="truckbar" style="background:${ftCol}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h11v9H2z"/><path d="M13 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg><b>${esc(ftName)}</b></div><input type="hidden" id="m-t" value="${ft.id}">`:''}
 ${kind!=='win'&&!ft?`<label>العربية</label><select id="m-t">${trucks.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select>`:''}
 ${kind==='load'?'<div id="m-sl"></div>':''}
 <label>الصنف</label>
 <input type="hidden" id="m-p"><div id="m-p-host"></div>
 <p class="small" id="m-a" style="margin:4px 0 2px"></p>
 ${kind==='load'?'<div id="m-sg" style="margin:2px 0 6px"></div>':''}
 <p class="small" id="m-note" style="margin:0 0 8px"></p>
 <button class="big" id="m-exp" style="display:none;padding:12px;font-size:15px;justify-content:center"></button>
 <label>الكمية</label>
 <div class="qty"><button type="button" id="mn">−</button><input id="m-q" type="number" min="1" step="1" value="1" inputmode="decimal"><button type="button" id="pl">+</button></div>
 ${kind==='load'?'<label>كمية زيادة (احتياطي فوق المخطط)</label><input id="m-x" type="number" min="0" step="0.5" value="0" inputmode="decimal">':''}
 ${kind==='load'?'<label>تاريخ الانتهاء (مش شرط — بيساعد في التنبيه للصلاحية)</label>'+dateField('m-e','',null,true):''}
 ${kind==='win'?(__sups.length?'<label>المورد (لازم تختار)</label><select id="m-sup"><option value="">اختار المورد</option>'+__sups.map(x=>'<option value="'+x.id+'">'+esc(x.name)+(x.is_main?' ⭐':'')+'</option>').join('')+'</select>':'<div class="msg err">مفيش موردين لسه. ضيف المورد الأول من شاشة الموردين وبعدها سجّل التوريد.</div>'):''}
 ${kind==='win'?'<label>ملاحظة (مش شرط)</label><input id="m-n" placeholder="مثال: رصيد أول المدة">':''}
 <div id="mm"></div>
 <button class="big go" id="m-s">سجّل</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 if(kind==='load'&&ft&&profile&&profile.role==='storekeeper'){const __h=document.createElement('div');__h.className='card';__h.id='ld-list';(document.querySelector('.wrap')||document.body).appendChild(__h);renderLoadedList(__h,ft.id,ft.name);}
 const q=document.getElementById('m-q');
 const mpHidden=document.getElementById('m-p');
 const mopts=products.map(p=>({v:p.id,label:p.name,sub:(kind==='load'&&isUnavail(p.name,(avail[p.id]||{}).qty))?'غير متاح بالمخزن':''}));
 if(mopts.length)mpHidden.value=mopts[0].v;
 const pkBtn=picker(mpHidden,mopts,()=>showA(),'اختار الصنف','product');
 document.getElementById('m-p-host').appendChild(pkBtn);
 const SUG={};
 const getSug=async tid=>{
 if(SUG[tid])return SUG[tid];
 const since=new Date(Date.now()-14*864e5).toISOString(), today=cairoDay(new Date());
 const [{data:iv},{data:vs}]=await Promise.all([
 sb.from('pest_invoices').select('created_at,pest_invoice_items(product_id,qty)').eq('truck_id',tid).eq('delivered',true).eq('canceled',false).gte('created_at',since),
 sb.from('pest_v_truck_stock').select('product_id,qty').eq('truck_id',tid)]);
 const tot={},days={};
 (iv||[]).forEach(i=>{const d=cairoDay(new Date(i.created_at));if(d===today)return;(i.pest_invoice_items||[]).forEach(x=>{tot[x.product_id]=(tot[x.product_id]||0)+ +x.qty;(days[x.product_id]=days[x.product_id]||new Set()).add(d);});});
 const van={};(vs||[]).forEach(r=>{van[r.product_id]=Math.max(0,+r.qty);});
 const out={};
 Object.keys(tot).forEach(pid=>{const avg=tot[pid]/days[pid].size;const need=Math.ceil(avg*2)/2;const z=Math.max(0,need-(van[pid]||0));out[pid]={avg,van:van[pid]||0,z:Math.ceil(z*2)/2,nd:days[pid].size};});
 return SUG[tid]=out;};
 const showSug=async()=>{
 const box=document.getElementById('m-sg'),lst=document.getElementById('m-sl');if(!box)return;
 const tid=document.getElementById('m-t')?document.getElementById('m-t').value:fixedTruck;
 let sg={};try{sg=await getSug(tid);}catch(e){}
 const pid=document.getElementById('m-p').value,r=sg[pid];
 box.innerHTML=r?`<div class="msg" style="background:var(--gl);border:1.5px solid var(--g);color:var(--ink);text-align:right">💡 مبيعات العربية دي من الصنف: متوسط <b>${fmt(Math.round(r.avg*10)/10)}</b> في اليوم (آخر 14 يوم، ${r.nd} يوم بيع) · على العربية دلوقتي <b>${fmt(r.van)}</b><br>المقترح تحميله: <b>${fmt(r.z)}</b>${r.z>0?` <button type="button" id="sgu" style="margin-top:6px;padding:8px 14px;border-radius:10px;border:0;background:var(--g);color:#fff;font-family:inherit;font-weight:800">استخدم الاقتراح</button>`:' (العربية مغطّاة)'}</div>`:'<p class="small">مفيش مبيعات سابقة للصنف ده على العربية دي، فمفيش اقتراح. اكتب الكمية بنفسك.</p>';
 const u=document.getElementById('sgu');if(u)u.onclick=()=>{document.getElementById('m-q').value=r.z;};
 const top=Object.entries(sg).filter(([k,v])=>v.z>0).sort((a,b)=>b[1].z-a[1].z).slice(0,12);
 lst.innerHTML=top.length?`<details style="margin-bottom:10px"><summary style="font-weight:800;cursor:pointer">💡 اقتراح التحميل (${top.length} صنف)</summary><div class="small" style="margin:6px 0">اضغط على الصنف يتحدد ومعاه الكمية المقترحة، وتقدر تعدّلها.</div>${top.map(([k,v])=>`<button type="button" class="sgi" data-p="${k}" style="display:flex;justify-content:space-between;width:100%;padding:10px;margin:3px 0;border-radius:10px;border:1.5px solid var(--line);background:var(--card);font-family:inherit"><span>${esc((products.find(p=>p.id===k)||{}).name||'')}</span><b>${fmt(v.z)}</b></button>`).join('')}</details>`:'';
 lst.querySelectorAll('.sgi').forEach(b=>b.onclick=()=>{mpHidden.value=b.dataset.p;pkBtn.refresh();showA();document.getElementById('m-q').value=sg[b.dataset.p].z;});
 };
 const showA=()=>{
 const el=document.getElementById('m-a'), nt=document.getElementById('m-note'), eb=document.getElementById('m-exp');
 if(kind==='win'){el.textContent='';nt.textContent='';eb.style.display='none';return;}
 const r=kind==='load'?avail[document.getElementById('m-p').value]:avail[document.getElementById('m-t').value+'|'+document.getElementById('m-p').value];
 if(kind==='load'){
 const __p=products.find(p=>p.id===document.getElementById('m-p').value)||{};
 if(isUnavail(__p.name,r?r.qty:0)){el.innerHTML='<b style="color:var(--redInk)">غير متاح بالمخزن</b> — المتاح في المخزن حسب السيستم: '+qtyW(r?r.qty:0,r&&r.unit);}
 else el.textContent=r?'المتاح في المخزن حسب السيستم: '+qtyW(r.qty,r.unit):'';
 nt.textContent='';eb.style.display='none';showSug();
 } else {
 el.textContent=r?'المتوقع على العربية حسب حسابات السيستم: '+qtyW(r.qty,r.unit):'مفيش كمية متوقعة من الصنف ده على العربية حسب السيستم';
 nt.textContent='السيستم بيحسب من التحميل والمبيعات بس. عدّ البضاعة بنفسك: لو مطابق للمتوقع اضغط الزرار، لو مختلف اكتب اللي عديته.';
 if(r&& +r.qty>0){eb.style.display='flex';eb.textContent='✔ مطابق للمتوقع ('+qtyW(r.qty,r.unit)+')';
 eb.onclick=()=>{document.getElementById('m-q').value=r.qty;};}
 else eb.style.display='none';
 }
 };
 if(kind!=='win')document.getElementById('m-t').onchange=showA; showA();
 document.getElementById('mn').onclick=()=>{q.value=Math.max(1,(+q.value||1)-1);};
 document.getElementById('pl').onclick=()=>{q.value=(+q.value||0)+1;};
 let __ok=false;
 document.getElementById('m-s').onclick=async()=>{
 const qty=+q.value||0;
 if(qty<=0){document.getElementById('mm').innerHTML='<div class="msg err">اكتب كمية صحيحة.</div>';return;}
 if(kind==='load'&&ft&&!__ok){
 const pn=(products.find(p=>p.id===document.getElementById('m-p').value)||{}).name||'الصنف';
 document.getElementById('mm').innerHTML=`<div class="msg warn" style="border:1.5px solid ${ftCol};color:#111;background:var(--card);text-align:center">هتحمّل <b>${fmt(qty)} ${esc(pn)}</b> على <b style="color:${ftCol}">${esc(ftName)}</b><div style="margin-top:10px"><button id="cfy" style="background:${ftCol};color:#fff;border:0;border-radius:12px;padding:12px 16px;font-size:16px;font-weight:800;font-family:inherit;margin-left:6px">أيوه، سجّل على ${esc(ftName)}</button><button id="cfn" style="background:var(--card);color:var(--gray);border:1.5px solid var(--line);border-radius:12px;padding:12px 16px;font-size:16px;font-weight:700;font-family:inherit">لأ، رجوع</button></div></div>`;
 document.getElementById('cfn').onclick=()=>{document.getElementById('mm').innerHTML='';};
 document.getElementById('cfy').onclick=()=>{__ok=true;document.getElementById('m-s').click();};
 return;
 }

 let body,table;
 const extra=kind==='load'?(+((document.getElementById('m-x')||{}).value)||0):0;
 if(kind==='load'){const __e=document.getElementById('m-e');table='pest_loads';body={truck_id:document.getElementById('m-t').value,product_id:document.getElementById('m-p').value,qty,created_by:me.id,expiry:(__e&&__e.value)?__e.value:null};
 const r=avail[body.product_id]; if(r&&(qty+extra)> +r.qty){document.getElementById('mm').innerHTML='<div class="msg err">الكمية + الزيادة أكتر من رصيد المخزن ('+qtyS(r.qty)+').</div>';return;}}
 if(kind==='ret'){table='pest_returns';body={truck_id:document.getElementById('m-t').value,product_id:document.getElementById('m-p').value,qty,created_by:me.id};}
 if(kind==='win'){const __sv=(document.getElementById('m-sup')||{}).value;if(!__sv){document.getElementById('mm').innerHTML='<div class="msg err">اختار المورد الأول. لازم كل توريد يتسجل على مورد.</div>';return;}table='pest_warehouse_in';body={product_id:document.getElementById('m-p').value,qty,supplier_id:__sv,note:document.getElementById('m-n').value.trim(),created_by:me.id};}
 const {error}=await sb.from(table).insert(body);
 if(error){document.getElementById('mm').innerHTML='<div class="msg err">ما اتسجلش: '+esc(error.message)+'</div>';return;}
 if(kind==='win'){try{const __e2=document.getElementById('m-e');await sb.rpc('pest_batch_receive',{p_product:body.product_id,p_supplier:body.supplier_id,p_qty:qty,p_cost:0,p_expiry:(__e2&&__e2.value)?__e2.value:null,p_source:'supply',p_source_id:null,p_by:me.id});}catch(e){}}
 if(kind==='load'){try{await sb.rpc('pest_batch_load',{p_truck:body.truck_id,p_product:body.product_id,p_qty:qty,p_by:me.id});}catch(e){}}
 if(kind==='load'&&extra>0){const ex=await sb.from('pest_loads').insert({truck_id:body.truck_id,product_id:body.product_id,qty:extra,created_by:me.id,expiry:body.expiry,note:'زيادة'});if(ex.error){document.getElementById('mm').innerHTML='<div class="msg err">التحميل اتسجل بس بند الزيادة ما اتسجلش: '+esc(ex.error.message)+'</div>';return;}}
 if(kind==='load'){try{const __u=(await truckRepUids(body.truck_id)).concat(await roleUids('owner'));const __tn=(trucks.find(t=>t.id===body.truck_id)||{}).name||'عربية';const __pn=(products.find(p=>p.id===body.product_id)||{}).name||'صنف';await notify(__u,'truck_load','تحميل '+__tn+' 🚚',__pn+' · الكمية '+fmt(qty)+' · بواسطة '+(profile.display_name||''),null,null);}catch(e){}}
 shell('المخزن',`<div class="card done"><div class="tick">✅</div><div class="no">اتسجل</div>
 <div id="dn" style="margin-top:14px"></div></div>`);
 const dn=document.getElementById('dn'); dn.className='grid';
 dn.appendChild(homeBtn('🔁','تسجيل تاني','من نفس الشاشة',()=>moveStock(kind,back,ft?ft.id:null)));
 dn.appendChild(homeBtn('🏠','الرئيسية','',back));
 if(kind==='load'&&ft&&profile&&profile.role==='storekeeper'){const __h=document.createElement('div');__h.className='card';__h.style.marginTop='12px';(document.querySelector('.wrap')||document.body).appendChild(__h);renderLoadedList(__h,ft.id,ft.name);}
 };
}


/* ===== المرتجع المتوقع (محسوب من التحميل - المبيع) ===== */
const RDIFF=d=>d<-0.0001?`<b style="color:var(--redInk)">ناقص ${fmt(-d)}</b>`:(d>0.0001?`<b style="color:var(--accInk)">زيادة ${fmt(d)}</b>`:`<b style="color:var(--gd)">مطابق ✔</b>`);
const WREASONS=['تالف','ضايع','أخرى'];
async function expectedReturns(back){
 navEnter('expectedReturns',()=>expectedReturns(back));
 const isRep=profile&&profile.role==='sales', isOwner=profile&&profile.role==='owner';
 const [{data:stk},{data:chk},{data:wos},{data:profs}]=await Promise.all([
 sb.from('pest_v_truck_stock').select('truck_id,product_id,name,qty,unit'),
 sb.from('pest_return_checks').select('id,truck_id,created_at,pest_return_check_items(id,product_id,expected,received,stays,diff,follow_note,follow_by,follow_at)').order('created_at',{ascending:false}).limit(12),
 sb.from('pest_writeoffs').select('item_id,qty,reason,note,created_at,created_by'),
 sb.from('pest_profiles').select('user_id,display_name')]);
 const pname={};products.forEach(p=>{pname[p.id]=p;});
 const wo={};(wos||[]).forEach(w=>{wo[w.item_id]=w;});
 const who={};(profs||[]).forEach(p=>{who[p.user_id]=p.display_name;});
 const open=c=>(c.pest_return_check_items||[]).filter(i=>+i.diff<-0.0001&&!wo[i.id]);
 const tl=isRep?trucks.filter(t=>t.id===profile.truck_id):trucks;
 const cards=tl.map(t=>{
 const rows=(stk||[]).filter(r=>r.truck_id===t.id&&+r.qty>0.0001).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
 const last=(chk||[]).find(c=>c.truck_id===t.id);
 const nOpen=(chk||[]).filter(c=>c.truck_id===t.id).reduce((n,c)=>n+open(c).length,0);
 return `<div class="card"><h2>🚚 ${esc(t.name)}</h2>
 ${rows.length?`<table><tr><th>الصنف</th><th>المتوقع يرجع</th></tr>${rows.map(r=>`<tr><td><b>${esc(r.name)}</b></td><td>${qtyW(r.qty,r.unit)}</td></tr>`).join('')}</table>`:'<p class="small">مفيش بضاعة متوقع ترجع من العربية دي حسب السيستم 👌</p>'}
 <p class="small" style="margin-top:8px">محسوب أوتوماتيك: اللي اتحمّل − اللي اتباع − اللي اتسلّم قبل كده − اللي اتشطب. مش بيأكد البضاعة الفعلية، العدّ بيتم عند استلام المخزن.</p>
 ${last?`<p class="small" style="margin-top:6px">آخر استلام: ${fmtDT(last.created_at)} — ${open(last).length?'<b style="color:var(--redInk)">فيه نقص ⚠️</b>':((last.pest_return_check_items||[]).some(i=>+i.diff>0.0001)?'<b style="color:#8a4b00">فيه زيادة استلام ⬆️</b>':'<b style="color:var(--gd)">مطابق ✔</b>')}</p>`:''}
 ${nOpen?`<p class="small" style="color:var(--redInk);font-weight:800">نقص لسه مفتوح: ${nOpen} صنف (تحت في السجل)</p>`:''}
 ${(!isRep&&rows.length)?`<button class="big go" id="rc-${t.id}">استلام مرتجع ${esc(t.name)}</button>`:''}
 </div>`;}).join('');
 const hist=(chk||[]).filter(c=>!isRep||c.truck_id===profile.truck_id).map(c=>{
 const tn=(trucks.find(t=>t.id===c.truck_id)||{}).name||'';
 const its=(c.pest_return_check_items||[]);const bad=its.filter(i=>Math.abs(+i.diff)>0.0001||+i.stays>0);
 const line=i=>{const w=wo[i.id];const d=+i.diff;
 let st=RDIFF(d);
 if(w)st=`<b style="color:var(--gray)">اتشطب: ${esc(w.reason)}</b><div class="cph">${esc(who[w.created_by]||'')} · ${fmtDT(w.created_at)}${w.note?' · '+esc(w.note):''}</div>`;
 else if(d<-0.0001){
 if(i.follow_at)st+=`<div class="cph" style="color:var(--redInk)">📌 متابعة: ${esc(who[i.follow_by]||'')} · ${fmtDT(i.follow_at)}${i.follow_note?' · '+esc(i.follow_note):''}</div>`;
 if(isOwner)st+=`<div style="margin-top:4px">${SHORTBTNS(i.id,c.id,!!i.follow_at)}</div>`;}
 if(d>0.0001)st+=`<div class="cph" style="color:#8a4b00">⬆️ اتسجلت كزيادة استلام — المخزن استلمها والرصيد اتظبط</div>`;
 return `<tr><td>${esc((pname[i.product_id]||{}).name||'')}</td><td>${fmt(i.expected)}</td><td>${fmt(i.received)}${+i.stays>0?`<div class="cph">فاضل ${fmt(i.stays)} على العربية</div>`:''}</td><td>${st}</td></tr>`;};
 return `<div class="item" style="text-align:right"><b>${esc(tn)}</b> · ${fmtDT(c.created_at)} · ${its.length} صنف
 ${bad.length?`<table style="margin-top:6px"><tr><th>الصنف</th><th>المتوقع</th><th>المستلم</th><th>الفرق</th></tr>${bad.map(line).join('')}</table>`:'<div class="small" style="color:var(--gd)">مطابق ✔</div>'}</div>`;}).join('');
 shell('المرتجع المتوقع',`<button class="back" id="bk">→ رجوع</button>${cards||'<div class="card">مفيش عربيات.</div>'}
 <div class="card"><h2>سجل الاستلام</h2>${hist||'<p class="small">لسه ما حصلش استلام.</p>'}</div>`);
 document.getElementById('bk').onclick=navBack;
 tl.forEach(t=>{const b=document.getElementById('rc-'+t.id);if(b)b.onclick=()=>receiveReturns(t.id,()=>expectedReturns(back));});
 wireShort(chk,pname,()=>expectedReturns(back));
}
const SHORTBTNS=(iid,cid,has)=>{const st='padding:6px 10px;border-radius:10px;font-family:inherit;font-weight:800;font-size:13px;margin:2px 0 0 6px;background:var(--card);';
 return `<button class="wo-b" data-i="${iid}" data-c="${cid}" style="${st}border:1.5px solid var(--red);color:var(--redInk)">شطب</button><button class="fu-b" data-i="${iid}" data-c="${cid}" style="${st}border:1.5px solid var(--line);color:var(--ink)">${has?'تعديل المتابعة':'سيبه مفتوح + متابعة'}</button>`;};
function wireShort(chk,pname,back){
 navEnter('wireShort',()=>wireShort(chk, pname, back));
 const find=b=>{const c=(chk||[]).find(x=>x.id===b.dataset.c);return {c,it:(c.pest_return_check_items||[]).find(x=>x.id===b.dataset.i)};};
 document.querySelectorAll('.wo-b').forEach(b=>b.onclick=()=>{const {c,it}=find(b);
 writeoffScreen(it,(trucks.find(t=>t.id===c.truck_id)||{}).name||'',pname,back);});
 document.querySelectorAll('.fu-b').forEach(b=>b.onclick=()=>{const {c,it}=find(b);
 followScreen(it,(trucks.find(t=>t.id===c.truck_id)||{}).name||'',pname,back);});
}
function followScreen(it,truckName,pname,back){
 navEnter('followScreen',()=>followScreen(it, truckName, pname, back));
 shell('متابعة نقص',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>متابعة نقص — ${esc(truckName)}</h2>
 <p><b>${esc((pname[it.product_id]||{}).name||'')}</b> · ناقص ${fmt(-(+it.diff))}</p>
 <label style="margin-top:10px">ملاحظة المتابعة مع المندوب</label><input id="fn" value="${esc(it.follow_note||'')}" placeholder="مثال: كلمت المندوب هيرجعها بكره">
 <p class="small" style="margin-top:10px">النقص هيفضل مفتوح ومش هيتشال من رصيد العربية لحد ما تشطبه أو يتسلم. الملاحظة بتتسجل باسمك وبالوقت.</p>
 <div id="fm"></div>
 <button class="big go" id="fs">حفظ المتابعة</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('fs').onclick=async()=>{
 const n=document.getElementById('fn').value.trim();
 if(!n){document.getElementById('fm').innerHTML='<div class="msg err">اكتب ملاحظة الأول</div>';return;}
 document.getElementById('fs').disabled=true;
 const {error}=await sb.rpc('pest_followup',{p_item:it.id,p_note:n});
 if(error){document.getElementById('fm').innerHTML='<div class="msg err">ما اتحفظش: '+esc(error.message)+'</div>';document.getElementById('fs').disabled=false;return;}
 navBack();
 };
}
function writeoffScreen(it,truckName,pname,back){
 navEnter('writeoffScreen',()=>writeoffScreen(it, truckName, pname, back));
 const q=-(+it.diff);let rz=WREASONS[0];
 shell('شطب نقص',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>شطب نقص — ${esc(truckName)}</h2>
 <p><b>${esc((pname[it.product_id]||{}).name||'')}</b> · ناقص ${fmt(q)}</p>
 <label>السبب</label>
 <div id="wz">${WREASONS.map((r,i)=>`<button class="rz${i===0?' sel':''}" data-r="${r}" style="margin:4px 4px 0 0;padding:10px 14px;border-radius:12px;border:1.5px solid ${i===0?'var(--g)':'var(--line)'};background:${i===0?'var(--gl)':'var(--card)'};color:var(--ink);font-family:inherit;font-size:15px;font-weight:800">${r}</button>`).join('')}</div>
 <label style="margin-top:10px">ملاحظة (اختياري)</label><input id="wn" placeholder="مثال: اتكسرت في الطريق">
 <p class="small" style="margin-top:10px">الكمية هتتشال من رصيد العربية وما هترجعش المخزن. العملية بتتسجل باسمك وبالوقت.</p>
 <div id="wm"></div>
 <button class="big go" id="ws">تأكيد الشطب</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('#wz .rz').forEach(b=>b.onclick=()=>{rz=b.dataset.r;document.querySelectorAll('#wz .rz').forEach(x=>{const on=x===b;x.style.borderColor=on?'var(--g)':'var(--line)';x.style.background=on?'var(--gl)':'var(--card)';});});
 document.getElementById('ws').onclick=async()=>{
 document.getElementById('ws').disabled=true;
 const {error}=await sb.rpc('pest_writeoff',{p_item:it.id,p_reason:rz,p_note:document.getElementById('wn').value.trim()});
 if(error){document.getElementById('wm').innerHTML='<div class="msg err">ما اتشطبش: '+esc(error.message)+'</div>';document.getElementById('ws').disabled=false;return;}
 navBack();
 };
}
async function receiveReturns(truckId,back){
 navEnter('receiveReturns',()=>receiveReturns(truckId, back));
 const t=trucks.find(x=>x.id===truckId)||{name:''};
 const {data:stk}=await sb.from('pest_v_truck_stock').select('product_id,name,qty,unit').eq('truck_id',truckId);
 const rows=(stk||[]).filter(r=>+r.qty>0.0001).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
 if(!rows.length){shell('استلام مرتجع',`<button class="back" id="bk">→ رجوع</button><div class="card"><h2>${esc(t.name)}</h2><p>مفيش بضاعة متوقع ترجع حسب السيستم.</p></div>`);document.getElementById('bk').onclick=navBack;return;}
 shell('استلام مرتجع',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>↩️ استلام مرتجع — ${esc(t.name)}</h2>
 <p class="small">عدّ البضاعة اللي وصلت واكتب الكمية قدّام كل صنف. لو في حاجة المفروض تفضل على العربية (مثلاً بايتة معاها) اكتبها تحت اسم الصنف. لو كله مطابق اضغط الزرار.</p>
 <button class="big" id="rv-all" style="padding:12px;font-size:15px;justify-content:center">✔ كله مطابق للمتوقع</button>
 <table><tr><th>الصنف</th><th>المتوقع</th><th>المستلم</th><th>الفرق</th></tr>
 ${rows.map((r,i)=>`<tr><td><b>${esc(r.name)}</b><div class="cph">${esc(r.unit||'')}</div><div class="cph" style="margin-top:4px">فاضل على العربية: <input class="rv-s" data-i="${i}" type="number" min="0" step="0.5" inputmode="decimal" placeholder="0" style="width:56px;padding:4px"></div></td><td>${qtyS(r.qty)}</td><td><input class="rv-q" data-i="${i}" type="number" min="0" step="1" inputmode="decimal" style="width:80px"></td><td class="rv-d" data-i="${i}">-</td></tr>`).join('')}</table>
 <div id="rv-m"></div>
 <button class="big go" id="rv-s">ثبّت الاستلام</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const ins=[...document.querySelectorAll('.rv-q')], sts=[...document.querySelectorAll('.rv-s')];
 const upd=i=>{const v=ins[i].value;const c=document.querySelector('.rv-d[data-i="'+i+'"]');c.innerHTML=v===''?'-':RDIFF((+v)+(+sts[i].value||0)-(+rows[i].qty));};
 ins.forEach((el,i)=>{el.addEventListener('input',()=>upd(i));sts[i].addEventListener('input',()=>upd(i));});
 document.getElementById('rv-all').onclick=()=>{ins.forEach((el,i)=>{el.value=rows[i].qty;sts[i].value='';upd(i);});};
 let sure=false;
 document.getElementById('rv-s').onclick=async()=>{
 const m=document.getElementById('rv-m');
 if(ins.some(el=>el.value==='')){m.innerHTML='<div class="msg err">اكتب المستلم لكل الأصناف (اكتب 0 لو ما وصلش حاجة) أو اضغط "كله مطابق".</div>';return;}
 const rec=ins.map(el=>+el.value), stay=sts.map(el=>+el.value||0);
 if(rec.some((v,i)=>v<0||stay[i]<0)){m.innerHTML='<div class="msg err">الكمية ما ينفعش تكون بالسالب.</div>';return;}
 const bad=rows.map((r,i)=>({r,d:rec[i]+stay[i]-(+r.qty),rec:rec[i],st:stay[i]})).filter(x=>Math.abs(x.d)>0.0001);
 const sur=bad.filter(x=>x.d>0.0001), sho=bad.filter(x=>x.d<-0.0001);
 if(bad.length&&!sure){
 m.innerHTML=`<div class="msg warn" style="border:1.5px solid var(--red)"><b>فيه فرق في ${bad.length} صنف:</b><br>${bad.map(x=>esc(x.r.name)+': '+RDIFF(x.d)).join('<br>')}${sur.length?`<div style="margin-top:8px;font-weight:800;color:#8a4b00">⬆️ الزيادة (${fmt(sur.reduce((s,x)=>s+x.d,0))}) هتتسجل كزيادة استلام: المخزن هيستلمها كلها، رصيد العربية هيتظبط، والمالك هيوصله تنبيه بيها.</div>`:''}<div style="margin-top:8px">هيتسجل الفرق وتتبلغ الإدارة. تثبّت؟</div></div>`;
 sure=true;document.getElementById('rv-s').textContent='أيوه، ثبّت مع الفرق';return;}
 document.getElementById('rv-s').disabled=true;
 const items=rows.map((r,i)=>({product_id:r.product_id,received:rec[i],stays:stay[i]}));
 const {error}=await sb.rpc('pest_receive_returns',{p_truck:truckId,p_items:items});
 if(error){m.innerHTML='<div class="msg err">ما اتسجلش: '+esc(error.message)+'</div>';document.getElementById('rv-s').disabled=false;return;}
 try{await sb.from('pest_audit_log').insert({action:'return_receipt',actor:me.id,actor_name:profile.display_name||'',details:{truck_id:truckId,truck:t.name,lines:rows.length,short:sho.length,surplus:sur.length,items:items}});}catch(e){}
 const nStay=stay.filter(v=>v>0).length;
 try{
 const u=await roleUids('owner');
 if(sur.length)await notify(u,'return_surplus','زيادة في استلام مرتجع '+t.name+' ⬆️','اتسلم أكتر من المتوقع: '+sur.map(x=>x.r.name+' +'+fmt(x.d)).join('، ').slice(0,200)+' — اتسجلت كزيادة استلام ورصيد العربية اتظبط.',null,null);
 if(sho.length)await notify(u,'return_done','نقص في مرتجع '+t.name+' ⚠️',sho.map(x=>x.r.name+' ناقص '+fmt(-x.d)).join('، ').slice(0,200),null,null);
 if(!bad.length)await notify(u,'return_done','اتستلم مرتجع '+t.name+' ✔','كل الأصناف مطابقة'+(nStay?' ('+nStay+' صنف فاضل على العربية)':''),null,null);
 }catch(e){}
 shell('استلام مرتجع',`<div class="card done"><div class="tick">${bad.length?'⚠️':'✅'}</div><div class="no">اتسجل الاستلام</div>
 ${bad.length?`<table style="margin-top:10px"><tr><th>الصنف</th><th>المتوقع</th><th>المستلم</th><th>الفرق</th></tr>${bad.map(x=>`<tr><td>${esc(x.r.name)}</td><td>${qtyS(x.r.qty)}</td><td>${qtyS(x.rec)}${x.st>0?`<div class="cph">فاضل ${qtyS(x.st)} على العربية</div>`:''}</td><td>${RDIFF(x.d)}</td></tr>`).join('')}</table>`:'<p class="small">كله مطابق للمتوقع.</p>'}
 ${sur.length?`<div class="msg warn" style="border:1.5px solid #d97706;background:#fff6e0;color:#8a4b00;font-weight:800;margin-top:10px">⬆️ زيادة استلام مسجلة: ${sur.map(x=>esc(x.r.name)+' +'+fmt(x.d)).join('، ')} — المخزن استلمها كلها ورصيد العربية اتظبط، والمالك اتبلغ بالزيادة.</div>`:''}
 <div id="dn" style="margin-top:14px"></div></div>`);
 const dn=document.getElementById('dn');dn.className='grid';
 dn.appendChild(homeBtn('↩️','المرتجع المتوقع','',()=>expectedReturns(back)));
 dn.appendChild(homeBtn('🏠','الرئيسية','',()=>(profile.role==='owner'?ownerHome:storeHome)()));
 };
}

function batchDays(d){if(!d)return null;const t=new Date(String(d)+'T00:00:00');const n=new Date();n.setHours(0,0,0,0);return Math.round((t-n)/864e5);}
function batchExp(d){const k=batchDays(d);if(k===null)return '<span class="cph">من غير صلاحية</span>';if(k<0)return '<b style="color:var(--redInk)">خلصت صلاحيتها</b>';if(k<=60)return '<b style="color:var(--red)">باقي '+k+' يوم</b>';return '<span class="cph">باقي '+k+' يوم</span>';}
async function batchList(back){
 navEnter('batchList',()=>batchList(back));
 const [{data:bs},{data:tl}]=await Promise.all([
  sb.from('pest_batches').select('*, pest_products(name,unit), pest_suppliers(name)').order('expiry_date',{ascending:true,nullsFirst:false}).limit(2000),
  sb.from('pest_truck_lots').select('product_id,qty_remaining,unit_cost,expiry_date,truck_id,pest_trucks(name),pest_products(name,unit)').gt('qty_remaining',0).order('expiry_date',{ascending:true,nullsFirst:false}).limit(2000)]);
 const rows=(bs||[]).filter(b=>+b.qty_remaining>0);
 const byP={};
 rows.forEach(b=>{const k=b.product_id;const x=byP[k]||(byP[k]={name:(b.pest_products&&b.pest_products.name)||'—',unit:(b.pest_products&&b.pest_products.unit)||'',qty:0,val:0,next:null,batches:[]});x.qty+=+b.qty_remaining;x.val+=(+b.qty_remaining)*(+b.unit_cost);x.batches.push({sup:(b.pest_suppliers&&b.pest_suppliers.name)||'مورد',qty:+b.qty_remaining,cost:+b.unit_cost,rec:b.received_at,exp:b.expiry_date});if(b.expiry_date&&(!x.next||String(b.expiry_date)<String(x.next)))x.next=b.expiry_date;});
 const list=Object.values(byP).sort((a,b)=>String(a.next||'9999').localeCompare(String(b.next||'9999')));
 const totVal=rows.reduce((t,b)=>t+(+b.qty_remaining)*(+b.unit_cost),0);
 const soon=rows.filter(b=>{const k=batchDays(b.expiry_date);return k!==null&&k<=60;});
 const onTruck={};(tl||[]).forEach(t=>{const k=t.product_id;const x=onTruck[k]||(onTruck[k]={name:(t.pest_products&&t.pest_products.name)||'—',unit:(t.pest_products&&t.pest_products.unit)||'',qty:0,next:null,lots:[]});x.qty+=+t.qty_remaining;x.lots.push({qty:+t.qty_remaining,cost:+t.unit_cost,exp:t.expiry_date,truck:(t.pest_trucks&&t.pest_trucks.name)||''});if(t.expiry_date&&(!x.next||String(t.expiry_date)<String(x.next)))x.next=t.expiry_date;});
 shell('رصّات الصنف',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📦 رصّات الصنف</h2>
  <div class="msg ok" style="font-size:16px">${rows.length} دفعة في المخزن · قيمتها ${money(totVal)}${soon.length?' · <b style="color:var(--redInk)">'+soon.length+' دفعة قربت تنتهي</b>':''}</div>
  ${list.length?list.map(x=>`<div class="prw"><div class="pn">${esc(x.name)} <span class="cph">${qtyW(x.qty,x.unit)}</span></div><div class="cph">قيمة المخزون ${money(x.val)}${x.next?' · أقرب انتهاء '+esc(fmtDate(x.next)):''}</div>${x.batches.map(b=>`<div style="margin-top:8px;padding-right:10px;border-right:3px solid var(--line)"><div class="small"><b>${esc(b.sup)}</b> · ${fmt(b.qty)} · ${money(b.cost)} للوحدة</div><div class="cph">استلام ${esc(fmtDate(b.rec))} · ${batchExp(b.exp)}</div></div>`).join('')}</div>`).join(''):'<p class="small" style="text-align:center;padding:14px">مفيش دفعات في المخزن لسه.</p>'}
  ${Object.keys(onTruck).length?'<h2 style="font-size:15px;margin-top:14px">على العربيات</h2>'+Object.values(onTruck).map(x=>`<div class="prw"><div class="pn">${esc(x.name)} <span class="cph">${qtyW(x.qty,x.unit)}</span></div><div class="cph">${x.next?'أقرب انتهاء '+esc(fmtDate(x.next)):'من غير صلاحية'}</div>${x.lots.sort((a,b)=>String(a.exp||'9999').localeCompare(String(b.exp||'9999'))).map(l=>`<div style="margin-top:8px;padding-right:10px;border-right:3px solid var(--line)"><div class="small"><b>${qtyS(l.qty)}</b> · ${money(l.cost)} للوحدة</div><div class="cph">${l.truck?esc(l.truck)+' · ':''}${batchExp(l.exp)}</div></div>`).join('')}</div>`).join(''):''}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}
async function expirySoon(back){
 navEnter('expirySoon',()=>expirySoon(back));
 const {data:bs}=await sb.from('pest_batches').select('*, pest_products(name,unit)').gt('qty_remaining',0).not('expiry_date','is',null).order('expiry_date').limit(2000);
 const {data:tl}=await sb.from('pest_truck_lots').select('*, pest_products(name,unit)').gt('qty_remaining',0).not('expiry_date','is',null).order('expiry_date').limit(2000);
 const all=[...(bs||[]).map(b=>({name:(b.pest_products&&b.pest_products.name)||'—',unit:(b.pest_products&&b.pest_products.unit)||'',where:'المخزن',expiry:b.expiry_date,qty:+b.qty_remaining})),...(tl||[]).map(t=>({name:(t.pest_products&&t.pest_products.name)||'—',unit:(t.pest_products&&t.pest_products.unit)||'',where:'عربية',expiry:t.expiry_date,qty:+t.qty_remaining}))].filter(r=>r.qty>0);
 const soon=all.filter(r=>{const k=batchDays(r.expiry);return k!==null&&k<=90;}).sort((a,b)=>String(a.expiry).localeCompare(String(b.expiry)));
 const body=soon.length?soon.map(r=>{const d=batchDays(r.expiry);const col=d<0?'var(--redInk)':(d<=30?'var(--red)':'var(--accInk)');const lab=d<0?'خلصت صلاحيتها':'باقي '+d+' يوم';return `<tr><td><b>${esc(r.name)}</b><div class="cph">${esc(r.where)}</div></td><td class="small">${esc(String(r.expiry))}</td><td style="color:${col}"><b>${lab}</b></td><td>${qtyW(r.qty,r.unit)}</td></tr>`;}).join(''):'<tr><td colspan="4">مفيش حاجة قربت تنتهي 👌</td></tr>';
 shell('الصلاحية',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>بضاعة قربت تنتهي (90 يوم)</h2>
 <p class="small" style="margin-bottom:8px">بيتحسب من تاريخ الانتهاء اللي بيتسجل مع كل دفعة، والبيع بيخصم الأقرب للانتهاء الأول.</p>
 <table><tr><th>الصنف</th><th>الانتهاء</th><th>الباقي</th><th>الكمية</th></tr>${body}</table>
 </div>`);
 document.getElementById('bk').onclick=navBack;
}
const CARD_TABS=[['pesticide','مبيدات'],['fertilizer','مخصبات']];
function cardName(c){const f=CARD_TABS.find(x=>x[0]===c);return f?f[1]:'مبيدات';}
async function storeStocks(back){ if(!can('stock.view')){permDeny();return;}
 navEnter('storeStocks',()=>storeStocks(back));

 const {data:SS}=await sb.rpc('pest_stock_screen');
 const WS_A=SS&&SS.ws,TS_A=SS&&SS.ts,PS_A=(products&&products.length?products:[]),LD_A=SS&&SS.lds,SL_A=SS&&SS.sls,RT_A=SS&&SS.rts,BY_A=SS&&SS.bys,sps=SS&&SS.sps,BC_A=SS&&SS.bcs,TRS_A=(SS&&SS.trs)||[];
 const mainSup=(sps||[]).find(x=>x.is_main);
 let ws=WS_A||[],ts=TS_A||[],ps=PS_A||[],lds=LD_A||[],sls=SL_A||[],rts=RT_A||[],bys=BY_A||[];
 const cardOf={};(PS_A||[]).forEach(p=>{cardOf[p.id]=p.card||'pesticide';});
 let curCard='pesticide';
 const cardKeep=pid=>(cardOf[pid]||'pesticide')===curCard;
 const supName={};(sps||[]).forEach(x=>{supName[x.id]=x.name;});
 const price={},pname={},punit={};(ps||[]).forEach(p=>{price[p.id]=+p.price||0;pname[p.id]=p.name;punit[p.id]=p.unit;});
 const canCost=can('cost.view');
 const BUY={};(BC_A||[]).forEach(r=>{BUY[r.product_id]=+r.buy_price||0;});
 const PACK={};(PS_A||[]).forEach(p=>{PACK[p.id]=+p.pack_qty||0;});
 const arPl=(n,one,two,few,many)=>{const k=+n;if(k===1)return one;if(k===2)return two;if(k>=3&&k<=10)return few;return many;};
 const packLine=(qty,pid)=>{const pk=PACK[pid]||0;const q=+qty||0;if(!pk||!(q>0))return '';const c=Math.floor(q/pk),r=Math.round((q-c*pk)*100)/100;const cw=arPl(c,'كرتونة','كرتونتين','كراتين','كرتونة'),uw=arPl(r,'عبوة','عبوتين','عبوات','عبوة');if(!c)return `= ${fmt(r)} ${uw} <span style="color:var(--gray)">(أقل من كرتونة ${fmt(pk)})</span>`;return `= ${fmt(c)} ${cw}${r?` + ${fmt(r)} ${uw}`:''} <span style="color:var(--gray)">(الكرتونة ${fmt(pk)})</span>`;};
 let SS_ALL=false;
 const today=cairoDay(new Date()),lt={},st={};
 (lds||[]).forEach(r=>{if(cairoDay(new Date(r.created_at))!==today)return;const k=r.truck_id+'|'+r.product_id;lt[k]=(lt[k]||0)+(+r.qty||0);});
 (sls||[]).forEach(r=>{if(cairoDay(new Date(r.created_at))!==today)return;const k=r.truck_id+'|'+r.product_id;const x=st[k]||(st[k]={q:0,v:0});x.q+=+r.qty||0;x.v+=(+r.qty||0)*(+r.unit_price||0);});
 const rt={},wh={};
 (rts||[]).forEach(r=>{if(cairoDay(new Date(r.created_at))!==today)return;const k=r.truck_id+'|'+r.product_id;rt[k]=(rt[k]||0)+(+r.qty||0);});
 (ws||[]).forEach(r=>{wh[r.product_id]=+r.qty||0;});
 const tl=(TRS_A||[]).slice();
 tl.sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
 const tabs=[{id:'M',name:'🏭 '+(mainSup?mainSup.name:'المورد الرئيسي')},{id:'O',name:'📦 موردين تانيين'}].concat(tl.map(t=>({id:t.id,name:'🚚 '+t.name})));
 let cur='M';
 shell('الأرصدة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
 <div class="tabs" id="ctabs">${CARD_TABS.map((c,i)=>`<button class="tab${i===0?' sel':''}" data-c="${c[0]}">${esc(c[1])}</button>`).join('')}</div>
 <div class="tabs" id="tabs">${tabs.map((t,i)=>`<button class="tab${i===0?' sel':''}" data-t="${t.id}">${esc(t.name)}</button>`).join('')}</div>
 <input id="ss-q" placeholder="🔍 ابحث عن منتج بالاسم..." style="margin-bottom:12px">
 <div class="ssflt" id="ss-flt"><button class="tab sel" data-a="0">اللي عليه رصيد</button><button class="tab" data-a="1">كل الأصناف</button></div>
 <div class="stats ${canCost?'stats4':'stats3'}">
 <div class="stat"><div class="v" id="st-n">0</div><div class="l" id="st-n-l">صنف موجود</div></div>
 <div class="stat"><div class="v" id="st-q">0</div><div class="l" id="st-q-l">إجمالي الكمية</div></div>
 <div class="stat"><div class="v" id="st-v">0</div><div class="l" id="st-v-l">القيمة (بيع)</div></div>
 ${canCost?`<div class="stat"><div class="v" id="st-vb">0</div><div class="l" id="st-vb-l">القيمة (شراء)</div></div>`:''}
 </div>
 <div id="ss-m"></div>
 ${canCost?`<p class="small" id="ss-hint" style="margin:-4px 0 10px">✍️ <b>غيّر سعر الشراء أو سعر البيع ودوس «💾 حفظ الأسعار» جنب الصنف.</b> ولو خرجت من الخانة من غير ما تدوس، السعر بيتحفظ لوحده برضه، وهتظهر علامة ✓ جنب اسم الصنف.</p>`:''}
 <div id="ss-t"></div>
 </div>`);
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 document.querySelectorAll('#ctabs .tab').forEach(b=>b.onclick=()=>{curCard=b.dataset.c;document.querySelectorAll('#ctabs .tab').forEach(x=>x.classList.toggle('sel',x===b));draw();});
 const say=(txt,bad)=>{const m=document.getElementById('ss-m');if(!m)return;m.innerHTML=`<div class="msg ${bad?'err':'ok'}" style="margin-bottom:8px">${esc(txt)}</div>`;clearTimeout(window.__ssT);window.__ssT=setTimeout(()=>{m.innerHTML='';},4000);};
 const mark=(rw,txt)=>{const b=rw.querySelector('.okb');if(!b)return;const d=new Date();const hh=String(d.getHours()).padStart(2,'0'),mm=String(d.getMinutes()).padStart(2,'0');b.textContent=txt+' '+hh+':'+mm;b.style.display='inline-block';};
 const recalc=()=>{
 let n=0,q=0,vs=0,vb=0;
 document.querySelectorAll('#ss-t .srow').forEach(rw=>{const pid=rw.dataset.id,qty=+(rw.dataset.qty||0);n++;q+=qty;const sp=price[pid]||0,bp=BUY[pid]||0;vs+=qty*sp;vb+=qty*bp;const a=rw.querySelector('.vS'),b=rw.querySelector('.vB');if(a)a.textContent=fmt(qty*sp);if(b)b.textContent=fmt(qty*bp);});
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=fmt(v);};
 set('st-n',n);set('st-q',q);set('st-v',vs);set('st-vb',vb);
 };
 const savePrice=async(rw,kind)=>{
 const pid=rw.dataset.id;
 try{
 if(kind==='buy'){
 const inp=rw.querySelector('input.bp');const nb=+inp.value||0;const oldB=BUY[pid]!=null?BUY[pid]:null;
 if(oldB!==nb){
 BUY[pid]=nb;
 const {error:eb}=await sb.from('pest_product_costs').upsert({product_id:pid,buy_price:nb,updated_at:new Date().toISOString()},{onConflict:'product_id'});
 if(eb){say('سعر الشراء ما اتحفظش: '+eb.message,true);return;}
 try{await sb.from('pest_audit_log').insert({action:'buy_price_change',actor:me.id,actor_name:profile.display_name||'',details:{product_id:pid,product:pname[pid]||'',old_buy:oldB,new_buy:nb,from:'stocks'}});}catch(e){}
 mark(rw,'✓ اتحفظ سعر الشراء'); say('اتحفظ سعر الشراء ✓');
 }
 }else{
 const inp=rw.querySelector('input.pp');const np=+inp.value||0;const oldP=price[pid]||0;
 if(oldP!==np){
 price[pid]=np;
 const {error:ep}=await sb.from('pest_products').update({price:np,price_manual:true,price_changed_at:new Date().toISOString()}).eq('id',pid);
 if(ep){say('سعر البيع ما اتحفظش: '+ep.message,true);return;}
 try{await sb.from('pest_audit_log').insert({action:'price_change',actor:me.id,actor_name:profile.display_name||'',details:{product_id:pid,product:pname[pid]||'',old_price:oldP,new_price:np,from:'stocks'}});}catch(e){}
 mark(rw,'✓ اتحفظ سعر البيع'); say('اتحفظ سعر البيع ✓');
 }
 }
 }catch(e){say('مش اتحفظ — جرب تاني',true);}
 recalc();
 };
 const q=document.getElementById('ss-q');
 const draw=()=>{
 ws=(WS_A||[]).filter(r=>cardKeep(r.product_id));ts=(TS_A||[]).filter(r=>cardKeep(r.product_id));ps=(PS_A||[]).filter(p=>cardKeep(p.id));lds=(LD_A||[]).filter(r=>cardKeep(r.product_id));sls=(SL_A||[]).filter(r=>cardKeep(r.product_id));rts=(RT_A||[]).filter(r=>cardKeep(r.product_id));bys=(BY_A||[]).filter(r=>cardKeep(r.product_id));
const t=norm(q.value.trim());
 if(cur==='M'||cur==='O'){
 const fltEl=document.getElementById('ss-flt');if(fltEl)fltEl.style.display='flex';
 const setLbl=()=>{const a=document.getElementById('st-n-l'),b=document.getElementById('st-q-l'),c=document.getElementById('st-v-l');if(a)a.textContent='صنف موجود';if(b)b.textContent='إجمالي الكمية';if(c)c.textContent='القيمة (بيع)';};
 setLbl();
 const rowHtml=r=>{
 const qty=+r.qty||0;
 const sp=price[r.product_id]||0,bp=BUY[r.product_id];
 const spTxt=fmt(qty*sp),bpTxt=fmt(qty*(bp||0));
 if(!canCost)return `<div class="srow" data-id="${r.product_id}" data-qty="${qty}"><div class="snm"><b>${esc(r.name)}<span class="okb" style="display:none"></span></b><span class="cph">الرصيد: ${qtyW(qty,r.unit)}${isUnavail(r.name,qty)?' · '+unavailTag:''}</span>${packLine(qty,r.product_id)?`<span class="cph">${packLine(qty,r.product_id)}</span>`:''}</div><div class="svals"><span>القيمة (بيع) <b class="vS">${spTxt}</b></span></div></div>`;
 return `<div class="srow" data-id="${r.product_id}" data-qty="${qty}">
 <div class="snm"><b>${esc(r.name)}<span class="okb" style="display:none"></span></b><span class="cph">الرصيد: ${qtyW(qty,r.unit)}${isUnavail(r.name,qty)?' · '+unavailTag:''}</span>${packLine(qty,r.product_id)?`<span class="cph">${packLine(qty,r.product_id)}</span>`:''}</div>
 <div class="sin">
 <label><span class="small">سعر الشراء</span><input class="bp" type="number" min="0" step="0.25" inputmode="decimal" value="${bp==null?0:bp}" placeholder="0"></label>
 <label><span class="small">سعر البيع</span><input class="pp" type="number" min="0" step="0.5" inputmode="decimal" value="${sp==null?0:sp}" placeholder="0"></label>
 </div>
 <div class="ssv"><button type="button" class="svbtn">💾 حفظ الأسعار</button></div>
 <div class="svals"><span>القيمة (بيع) <b class="vS">${spTxt}</b></span><span>القيمة (شراء) <b class="vB">${bpTxt}</b></span></div>
 </div>`;
 };
 const saveRow=async(rw)=>{
 const btn=rw.querySelector('.svbtn');
 if(btn){btn.disabled=true;btn.textContent='بيحفظ…';}
 await savePrice(rw,'buy');
 await savePrice(rw,'sell');
 if(btn){btn.disabled=false;btn.textContent='💾 حفظ الأسعار';btn.classList.remove('dirty');}
 recalc();
 say('اتحفظ ✓');
 };
 const wire=()=>{
 document.querySelectorAll('#ss-t .srow').forEach(rw=>{
 const bpI=rw.querySelector('input.bp'),ppI=rw.querySelector('input.pp'),svB=rw.querySelector('.svbtn');
 const dirty=()=>{if(svB)svB.classList.add('dirty');};
 if(bpI)bpI.oninput=()=>{dirty();};
 if(ppI)ppI.oninput=()=>{dirty();};
 if(bpI)bpI.onchange=()=>savePrice(rw,'buy');
 if(ppI)ppI.onchange=()=>savePrice(rw,'sell');
 if(svB)svB.onclick=()=>saveRow(rw);
 });
 recalc();
 };
 const rowsOut=(rows,head)=>rows.length?`${head||''}<div class="slist">${rows.map(rowHtml).join('')}</div>`:'<p class="small" style="text-align:center;padding:14px">مفيش أصناف هنا.</p>';
 if(cur==='M'){
 if(!mainSup){document.getElementById('ss-t').innerHTML='<div class="msg warn" style="text-align:center">لسه مفيش مورد رئيسي. يا مالك، حدده من شاشة الموردين (زرار ⭐ جنب اسم المورد).</div>';return;}
 const have={};(bys||[]).filter(r=>r.supplier_id===mainSup.id).forEach(r=>{have[r.product_id]=+r.qty||0;});
 let rows=(ps||[]).map(x=>({product_id:x.id,name:x.name,unit:x.unit,qty:have[x.id]||0}));
 const ids2=new Set(rows.map(x=>x.product_id));
 (bys||[]).filter(r=>r.supplier_id===mainSup.id&&!ids2.has(r.product_id)).forEach(r=>rows.push({product_id:r.product_id,name:r.name,unit:r.unit,qty:+r.qty||0}));
 if(!SS_ALL)rows=rows.filter(r=>r.qty>0);
 rows=rows.filter(r=>!t||norm(r.name).includes(t)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
 document.getElementById('ss-t').innerHTML=rowsOut(rows);
 wire();
 return;
 }
 const ids=[...new Set((bys||[]).filter(r=>!mainSup||r.supplier_id!==mainSup.id).map(r=>r.supplier_id))].sort((a,b)=>String(supName[a]||'').localeCompare(String(supName[b]||''),'ar'));
 const blocks=ids.map(id=>({id,rows:(bys||[]).filter(r=>r.supplier_id===id&&(+r.qty||0)>0).filter(r=>!t||norm(r.name).includes(t)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'))})).filter(b=>b.rows.length);
 document.getElementById('ss-t').innerHTML=blocks.length?blocks.map(b=>`<div class="supblk"><div class="suphead"><b>🏭 ${esc(supName[b.id]||'مورد')}</b></div>${rowsOut(b.rows)}</div>`).join(''):'<p class="small" style="text-align:center;padding:14px">مفيش أصناف هنا.</p>';
 wire();
 return;
 }
 const flt0=document.getElementById('ss-flt');if(flt0)flt0.style.display='none';
 const ids=new Set();
 (ts||[]).forEach(r=>{if(r.truck_id===cur&&(+r.qty||0)>0.0001)ids.add(r.product_id);});
 Object.keys(lt).forEach(k=>{const p=k.split('|');if(p[0]===cur)ids.add(p[1]);});
 Object.keys(st).forEach(k=>{const p=k.split('|');if(p[0]===cur)ids.add(p[1]);});
 const list=[...ids].map(pid=>{
 const tsr=(ts||[]).find(r=>r.truck_id===cur&&r.product_id===pid);
 const x=st[cur+'|'+pid]||{q:0,v:0};
 return {pid,name:(tsr&&tsr.name)||pname[pid]||'',unit:(tsr&&tsr.unit)||punit[pid]||'عبوة',loaded:lt[cur+'|'+pid]||0,soldq:x.q,soldv:x.v,ret:rt[cur+'|'+pid]||0,wh:wh[pid]||0,remain:tsr?+tsr.qty||0:0};
 }).filter(x=>t?norm(x.name).includes(t):x.remain>0.0001).sort((a,b)=>a.name.localeCompare(b.name,'ar'));
 let n=0,tq=0,tv=0,tb=0;
 list.forEach(x=>{if(x.remain>0){n++;tq+=x.remain;tv+=x.remain*(price[x.pid]||0);tb+=x.remain*(BUY[x.pid]||0);}});
 document.getElementById('st-n').textContent=fmt(n);
 document.getElementById('st-q').textContent=fmt(tq);
 document.getElementById('st-v').textContent=fmt(tv);
 const stvb=document.getElementById('st-vb');if(stvb)stvb.textContent=fmt(tb);
 document.getElementById('st-n-l').textContent='صنف يرجع';
 document.getElementById('st-q-l').textContent='كمية متوقع ترجع';
 document.getElementById('st-v-l').textContent='قيمتها (ج.م)';
 document.getElementById('ss-t').innerHTML=list.length?`<table><tr><th>الصنف</th><th>المتوقع يرجع للمخزن</th></tr>`+list.map(x=>`<tr><td>${esc(x.name)}<div class="cph">اتنزل النهاردة ${fmt(x.loaded)} · اتباع النهاردة ${fmt(x.soldq)} (${fmt(x.soldv)} ج.م)${x.ret?' · مرتجع '+fmt(x.ret):''}</div><div class="cph">المخزن كان ${fmt(x.wh+x.loaded-x.ret)} → دلوقتي ${fmt(x.wh)}</div></td><td><b>${qtyW(x.remain,x.unit)}</b>${packLine(x.remain,x.pid)?`<div class="cph">${packLine(x.remain,x.pid)}</div>`:''}<div class="cph">${fmt(x.remain*(price[x.pid]||0))} ج.م</div></td></tr>`).join('')+`</table>`:'<p class="small" style="text-align:center;padding:14px">العربية فاضية.</p>';
 };
 document.getElementById('tabs').querySelectorAll('.tab').forEach(b=>b.onclick=()=>{
 document.getElementById('tabs').querySelectorAll('.tab').forEach(x=>x.classList.remove('sel'));
 b.classList.add('sel'); cur=b.dataset.t; draw();
 });
 q.oninput=draw;
 document.querySelectorAll('#ss-flt .tab').forEach(b=>b.onclick=()=>{SS_ALL=b.dataset.a==='1';document.querySelectorAll('#ss-flt .tab').forEach(x=>x.classList.toggle('sel',x===b));draw();});
 document.getElementById('bk').onclick=navBack;
 draw();
}

async function custPrices(back){
 navEnter('custPrices',()=>custPrices(back));
 const [{data:prods},{data:profs}]=await Promise.all([
  sb.from('pest_products').select('id,name,unit,price').eq('active',true).order('name'),
  sb.from('pest_profiles').select('user_id,role,display_name').eq('role','sales')]);
 const {data:perms}=await sb.from('pest_rep_perms').select('user_id,price_edit');
 const PERM={};(perms||[]).forEach(r=>{PERM[r.user_id]=!!r.price_edit;});
 const PALL=prods||[];
 shell('أسعار العملاء',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💲 أسعار العملاء والخصومات</h2>
 <label>العميل</label><input type="hidden" id="cp-cust"><div id="cp-cust-host"></div>
 <label style="margin-top:10px">خصم للعميل (%)</label>
 <input id="cp-disc" type="number" min="0" max="100" step="1" inputmode="decimal" placeholder="0">
 <p class="small">الخصم بيتحسب على سعر الأساس. ولو حطيت سعر خاص لصنف، السعر الخاص هو اللي يمشي لوحده من غير خصم.</p>
 <label style="margin-top:10px">ابحث عن صنف</label><input id="cp-q" placeholder="اكتب حروف من اسم الصنف...">
 <div id="cp-list" style="max-height:50vh;overflow:auto;margin-top:8px"></div>
 <div id="cp-m"></div>
 <button class="big go" id="cp-save" style="margin-top:10px">احفظ أسعار العميل</button>
 </div>
 <div class="card"><h2>🔓 تعديل السعر للمناديب</h2>
 <p class="small">مقفول افتراضيًا: المندوب بيمشي على السعر اللي إنت محدده. لو شغّلت الخيار، المندوب يقدر يغيّر السعر في الفاتورة، وأي تغيير بيتسجل باسمه في سجل التغييرات.</p>
 <div id="cp-perms"></div>
 <button class="big" id="cp-psave" style="margin-top:8px">احفظ الصلاحيات</button>
 <div id="cp-pm"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 let CURC=null,EX={},NEWP={},DEL=new Set(),CNAME='';
 const discEl=document.getElementById('cp-disc'), listEl=document.getElementById('cp-list'), qEl=document.getElementById('cp-q');
 const msg=t=>{document.getElementById('cp-m').innerHTML=t;};
 const drawList=()=>{
  const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const t=norm(qEl.value.trim());
  const hits=(t?PALL.filter(p=>norm(p.name).includes(t)):PALL).slice(0,60);
  const d=+discEl.value||0;
  listEl.innerHTML=hits.length?hits.map(p=>{const def=Math.round((+p.price||0)*(1-d/100)*100)/100;
   return `<div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--line)">
   <div style="flex:1"><b>${esc(p.name)}</b><div class="cph">الأساس ${fmt(p.price)} ${esc(p.unit||'')}</div></div>
   <input class="cpp" data-id="${p.id}" type="number" min="0" step="0.25" inputmode="decimal" style="width:100px;text-align:center" value="${NEWP[p.id]!=null?NEWP[p.id]:''}" placeholder="${fmt(def)}">
   </div>`;}).join(''):'<div class="small">مفيش أصناف بالحروف دي.</div>';
  listEl.querySelectorAll('.cpp').forEach(inp=>{inp.oninput=()=>{
   const id=inp.dataset.id, v=inp.value.trim();
   if(v===''){delete NEWP[id];if(EX[id]!=null)DEL.add(id);else DEL.delete(id);}
   else{NEWP[id]=+v;DEL.delete(id);}
  };});
 };
 const loadCust=async cid=>{
  CURC=cid;const c=(customers||[]).find(x=>x.id===cid);CNAME=c?c.name:'';
  discEl.value=(c&&c.discount_pct!=null)?(+c.discount_pct||0):0;
  EX={};NEWP={};DEL=new Set();
  try{const {data:rows}=await sb.from('pest_customer_prices').select('product_id,price').eq('customer_id',cid);
   (rows||[]).forEach(r=>{EX[r.product_id]=+r.price;NEWP[r.product_id]=+r.price;});}catch(e){}
  drawList();
 };
 const copts=(customers||[]).map(c=>({v:c.id,label:c.name,sub:c.phone||''}));
 const hid=document.getElementById('cp-cust');
 if(copts.length)hid.value=copts[0].v;
 const cpk=picker(hid,copts,o=>{loadCust(o.v);},'اختار العميل','customer');
 document.getElementById('cp-cust-host').appendChild(cpk);
 discEl.oninput=drawList;
 qEl.oninput=drawList;
 if(copts.length)await loadCust(copts[0].v); else listEl.innerHTML='<div class="small">مفيش عملاء لسه.</div>';
 document.getElementById('cp-save').onclick=async()=>{
  if(!CURC){msg('<div class="msg err">اختار العميل الأول.</div>');return;}
  const disc=Math.max(0,Math.min(100,+discEl.value||0));
  const btn=document.getElementById('cp-save');btn.disabled=true;
  const {error:e0}=await sb.from('pest_customers').update({discount_pct:disc}).eq('id',CURC);
  if(e0){msg('<div class="msg err">الخصم ما اتحفظش: '+esc(e0.message)+'</div>');btn.disabled=false;return;}
  const dels=[...DEL];
  if(dels.length){const {error:e1}=await sb.from('pest_customer_prices').delete().eq('customer_id',CURC).in('product_id',dels);
   if(e1){msg('<div class="msg err">مسح سعر ما تمش: '+esc(e1.message)+'</div>');btn.disabled=false;return;}}
  const rows=Object.keys(NEWP).filter(k=>NEWP[k]!=null&&NEWP[k]!=='').map(k=>({customer_id:CURC,product_id:k,price:+NEWP[k],updated_by:me.id,updated_at:new Date().toISOString()}));
  if(rows.length){const {error:e2}=await sb.from('pest_customer_prices').upsert(rows,{onConflict:'customer_id,product_id'});
   if(e2){msg('<div class="msg err">الأسعار ما اتحفظتش: '+esc(e2.message)+'</div>');btn.disabled=false;return;}}
  await reloadRefs();
  try{await auditLog('cust_price',null,{customer:CNAME,customer_id:CURC,discount:disc,specials:rows.length,cleared:dels.length});}catch(e){}
  btn.disabled=false;
  msg('<div class="msg ok">اتحفظ ✔ '+rows.length+' سعر خاص · خصم '+fmt(disc)+'%</div>');
  await loadCust(CURC);
 };
 const permHost=document.getElementById('cp-perms');
 permHost.innerHTML=(profs&&profs.length)?profs.map(p=>`<label class="small" style="display:block;margin:8px 0"><input type="checkbox" class="cperm" data-u="${p.user_id}" ${PERM[p.user_id]?'checked':''}> ${esc(p.display_name||'مندوب')} يقدر يعدل السعر</label>`).join(''):'<div class="small">مفيش مناديب مسجلين.</div>';
 document.getElementById('cp-psave').onclick=async()=>{
  const bt=document.getElementById('cp-psave');bt.disabled=true;
  const rows=[...permHost.querySelectorAll('.cperm')].map(cb=>({user_id:cb.dataset.u,price_edit:cb.checked,updated_at:new Date().toISOString()}));
  const {error}=await sb.from('pest_rep_perms').upsert(rows,{onConflict:'user_id'});
  bt.disabled=false;
  document.getElementById('cp-pm').innerHTML=error?('<div class="msg err">ما اتحفظتش: '+esc(error.message)+'</div>'):'<div class="msg ok">اتحفظت الصلاحيات ✔</div>';
 };
}

async function buyHist(pid,pname,back){
 navEnter('buyHist',()=>buyHist(pid, pname, back));
 const {data}=await sb.from('pest_purchase_items').select('qty,unit_cost,line_no,pest_purchase_invoices!inner(created_at,supplier_id,pest_suppliers(name))').eq('product_id',pid);
 const rows=(data||[]).map(r=>({d:r.pest_purchase_invoices.created_at,ln:+r.line_no||0,sup:(r.pest_purchase_invoices.pest_suppliers&&r.pest_purchase_invoices.pest_suppliers.name)||'مورد',sid:r.pest_purchase_invoices.supplier_id,q:+r.qty||0,c:+r.unit_cost||0})).sort((a,b)=>{const x=String(b.d).localeCompare(String(a.d));return x!==0?x:(b.ln-a.ln);});
 const by={};rows.forEach(r=>{const x=by[r.sid]||(by[r.sid]={sup:r.sup,last:r.c,lastD:r.d,min:r.c,n:0});x.n++;if(r.c<x.min)x.min=r.c;});
 const sums=Object.values(by).sort((a,b)=>a.last-b.last);
 shell('أسعار الشراء',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📈 تاريخ أسعار الشراء</h2><div class="small" style="margin-bottom:10px"><b>${esc(pname)}</b></div>
 ${rows.length?`<h2 style="font-size:15px">ملخص لكل مورد</h2>`+sums.map(x=>`<div class="item" style="text-align:right"><b>${esc(x.sup)}</b><div class="cph">آخر سعر <b>${fmt(x.last)}</b> ج.م (${esc(fmtDate(x.lastD))}) · أقل سعر <b>${fmt(x.min)}</b> ج.م · ${x.n} شراء</div></div>`).join('')+`<h2 style="font-size:15px;margin-top:14px">كل عمليات الشراء</h2><table><tr><th>التاريخ</th><th>المورد</th><th>الكمية</th><th>سعر الوحدة</th></tr>`+rows.map(r=>`<tr><td>${esc(fmtDate(r.d))}</td><td>${esc(r.sup)}</td><td>${fmt(r.q)}</td><td><b>${fmt(r.c)}</b></td></tr>`).join('')+`</table>`:'<p class="small" style="text-align:center;padding:14px">لسه ماتشراش.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}
/* ---------------- PRICES PAGE (tabs + filter + incremental render + save all) ---------------- */
async function pricesPage(back){
 navEnter('pricesPage',()=>pricesPage(back));
 if(!can('price.base')){permDeny();return;}
 const [ps,{data:bc},{data:ws}]=await Promise.all([
  productsCached(),
  sb.from('pest_product_costs').select('product_id,buy_price'),
  sb.from('pest_v_warehouse_stock').select('product_id,qty')]);
 const BUY={};(bc||[]).forEach(r=>{BUY[r.product_id]=(r.buy_price==null?null:+r.buy_price);});
 const WH={};(ws||[]).forEach(r=>{WH[r.product_id]=+r.qty||0;});
 const list=(ps||[]).map(p=>({id:p.id,name:p.name,card:p.card||'pesticide',pack:+p.pack_qty||0,price:+p.price||0,buy:(BUY[p.id]==null?null:BUY[p.id]),qty:WH[p.id]||0}));
 const base={};list.forEach(r=>{base[r.id]={price:r.price,buy:r.buy};});
 const draft={};
 const canCost=can('cost.view');
 const PAGE=60;
 let curCard='pesticide',mode='nosell',term='',shown=PAGE;
 shell('أسعار الأصناف',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <div class="tabs" id="ctabs">${CARD_TABS.map((c,i)=>`<button class="tab${i===0?' sel':''}" data-c="${c[0]}">${esc(c[1])}</button>`).join('')}</div>
  <div class="tabs" id="mtabs" style="margin-top:8px"><button class="tab sel" data-m="nosell">اللي من غير سعر</button><button class="tab" data-m="all">الكل</button></div>
  <input id="pq" placeholder="🔍 ابحث بالاسم..." style="margin-top:10px" autocomplete="off">
  <div id="pcnt" class="cph" style="margin-top:8px"></div>
 </div>
 <div class="card">
  <div id="plist"></div>
 </div>
 <div style="position:sticky;bottom:8px;margin-top:10px;background:var(--card);border:1.5px solid var(--line);border-radius:16px;padding:10px">
  <button class="big go" id="saveall" style="width:100%;justify-content:center" disabled>احفظ كل الأسعار</button>
  <div id="smsg" class="cph" style="margin-top:6px;text-align:center">مفيش حفظ تلقائي — أي سعر بتغيّره بيتحفظ بس لما تدوس الزرار.</div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const host=document.getElementById('plist');
 const cntEl=document.getElementById('pcnt');
 const saveBtn=document.getElementById('saveall');
 const smsg=document.getElementById('smsg');
 const dOf=id=>draft[id]||{sell:base[id]?base[id].price:0,buy:base[id]?base[id].buy:null};
 const visible=()=>{const t=term.trim();return list.filter(r=>r.card===curCard&&(mode==='all'||!(r.price>0))&&(!t||r.name.includes(t)));};
 const rowHtml=r=>{const d=dOf(r.id);const val=r.qty*(d.sell||0);
  return `<div class="prow2" data-id="${r.id}" style="display:flex;gap:8px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)">
 <div style="flex:1;min-width:0"><b style="display:block;font-size:15px">${esc(r.name)}${(canCost&&d.buy>0&&d.sell>0&&d.sell<d.buy)?' <span style="color:var(--redInk);font-size:11px;font-weight:800">⚠ أقل من التكلفة</span>':''}</b><div class="cph">${r.pack?'الكرتونة '+fmt(r.pack)+' · ':''}الرصيد ${qtyW(r.qty)}</div></div>
 ${canCost?`<div style="flex:0 0 74px;text-align:center"><span class="small">شراء</span><input class="ib" data-id="${r.id}" type="number" min="0" step="0.25" inputmode="decimal" value="${d.buy!=null?d.buy:''}" placeholder="—" style="width:100%;padding:8px 4px"></div>`:''}
 <div style="flex:0 0 84px;text-align:center"><span class="small">بيع</span><input class="is" data-id="${r.id}" type="number" min="0" step="0.5" inputmode="decimal" value="${d.sell>0?d.sell:''}" placeholder="—" style="width:100%;padding:8px 4px"></div>
 <div style="flex:0 0 68px;text-align:left"><span class="small">القيمة</span><b class="pv">${fmt(val)}</b></div>
 </div>`;};
 const changed=()=>{const out=[];Object.keys(draft).forEach(id=>{const b=base[id],r=list.find(x=>x.id===id);if(!b||!r)return;const d=draft[id];const sellCh=Math.abs((d.sell||0)-b.price)>0.001;const buyCh=(d.buy!=null)&&(b.buy==null||Math.abs(d.buy-b.buy)>0.001);if(sellCh||buyCh)out.push({id,name:r.name,sell:d.sell||0,buy:d.buy,sellCh,buyCh,old:{price:b.price,buy:b.buy}});});return out;};
 const updSave=()=>{const n=changed().length;saveBtn.disabled=!n;saveBtn.textContent=n?`احفظ كل الأسعار (${n} صنف)`:'احفظ كل الأسعار';};
 const wireRow=el=>{const id=el.dataset.id;const is=el.querySelector('.is'),ib=el.querySelector('.ib');
  if(is)is.oninput=()=>{const d=draft[id]||{sell:base[id]?base[id].price:0,buy:base[id]?base[id].buy:null};d.sell=(is.value===''?0:+is.value);draft[id]=d;const pv=el.querySelector('.pv');const r=list.find(x=>x.id===id);if(pv&&r)pv.textContent=fmt(r.qty*(d.sell||0));updSave();};
  if(ib)ib.oninput=()=>{const d=draft[id]||{sell:base[id]?base[id].price:0,buy:base[id]?base[id].buy:null};d.buy=(ib.value===''?null:+ib.value);draft[id]=d;updSave();};
 };
 const draw=()=>{
  const rows=visible();
  const slice=rows.slice(0,shown);
  host.innerHTML=slice.length?slice.map(rowHtml).join(''):'<p class="small" style="text-align:center;padding:14px">مفيش أصناف بالفلتر ده.</p>';
  if(rows.length>shown){const b=document.createElement('button');b.className='big';b.id='more';b.style.cssText='margin-top:12px;padding:12px;font-size:15px;justify-content:center;width:100%';b.textContent='شوف المزيد ('+fmt(rows.length-shown)+' صنف)';b.onclick=()=>{shown+=PAGE*2;draw();};host.appendChild(b);}
  host.querySelectorAll('.prow2').forEach(wireRow);
  const noPrice=list.filter(r=>r.card===curCard&&!(r.price>0)).length;
  const cname=(CARD_TABS.find(c=>c[0]===curCard)||['',''])[1];
  const lowCnt=list.filter(r=>r.card===curCard&&r.buy>0&&r.price>0&&r.price<r.buy).length;
  cntEl.textContent=`${cname}: ${fmt(rows.length)} صنف · معروض ${fmt(slice.length)} · ${fmt(noPrice)} من غير سعر بيع`+(lowCnt?` · ⚠ ${fmt(lowCnt)} سعر أقل من التكلفة`:'');
  updSave();
 };
 document.querySelectorAll('#ctabs .tab').forEach(b=>b.onclick=()=>{curCard=b.dataset.c;document.querySelectorAll('#ctabs .tab').forEach(x=>x.classList.toggle('sel',x===b));shown=PAGE;draw();});
 document.querySelectorAll('#mtabs .tab').forEach(b=>b.onclick=()=>{mode=b.dataset.m;document.querySelectorAll('#mtabs .tab').forEach(x=>x.classList.toggle('sel',x===b));shown=PAGE;draw();});
 let tmr=null;
 document.getElementById('pq').oninput=e=>{clearTimeout(tmr);const v=e.target.value;tmr=setTimeout(()=>{term=v;shown=PAGE;draw();},250);};
 saveBtn.onclick=async()=>{
  const ch=changed();if(!ch.length)return;
  saveBtn.disabled=true;saveBtn.textContent='بيحفظ…';
  const now=new Date().toISOString();
  const sellCh=ch.filter(c=>c.sellCh);let err=null;
  for(let i=0;i<sellCh.length;i+=8){
   const batch=sellCh.slice(i,i+8);
   const res=await Promise.all(batch.map(c=>sb.from('pest_products').update({price:c.sell,price_manual:true,price_changed_at:now}).eq('id',c.id)));
   const bad=res.find(r=>r&&r.error);if(bad){err=bad.error;break;}
  }
  if(err){smsg.innerHTML='<span style="color:var(--redInk)">ما اتحفظش: '+esc(err.message)+'</span>';updSave();return;}
  const buys=ch.filter(c=>c.buyCh).map(c=>({product_id:c.id,buy_price:c.buy,updated_at:now}));
  if(buys.length){const {error}=await sb.from('pest_product_costs').upsert(buys,{onConflict:'product_id'});if(error){smsg.innerHTML='<span style="color:var(--redInk)">أسعار الشراء ما اتحفظتش: '+esc(error.message)+'</span>';updSave();return;}}
  try{await sb.from('pest_audit_log').insert(ch.map(c=>({action:'price_change',actor:(me&&me.id)||null,actor_name:(profile&&profile.display_name)||'',details:{product_id:c.id,product:c.name,old_price:c.old.price,new_price:c.sellCh?c.sell:c.old.price,old_buy:c.old.buy,new_buy:c.buyCh?c.buy:c.old.buy,from:'prices'}})));}catch(e){}
  ch.forEach(c=>{base[c.id]={price:c.sellCh?c.sell:base[c.id].price,buy:c.buyCh?c.buy:base[c.id].buy};const r=list.find(x=>x.id===c.id);if(r){if(c.sellCh)r.price=c.sell;if(c.buyCh)r.buy=c.buy;}delete draft[c.id];});
  invalidateProducts();
  smsg.innerHTML=`<span style="color:var(--gd)">اتحفظ ${fmt(ch.length)} صنف ✓</span>`;
  if(mode==='nosell')draw();else{draw();}
 };
 draw();
}

async function addProd(back){
 navEnter('addProd',()=>addProd(back));
 const [{data},{data:__bi},{data:__bc}]=await Promise.all([sb.from('pest_products').select('*').order('name'),sb.from('pest_purchase_items').select('product_id,unit_cost,line_no,pest_purchase_invoices!inner(created_at,pest_suppliers(name))'),sb.from('pest_product_costs').select('product_id,buy_price')]);
 const LASTB={};(__bi||[]).forEach(r=>{const d=String(r.pest_purchase_invoices.created_at),ln=+r.line_no||0,o=LASTB[r.product_id];if(!o||d>o.d||(d===o.d&&ln>=o.ln))LASTB[r.product_id]={d,ln,c:+r.unit_cost||0,sup:(r.pest_purchase_invoices.pest_suppliers&&r.pest_purchase_invoices.pest_suppliers.name)||'مورد'};});
 const BUYC={};(__bc||[]).forEach(r=>{BUYC[r.product_id]=+r.buy_price||0;});
 const lastTxt=pid=>{const x=LASTB[pid];return x?('آخر شراء <b>'+fmt(x.c)+'</b> ج.م · '+esc(x.sup)+' · '+esc(fmtDate(x.d))):'لسه ماتشراش';};
 shell('المخزن',`<button class="back" id="bk">→ رجوع</button>
 ${profile.role==='owner'?`<div class="card"><h2>سعر صنف</h2>
 <button class="big go" id="sp-all" style="margin-bottom:10px;padding:12px;font-size:15px;justify-content:center">💰 شاشة الأسعار (كل الأصناف مرة واحدة)</button>
 <label>الصنف (اختار من القايمة)</label><input type="hidden" id="sp-pid"><div id="sp-host"></div>
 <div id="sp-info" class="small" style="margin:8px 0"></div>
 <label>سعر البيع</label><input id="sp-pr" type="number" min="0" step="0.5" inputmode="decimal">
 <div id="sp-msg"></div>
 <button class="big go" id="sp-go">احفظ السعر</button>
 <button class="big" id="sp-new" style="margin-top:10px;padding:12px;justify-content:center">➕ صنف جديد مش في القايمة</button>
 <div id="sp-newbox" style="display:none;margin-top:10px"><h2>صنف جديد</h2>
 <label>اسم المنتج</label><input id="p-n">
 <label>الوحدة (زجاجة، لتر، كجم...)</label><input id="p-u" value="عبوة">
 <label>سعر البيع</label><input id="p-p" type="number" min="0" step="0.5" inputmode="decimal">
 <label>عدد العبوات في الكرتونة (اختياري)</label><input id="p-k" type="number" min="0" step="1" inputmode="numeric" placeholder="مثال 12">
 <label>الكارت</label><select id="p-card">${CARD_TABS.map(c=>`<option value="${c[0]}">${esc(c[1])}</option>`).join('')}</select>
 <div id="pm"></div>
 <button class="big go" id="p-s">إضافة</button>
 </div></div>`:`<div class="card"><h2>إضافة منتج</h2>
 <label>اسم المنتج</label><input id="p-n">
 <label>الوحدة (زجاجة، لتر، كجم...)</label><input id="p-u" value="عبوة">
 <label>سعر البيع</label><input id="p-p" type="number" min="0" step="0.5" inputmode="decimal">
 <label>عدد العبوات في الكرتونة (اختياري)</label><input id="p-k" type="number" min="0" step="1" inputmode="numeric" placeholder="مثال 12">
 <label>الكارت</label><select id="p-card">${CARD_TABS.map(c=>`<option value="${c[0]}">${esc(c[1])}</option>`).join('')}</select>
 <div id="pm"></div>
 <button class="big go" id="p-s">إضافة</button>
 </div>`}
 <div class="card"><h2>المنتجات (${(data||[]).length})${(data||[]).filter(x=>!(+x.price>0)).length?' · '+(data||[]).filter(x=>!(+x.price>0)).length+' من غير سعر':''}</h2>
 <input id="pr-q" placeholder="🔍 ابحث بالاسم..." style="margin-bottom:10px">
 ${data&&data.length?`<div class="plist">`+data.map(p=>`<div class="prw" data-n="${esc(p.name)}"><div class="pn">${esc(p.name)}${(+p.price>0)?'':' <span class="cph" style="color:var(--redInk)">من غير سعر</span>'}</div><div class="cph">${lastTxt(p.id)}</div><div class="pf">${profile.role==='owner'?`<div><span class="small">سعر الشراء</span><input class="bp" data-id="${p.id}" type="number" min="0" step="0.25" inputmode="decimal" value="${BUYC[p.id]!=null?BUYC[p.id]:''}" placeholder="—"></div><div><span class="small">سعر البيع</span><input class="pp" data-id="${p.id}" type="number" min="0" step="0.5" inputmode="decimal" value="${+p.price||0}"></div><div><span class="small">عبوات/كرتونة</span><input class="pkq" data-id="${p.id}" type="number" min="0" step="1" inputmode="numeric" value="${+p.pack_qty||''}" placeholder="—"></div>`:`<div><span class="small">السعر</span><b>${fmt(p.price)}</b></div><div><span class="small">عبوات/كرتونة</span><b>${+p.pack_qty||'—'}</b></div>`}</div>${profile.role==='owner'?`<div class="pbtns"><button class="mini ps" data-id="${p.id}">حفظ السعر</button><button class="mini bh" data-id="${p.id}">📈 تاريخ الشراء</button></div>`:''}</div>`).join('')+`</div>${profile.role==='owner'?'<p class="small" style="margin-top:8px">أي تغيير في السعر بيتسجل في سجل التغييرات بالسعر القديم والجديد واسمك والوقت.</p>':''}`:''}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.ps').forEach(b=>b.onclick=async()=>{
 const p=(data||[]).find(x=>x.id===b.dataset.id);
 const inp=document.querySelector('.pp[data-id="'+b.dataset.id+'"]');
 const nv=+inp.value;
 const kEl=document.querySelector('.pkq[data-id="'+b.dataset.id+'"]');
 const nk=kEl?Math.max(0,Math.floor(+kEl.value||0)):null;
 if(!p||!(nv>=0)){document.getElementById('pm').innerHTML='<div class="msg err">اكتب سعر صحيح.</div>';return;}
 const priceSame=Math.abs(nv-(+p.price||0))<0.001;
 const packSame=(nk===null)||(nk===(+p.pack_qty||0));
 const bEl=document.querySelector('.bp[data-id="'+b.dataset.id+'"]');
 const nb=(bEl&&bEl.value!=='')?+bEl.value:null;
 const oldB=BUYC[p.id]!=null?BUYC[p.id]:null;
 const buyChanged=nb!=null&&(oldB===null||Math.abs(nb-oldB)>0.001);
 if(priceSame&&packSame&&!buyChanged){document.getElementById('pm').innerHTML='<div class="msg ok">زي ما هو.</div>';return;}
 const upd={price:nv,price_manual:true,price_changed_at:new Date().toISOString()};if(nk!==null)upd.pack_qty=nk||null;
 const {error}=await sb.from('pest_products').update(upd).eq('id',p.id);
 if(error){document.getElementById('pm').innerHTML='<div class="msg err">ما اتغيرش: '+esc(error.message)+'</div>';return;}
 if(buyChanged){
  const {error:eb}=await sb.from('pest_product_costs').upsert({product_id:p.id,buy_price:nb,updated_at:new Date().toISOString()},{onConflict:'product_id'});
  if(eb){document.getElementById('pm').innerHTML='<div class="msg err">سعر الشراء ما اتغيرش: '+esc(eb.message)+'</div>';return;}
  try{await sb.from('pest_audit_log').insert({action:'buy_price_change',actor:me.id,actor_name:profile.display_name||'',details:{product_id:p.id,product:p.name,old_buy:oldB,new_buy:nb}});}catch(e){}
 }
 if(!priceSame)try{await sb.from('pest_audit_log').insert({action:'price_change',actor:me.id,actor_name:profile.display_name||'',details:{product_id:p.id,product:p.name,old_price:+p.price||0,new_price:nv}});}catch(e){}
 await reloadRefs(); addProd(back);
 });
 const __nm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 document.querySelectorAll('.bh').forEach(b=>b.onclick=()=>{const p=(data||[]).find(x=>x.id===b.dataset.id);buyHist(p.id,p.name,()=>addProd(back));});
 {const __spa=document.getElementById('sp-all');if(__spa)__spa.onclick=()=>pricesPage(()=>addProd(back));}
 document.getElementById('pr-q').oninput=e=>{const t=__nm(e.target.value.trim());document.querySelectorAll('.prw').forEach(r=>{r.style.display=(!t||__nm(r.dataset.n).includes(t))?'':'none';});};
 if(profile.role==='owner'){
 const sph=document.getElementById('sp-pid');
 const sopts=(data||[]).map(p=>({v:p.id,label:p.name,sub:(+p.price>0)?(fmt(p.price)+' ج.م'):'من غير سعر'}));
 document.getElementById('sp-host').appendChild(picker(sph,sopts,o=>{const p=(data||[]).find(x=>x.id===o.v);document.getElementById('sp-info').innerHTML='الوحدة: <b>'+esc(p.unit||'عبوة')+'</b> · عدد العبوات في الكرتونة: <b>'+(p.pack_qty?fmt(p.pack_qty):'—')+'</b> · السعر الحالي: <b>'+((+p.price>0)?fmt(p.price)+' ج.م':'لسه من غير سعر')+'</b><br>'+lastTxt(p.id)+(LASTB[p.id]?' <button type="button" class="mini" id="sp-bh">📈 تاريخ الشراء</button>':'');const __bh=document.getElementById('sp-bh');if(__bh)__bh.onclick=()=>buyHist(p.id,p.name,()=>addProd(back));document.getElementById('sp-pr').value=(+p.price>0)?p.price:'';document.getElementById('sp-msg').innerHTML='';},'اختار الصنف'));
 document.getElementById('sp-new').onclick=()=>{const b=document.getElementById('sp-newbox');b.style.display=b.style.display==='none'?'block':'none';};
 document.getElementById('sp-go').onclick=async()=>{
  const m=document.getElementById('sp-msg');const pid=sph.value;const p=(data||[]).find(x=>x.id===pid);
  if(!p){m.innerHTML='<div class="msg err">اختار الصنف الأول.</div>';return;}
  const raw=document.getElementById('sp-pr').value;const nv=+raw;
  if(raw===''||!(nv>0)){m.innerHTML='<div class="msg err">اكتب سعر أكبر من صفر.</div>';return;}
  if(Math.abs(nv-(+p.price||0))<0.001){m.innerHTML='<div class="msg ok">زي ما هو.</div>';return;}
  const {error}=await sb.from('pest_products').update({price:nv,price_manual:true,price_changed_at:new Date().toISOString()}).eq('id',p.id);
  if(error){m.innerHTML='<div class="msg err">ما اتغيرش: '+esc(error.message)+'</div>';return;}
  try{await sb.from('pest_audit_log').insert({action:'price_change',actor:me.id,actor_name:profile.display_name||'',details:{product_id:p.id,product:p.name,old_price:+p.price||0,new_price:nv}});}catch(e){}
  await reloadRefs(); addProd(back);
 };
 }
 document.getElementById('p-s').onclick=async()=>{
 const name=document.getElementById('p-n').value.trim();
 if(!name){document.getElementById('pm').innerHTML='<div class="msg err">اكتب اسم المنتج.</div>';return;}
 const pkN=Math.max(0,Math.floor(+document.getElementById('p-k').value||0));
 const {error}=await sb.from('pest_products').insert({name,unit:document.getElementById('p-u').value.trim()||'عبوة',price:+document.getElementById('p-p').value||0,pack_qty:pkN||null,card:(document.getElementById('p-card')||{}).value||'pesticide'});
 if(error){document.getElementById('pm').innerHTML='<div class="msg err">ما اتضافش: '+esc(error.message)+'</div>';return;}
 await reloadRefs(); addProd(back);
 };
}

/* ---------------- INVOICES BY DAY ---------------- */
const FOLDER_SVG='<svg viewBox="0 0 24 24" fill="none"><path d="M3 7.1A2.6 2.6 0 0 1 5.6 4.5h3.2c.8 0 1.5.3 2 .9l.9.9c.4.4.9.6 1.5.6h5.2A2.6 2.6 0 0 1 21 9.5v7.9a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 17.4V7.1z" fill="var(--g)"/><path d="M3 11.2h18v6.2a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 17.4v-6.2z" fill="#ffffff" opacity=".26"/></svg>';
const PDF_SVG='<svg viewBox="0 0 24 24" fill="none" width="26" height="26"><path d="M6.5 3.2h7.2l5.1 5.1v12A1.7 1.7 0 0 1 17.1 22H6.5a1.7 1.7 0 0 1-1.7-1.7V4.9a1.7 1.7 0 0 1 1.7-1.7z" fill="var(--gl)" stroke="var(--g)" stroke-width="1.6"/><path d="M13.4 3.4v5.1h5.2" stroke="var(--g)" stroke-width="1.6"/><text x="12" y="18" text-anchor="middle" font-size="5.6" font-weight="700" fill="var(--g)" font-family="Cairo,Arial"></text></svg>';
function dayLabel(d){
 const today=cairoDay(new Date());
 const yd=cairoDay(new Date(Date.now()-86400000));
 const nice=new Intl.DateTimeFormat('ar-EG',{timeZone:'Africa/Cairo',weekday:'long',day:'numeric',month:'long',numberingSystem:'latn'}).format(new Date(d+'T12:00:00Z'));
 if(d===today)return {t:'النهاردة',s:nice,today:true};
 if(d===yd)return {t:'امبارح',s:nice,today:false};
 return {t:nice,s:'',today:false};
}
/* تأكيد التسليم: بينزل الكميات من رصيد العربية (مش من المخزن) */
async function deliverInvoice(invId){
 const {data:inv,error:e0}=await sb.from('pest_invoices').select('id,truck_id,delivered,pest_trucks(name)').eq('id',invId).single();
 if(e0||!inv)return {ok:false,msg:'الفاتورة مش موجودة.'};
 if(inv.delivered)return {ok:true};
 const [{data:its},{data:stk}]=await Promise.all([
 sb.from('pest_invoice_items').select('product_id,qty,pest_products(name,unit,pack_qty)').eq('invoice_id',invId),
 sb.from('pest_v_truck_stock').select('product_id,qty,name,unit').eq('truck_id',inv.truck_id)]);
 const have={};(stk||[]).forEach(r=>{have[r.product_id]=+r.qty||0;});
 const short=(its||[]).filter(it=>(have[it.product_id]||0)+0.001<+it.qty);
 if(short.length){
 const lines=short.map(it=>'• '+((it.pest_products&&it.pest_products.name)||'')+': محتاج '+qtyW(it.qty)+' والمتاح على العربية '+qtyW(have[it.product_id]||0));
 return {ok:false,msg:'مش هينفع تسليم دلوقتي، البضاعة دي لسه ما اتحملتش على العربية:\n'+lines.join('\n')+'\n\nحمّل العربية من المخزن الأول وبعدين ارجع دوس تسليم.'};
 }
 const {error}=await sb.from('pest_invoices').update({delivered:true}).eq('id',invId);
 if(error)return {ok:false,msg:'التسليم ما اتسجلش: '+error.message};
 try{
 const __u=(await roleUids('owner')).concat(await roleUids('storekeeper'));
 await notify(__u,'delivered','فاتورة اتسلمت ✅',((inv.pest_trucks&&inv.pest_trucks.name)||'عربية')+' · بواسطة '+(profile.display_name||''),invId,null);
 await notifyLowStock(inv.truck_id,(inv.pest_trucks&&inv.pest_trucks.name)||'عربية',(its||[]).map(x=>x.product_id));
 }catch(e){}
 return {ok:true};
}
async function invoicesByDay(back){ if(!can('invoices.view')){permDeny();return;}
 navEnter('invoicesByDay',()=>invoicesByDay(back));

 let q=sb.from('pest_invoices').select('id,invoice_no,total,paid_amount,payment_type,pay_method,created_at,truck_id,delivered,canceled,pest_customers(name),pest_trucks(name)').order('created_at',{ascending:false}).limit(500);
 if(profile.role==='sales'&&profile.truck_id)q=q.eq('truck_id',profile.truck_id);
 const {data,error}=await q;
 if(error){shell('الفواتير',`<button class="back" id="bk">→ رجوع</button><div class="card"><div class="msg err">الفواتير ما نزلتش: ${esc(error.message)}</div></div>`);document.getElementById('bk').onclick=navBack;return;}
 const list=data||[];
 window.__cnByDay={};
 if(profile.role!=='sales'){try{const {data:cd}=await sb.from('pest_credit_notes').select('total,created_at');(cd||[]).forEach(c=>{const d=cairoDay(new Date(c.created_at));window.__cnByDay[d]=(window.__cnByDay[d]||0)+ +c.total;});}catch(e){}}
 const groups={};
 list.forEach(i=>{const d=cairoDay(new Date(i.created_at));(groups[d]=groups[d]||[]).push(i);});
 const days=Object.keys(groups).sort().reverse();
 shell('الفواتير',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>الفواتير بالأيام (${days.length} يوم)</h2>
 <p class="small" style="margin-bottom:14px">اضغط على اليوم تشوف فواتيره، وجنب كل فاتورة زرار ملف.</p>
 ${days.length?days.map((d,ix)=>{const g=groups[d];const live=g.filter(i=>!i.canceled);const cnd=(window.__cnByDay&&window.__cnByDay[d])||0;const tot=live.reduce((t,i)=>t+ +i.total,0)-cnd;const pend=live.filter(i=>!i.delivered).length;const canc=g.length-live.length;const lb=dayLabel(d);return `<button class="fold${lb.today?' today':''}" data-i="${ix}">
 <span class="fico">${FOLDER_SVG}</span>
 <span class="fmain"><b>${esc(lb.t)}</b><small>${lb.s?esc(lb.s)+' · ':''}${live.length} فاتورة${pend?' · ⏳ '+pend+' مستنية تسليم':''}${canc?' · ❌ '+canc+' ملغية':''}${cnd?' · ↩️ دائن -'+fmt(cnd):''}</small></span>
 <span class="famt">${money(tot)}</span>
 <span class="fchev">‹</span>
 </button>`}).join(''):'<p class="small" style="text-align:center;padding:14px">مفيش فواتير لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.fold').forEach(b=>b.onclick=()=>{const d=days[+b.dataset.i];invoicesDay(d,groups[d],back);});
}
async function invoicesDay(day,invs,back){
 navEnter('invoicesDay',()=>invoicesDay(day, invs, back));
 const live=invs.filter(i=>!i.canceled);
 let cnd=0;
 if(profile.role!=='sales'){try{const {data:cd}=await sb.from('pest_credit_notes').select('total,created_at');cnd=(cd||[]).filter(c=>cairoDay(new Date(c.created_at))===day).reduce((t,c)=>t+ +c.total,0);}catch(e){}}
 const tot=live.reduce((t,i)=>t+ +i.total,0)-cnd;
 const pend=live.filter(i=>!i.delivered);
 const pendTot=pend.reduce((t,i)=>t+ +i.total,0);
 const lb=dayLabel(day);
 const showTruck=profile.role!=='sales';
 shell('فواتير اليوم',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${esc(lb.t)}${lb.s?' · '+esc(lb.s):''}</h2>
 <div class="stats" style="margin-bottom:12px">
 <div class="stat"><div class="v">${live.length}</div><div class="l">فاتورة</div></div>
 <div class="stat"><div class="v">${money(tot)}</div><div class="l">إجمالي اليوم${cnd?' بعد خصم الدائن':''}</div></div>
 </div>
 ${cnd?`<div class="cph" style="margin-bottom:10px;color:var(--redInk);font-weight:700">↩️ اتخصم من النهاردة إشعارات دائن بقيمة ${money(cnd)} (محسوبة يوم إصدار الإشعار)</div>`:''}
 ${pend.length?`<div class="msg" style="background:var(--accBg);color:var(--accInk);margin-bottom:12px">⏳ ${pend.length} فاتورة لسه ما اتسلمتش (${money(pendTot)})، مش محسوبة في مبيعات اليوم ولا في رصيد العربية.</div>`:''}
 <table><tr><th>رقم</th><th>العميل</th><th>القيمة</th><th>المدفوع</th><th>الباقي</th><th>ملف</th></tr>
 ${invs.map((i,ix)=>{const pd=i.payment_type==='cash'?+i.total:+(i.paid_amount||0);const rm=+i.total-pd;return `<tr>
 <td>${i.invoice_no}${i.canceled?'<div class="cph" style="color:var(--redInk);font-weight:800">❌ ملغية</div>':(i.delivered?'':'<div class="cph" style="color:var(--accInk);font-weight:800">⏳ مستنية تسليم</div>')}</td>
 <td>${esc(i.pest_customers?i.pest_customers.name:'')}${showTruck?`<div class="cph">${esc((i.pest_trucks&&i.pest_trucks.name)||'')}</div>`:''}</td>
 <td><b>${fmt(i.total)}</b></td>
 <td>${fmt(pd)}<div class="cph">${PAY[i.pay_method]||'كاش'}</div></td>
 <td>${rm>0.001?`<b style="color:#c00">${fmt(rm)}</b>`:'✔'}</td>
 <td style="white-space:nowrap">${(!i.delivered&&!i.canceled)?`<button class="dlv" data-i="${ix}">تسليم</button>`:''}<button class="pdfb" data-i="${ix}" title="فاتورة ملف">${PDF_SVG}</button><button class="opn" data-i="${ix}" style="font-size:13px">فتح</button></td>
 </tr>`}).join('')}
 </table>
 </div>`);
 document.getElementById('bk').onclick=()=>invoicesByDay(back);
 document.querySelectorAll('.pdfb').forEach(b=>b.onclick=async()=>{
 const i=invs[+b.dataset.i];
 const {data:inv}=await sb.from('pest_invoices').select('*, pest_customers(name,phone,area), pest_trucks(name)').eq('id',i.id).single();
 const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').eq('invoice_id',i.id);
 shareInvoice(inv,its||[]);
 });
 document.querySelectorAll('.opn').forEach(b=>b.onclick=()=>{const i=invs[+b.dataset.i];invoiceDetail(i.id,()=>invoicesDay(day,invs,back));});
 document.querySelectorAll('.dlv').forEach(b=>b.onclick=async()=>{
 const i=invs[+b.dataset.i];
 b.disabled=true;
 const r=await deliverInvoice(i.id);
 if(!r.ok){b.disabled=false;alert(r.msg);return;}
 i.delivered=true;
 invoicesDay(day,invs,back);
 });
}


/* ---------------- INVOICE ACTIONS (edit / cancel / credit / audit) ---------------- */
async function auditLog(action,invoiceId,details){
 try{await sb.from('pest_audit_log').insert({action,invoice_id:invoiceId||null,actor:me.id,actor_name:profile.display_name||'',details:details||{}});}catch(e){}
}
async function roleUids(role){try{const {data}=await sb.from('pest_profiles').select('user_id').eq('role',role);return (data||[]).map(r=>r.user_id);}catch(e){return [];}}
async function truckRepUids(truckId){try{const {data}=await sb.from('pest_profiles').select('user_id').eq('role','sales').eq('truck_id',truckId);return (data||[]).map(r=>r.user_id);}catch(e){return [];}}
async function notify(uids,type,title,body,invoiceId,taskId){
 try{
 const us=[...new Set((uids||[]).filter(u=>u&&u!==me.id))];
 if(!us.length)return;
 const {error}=await sb.rpc('pest_notify',{p_users:us,p_type:type,p_title:title,p_body:body||'',p_invoice:invoiceId||null,p_task:taskId||null});
 if(error)console.warn('notify failed',error.message);
 }catch(e){console.warn('notify',e);}
}
async function uploadVoice(blob,target,ext){
 const path=target+'/'+(crypto.randomUUID?crypto.randomUUID():('v'+Date.now()+Math.random().toString(36).slice(2)))+'.'+(ext||'webm');
 const {error}=await sb.storage.from('pest-voice').upload(path,blob,{contentType:blob.type||'audio/webm'});
 if(error)throw error;
 return path;
}
async function playVoice(path){
 try{
 const {data,error}=await sb.storage.from('pest-voice').createSignedUrl(path,3600);
 if(error||!data||!data.signedUrl){alert('الصوت مش متاح دلوقتي.');return;}
 const a=new Audio(data.signedUrl); await a.play();
 }catch(e){alert('الصوت مش اتشغل.');}
}
function attachVoiceRecorder(hostId){
 const host=document.getElementById(hostId); if(!host)return;
 window.__voice=null;
 host.innerHTML=`<button id="vrec" style="padding:10px 14px;border-radius:14px;border:1.5px solid var(--g);background:var(--card);color:var(--g);font-family:inherit;font-size:15px;font-weight:800;cursor:pointer">🎙️ سجّل رسالة صوتية</button><div id="vprev"></div>`;
 const btn=document.getElementById('vrec'), prev=document.getElementById('vprev');
 let rec=null,chunks=[],stream=null,t0=0,timer=null;
 btn.onclick=async()=>{
 if(rec&&rec.state==='recording'){ try{rec.stop();}catch(e){} return; }
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||typeof MediaRecorder==='undefined'){ prev.innerHTML='<div class="msg err">الموبايل ده مش بيدعم التسجيل من المتصفح.</div>'; return; }
 try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }
 catch(e){ prev.innerHTML='<div class="msg err">الميكروفون مش متاح. لازم تسمح للموقع باستخدام الميكروفون من إعدادات المتصفح.</div>'; return; }
 let mt='';
 try{
 if(MediaRecorder.isTypeSupported){
 if(MediaRecorder.isTypeSupported('audio/webm;codecs=opus'))mt='audio/webm;codecs=opus';
 else if(MediaRecorder.isTypeSupported('audio/mp4'))mt='audio/mp4';
 else if(MediaRecorder.isTypeSupported('audio/webm'))mt='audio/webm';
 }
 }catch(e){}
 try{ rec=mt?new MediaRecorder(stream,{mimeType:mt}):new MediaRecorder(stream); }catch(e){ try{rec=new MediaRecorder(stream);}catch(e2){ prev.innerHTML='<div class="msg err">التسجيل مش شغال على المتصفح ده.</div>'; return; } }
 chunks=[];
 rec.ondataavailable=e=>{ if(e.data&&e.data.size)chunks.push(e.data); };
 rec.onstop=()=>{
 clearInterval(timer);
 const dur=Math.max(1,Math.round((Date.now()-t0)/1000));
 const type=rec.mimeType||mt||'audio/webm';
 const blob=new Blob(chunks,{type});
 const url=URL.createObjectURL(blob);
 const ext=type.indexOf('mp4')>=0?'m4a':'webm';
 window.__voice={blob,dur,ext};
 prev.innerHTML=`<audio controls src="${url}" style="width:100%;margin-top:8px"></audio>
 <div class="cph">مدة التسجيل: ${dur} ثانية</div>
 <button id="vrr" style="margin-top:6px;padding:8px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:14px;cursor:pointer">🔄 سجّل تاني</button>`;
 document.getElementById('vrr').onclick=()=>{window.__voice=null;prev.innerHTML='';btn.textContent='🎙️ سجّل رسالة صوتية';};
 btn.textContent='🎙️ سجّل من جديد';
 if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
 };
 rec.start(); t0=Date.now();
 btn.textContent='⏹️ وقّف التسجيل';
 timer=setInterval(()=>{const sec=Math.round((Date.now()-t0)/1000);btn.textContent='⏹️ وقّف التسجيل ('+sec+'ث)';},500);
 };
}
async function notifyLowStock(truckId,truckName,pids){
 try{
 if(!truckId)return;
 const {data:stk}=await sb.from('pest_v_truck_stock').select('product_id,name,qty,unit').eq('truck_id',truckId);
 let out=(stk||[]).filter(r=>+r.qty<=0.001);
 if(pids&&pids.length)out=out.filter(r=>pids.indexOf(r.product_id)>=0);
 if(!out.length)return;
 const u=(await roleUids('owner')).concat(await roleUids('storekeeper'));
 await notify(u,'stock_low','صنف خلص من '+(truckName||'عربية')+' ⚠️',out.map(r=>r.name).join('، ')+' — رصيد العربية صفر، حمّل من المخزن.',null,null);
 }catch(e){}
}
/* ---------------- طباعة حرارية (RawBT) ---------------- */
function paperWidth(){try{return localStorage.getItem('pest_paper')==='58'?384:576;}catch(e){return 576;}}
let __rcptLogo=null;
function rcptLogo(){
 if(!__rcptLogo){
  __rcptLogo=new Promise(res=>{
   try{
    const S=128, cv=document.createElement('canvas'); cv.width=cv.height=S;
    const c=cv.getContext('2d');
    c.fillStyle='#000';
    c.beginPath(); c.moveTo(S/2,S*0.10);
    c.bezierCurveTo(S*0.83,S*0.42,S*0.85,S*0.55,S*0.85,S*0.62);
    c.arc(S/2,S*0.62,S*0.35,0,Math.PI); c.closePath(); c.fill();
    c.globalCompositeOperation='destination-out';
    c.beginPath(); c.moveTo(S/2,S*0.30);
    c.bezierCurveTo(S*0.66,S*0.48,S*0.67,S*0.55,S*0.67,S*0.60);
    c.arc(S/2,S*0.60,S*0.17,0,Math.PI); c.closePath(); c.fill();
    c.globalCompositeOperation='source-over';
    const im=new Image(); im.onload=()=>res(im); im.onerror=()=>res(null); im.src=cv.toDataURL('image/png');
   }catch(e){res(null);}
  });
 }
 return __rcptLogo;
}
async function buildReceipt(inv,its,W){
 const pad=W===384?14:18, rowH=W===384?36:40, headH=W===384?170:190, footH=W===384?150:170;
 const items=(its||[]);
 const cv=document.createElement('canvas'); const c=cv.getContext('2d');
 const extra=items.filter(it=>+((it.pest_products||{}).pack_qty)>0).length*(W===384?13:15);
 const H=pad*2+headH+items.length*rowH+footH+extra;
 cv.width=W; cv.height=H;
 c.fillStyle='#fff'; c.fillRect(0,0,W,H); c.fillStyle='#000';
 const F=(sz,w)=>`${w||700} ${sz}px 'Cairo','PlexArabic',Tahoma,Arial,sans-serif`;
 const R=W-pad; let y=pad+(W===384?24:28);
 const lg=await rcptLogo();
 if(lg){const ls=W===384?40:52; c.drawImage(lg,Math.round((W-ls)/2),Math.round(y-ls/2),ls,ls); y+=ls-6;}
 c.textAlign='center'; c.font=F(W===384?18:22,800); c.fillText(COMPANY,W/2,y); y+=W===384?26:30;
 c.font=F(W===384?12:14,600); c.fillText('فاتورة رقم '+inv.invoice_no,W/2,y); y+=W===384?20:22;
 c.textAlign='right'; c.font=F(W===384?12:13,500);
 c.fillText(fmtDT(inv.created_at),R,y); y+=W===384?17:19;
 c.fillText('العميل: '+((inv.pest_customers&&inv.pest_customers.name)||''),R,y); y+=W===384?17:19;
 if(inv.pest_customers&&inv.pest_customers.phone){c.fillText('موبايل: '+inv.pest_customers.phone,R,y); y+=W===384?17:19;}
 c.setLineDash([3,3]); c.beginPath(); c.moveTo(pad,y); c.lineTo(R,y); c.strokeStyle='#000'; c.lineWidth=1; c.stroke(); c.setLineDash([]); y+=W===384?15:17;
 items.forEach(it=>{
  const nm=(it.pest_products&&it.pest_products.name)||'صنف';
  const q=+it.qty||0, pr=+it.unit_price||0;
  const pk=+((it.pest_products&&it.pest_products.pack_qty)||0);
  c.textAlign='right'; c.font=F(W===384?12:13,700); c.fillText(nm,R,y);
  c.textAlign='left'; c.font=F(W===384?11:12,500); c.fillText(fmt(q)+' × '+fmt(pr)+' = '+fmt(q*pr),pad,y);
  if(pk>0){y+=W===384?13:15;
   c.textAlign='right'; c.font=F(W===384?10:11,500);
   const carts=q/pk; const wholeC=Math.abs(carts-Math.round(carts))<0.001&&carts>0;
   c.fillText('الكرتونة = '+fmt(pk)+' '+((it.pest_products&&it.pest_products.unit)||'عبوة')+(wholeC?' · '+fmt(Math.round(carts))+' كرتونة':''),R,y);}
  y+=rowH;
 });
 c.setLineDash([3,3]); c.beginPath(); c.moveTo(pad,y-8); c.lineTo(R,y-8); c.stroke(); c.setLineDash([]); y+=W===384?12:14;
 const total=+inv.total||0, paid=inv.payment_type==='cash'?total:(+inv.paid_amount||0), rem=Math.max(0,total-paid);
 c.textAlign='right'; c.font=F(W===384?14:16,800); c.fillText('الإجمالي: '+money(total),R,y); y+=W===384?21:24;
 c.font=F(W===384?12:13,600); c.fillText('المدفوع: '+money(paid),R,y); y+=W===384?17:19;
 if(rem>0.001){c.font=F(W===384?12:13,800); c.fillText('الباقي آجل: '+money(rem),R,y); y+=W===384?17:19;}
 c.textAlign='center'; c.font=F(W===384?11:12,500); c.fillText('شكراً لتعاملكم',W/2,y+(W===384?24:28));
 let last=H-1;
 const px=c.getImageData(0,0,W,H).data;
 for(let yy=H-1;yy>=0;yy--){let ink=false;for(let xx=0;xx<W;xx++){const k=(yy*W+xx)*4;if(px[k]<245||px[k+1]<245||px[k+2]<245){ink=true;break;}}if(ink){last=yy;break;}}
 const H2=Math.min(H,Math.ceil(last+pad));
 const out=document.createElement('canvas'); out.width=W; out.height=H2;
 out.getContext('2d').drawImage(cv,0,0);
 return out;
}
async function thermalSheet(inv,its,hostId){
 const host=document.getElementById(hostId||'th-host'); if(!host)return;
 const W=paperWidth();
 let cv; try{cv=await buildReceipt(inv,its,W);}catch(e){host.innerHTML='<div class="msg err">مشكلة في تجهيز الفاتورة للطباعة.</div>';return;}
 host.innerHTML='';
 const img=new Image(); img.src=cv.toDataURL('image/png');
 img.style.width='100%'; img.style.maxWidth=W+'px'; img.style.background='#fff'; img.style.border='1px solid var(--line)'; img.style.borderRadius='10px'; img.style.margin='0 auto'; img.style.display='block';
 host.appendChild(img);
 const b=document.createElement('button'); b.className='big go'; b.style.marginTop='10px'; b.textContent='🖨️ اطبع على الطابعة الحرارية';
 b.onclick=()=>{
  const b64=cv.toDataURL('image/png').split(',')[1];
  const url='intent:base64,'+b64+'#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end';
  try{window.location.href=url;}catch(e){}
  setTimeout(()=>{const m=document.getElementById('th-msg');if(m)m.innerHTML='<div class="msg err" style="text-align:right">لو مفيش حاجة طلعت من الطابعة: يبقى تطبيق RawBT مش متسطّب. نزّله من جوجل بلاي (RawBT) واضبط الطابعة جواه مرة واحدة، وبعدها جرّب تاني.</div>';},2500);
 };
 host.appendChild(b);
 const row=document.createElement('div'); row.style.cssText='display:flex;gap:8px;margin-top:8px';
 row.innerHTML='<button class="back" id="th80" style="flex:1">ورق 80 مم</button><button class="back" id="th58" style="flex:1">ورق 58 مم</button>';
 host.appendChild(row);
 const msg=document.createElement('div'); msg.id='th-msg'; host.appendChild(msg);
 host.querySelector('#th80').onclick=()=>{try{localStorage.setItem('pest_paper','80')}catch(e){};thermalSheet(inv,its,hostId);};
 host.querySelector('#th58').onclick=()=>{try{localStorage.setItem('pest_paper','58')}catch(e){};thermalSheet(inv,its,hostId);};
}

/* ---------------- معاينة الإيصال ببيانات تجريبية ---------------- */
function demoReceipt(){
 const items=[
  {qty:24,unit_price:58.16,pest_products:{name:'توبيك 500 سم',unit:'عبوة',pack_qty:12}},
  {qty:10,unit_price:41,pest_products:{name:'ابالون 100 مل',unit:'عبوة',pack_qty:12}},
  {qty:3,unit_price:65,pest_products:{name:'توبيكان زين 70 جم',unit:'عبوة',pack_qty:6}},
  {qty:1,unit_price:120,pest_products:{name:'ريدوميل جولد',unit:'عبوة'}}
 ];
 const total=items.reduce((t,i)=>t+i.qty*i.unit_price,0);
 return {inv:{invoice_no:'1024',created_at:new Date().toISOString(),total:total,paid_amount:total,payment_type:'cash',pest_customers:{name:'أحمد سيد — مزرعة النيل',phone:'0100 123 4567'}},items:items};
}
function receiptPreview(back){
 navEnter('receiptPreview',()=>receiptPreview(back));
 shell('معاينة الفاتورة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>🖨️ معاينة الإيصال</h2>
 <div class="small" style="margin-bottom:10px;line-height:1.7">دي معاينة ببيانات تجريبية — مش فاتورة حقيقية ومش بتتحفظ. اختار مقاس الورق (80 مم أو 58 مم) وشوف الشكل اللي هيطلع من الطابعة بالظبط.</div>
 <div id="th-host"></div></div>`);
 document.getElementById('bk').onclick=navBack?navBack:ownerHome;
 const d=demoReceipt();
 thermalSheet(d.inv,d.items,'th-host');
}
async function invoiceDetail(invId,back){
 navEnter('invoiceDetail',()=>invoiceDetail(invId, back));
 const {data:inv}=await sb.from('pest_invoices').select('*, pest_customers(name,phone,area), pest_trucks(name)').eq('id',invId).single();
 if(!inv){alert('الفاتورة مش موجودة.');return;}
 const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').eq('invoice_id',invId);
 let crs=[];
 if(profile.role==='owner'){const {data:c}=await sb.from('pest_credit_notes').select('*').eq('invoice_id',invId).order('created_at');crs=c||[];}
 const pd=inv.payment_type==='cash'?+inv.total:+(inv.paid_amount||0), rm=+inv.total-pd;
 const canEdit=!inv.canceled&&!inv.delivered&&(profile.role==='owner'||(profile.role==='sales'&&profile.truck_id===inv.truck_id));
 const canCredit=profile.role==='owner'&&!inv.canceled&&inv.delivered;
 const cred=crs.reduce((t,c)=>t+ +c.total,0);
 const badge=inv.canceled?'<span class="pill" style="background:var(--redBg);color:var(--redInk)">❌ ملغية</span>':(inv.delivered?'<span class="pill">✅ اتسلمت</span>':'<span class="pill" style="background:var(--accBg);color:var(--accInk)">⏳ مستنية تسليم</span>');
 shell('فاتورة '+inv.invoice_no,`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
 <h2>فاتورة رقم ${inv.invoice_no} ${badge}</h2>
 <p class="small">${esc(inv.pest_customers?inv.pest_customers.name:'')} · ${esc(inv.pest_trucks?inv.pest_trucks.name:'')} · ${fmtDT(inv.created_at)}</p>
 <table><tr><th>الصنف</th><th>الكمية</th><th>السعر</th><th>القيمة</th></tr>
 ${(()=>{const isF=x=>((x.pest_products&&x.pest_products.card)==='fertilizer');
  const line=x=>`<tr><td>${esc(x.pest_products?x.pest_products.name:'')}</td><td>${qtyW(x.qty,x.pest_products&&x.pest_products.unit)}</td><td>${fmt(x.unit_price)}</td><td><b>${fmt(x.qty*x.unit_price)}</b></td></tr>`;
  const sumOf=a=>a.reduce((t,x)=>t+(+x.qty||0)*(+x.unit_price||0),0);
  const pIt=(its||[]).filter(x=>!isF(x)), fIt=(its||[]).filter(isF);
  const sec=t=>`<tr><td colspan="4" style="background:var(--gl);font-weight:800">${t}</td></tr>`;
  const sub=(t,v)=>`<tr><td colspan="3" style="font-weight:800">مجموع ${t}</td><td style="font-weight:800">${fmt(v)}</td></tr>`;
  return (pIt.length?sec('🧪 مبيدات')+pIt.map(line).join('')+sub('المبيدات',sumOf(pIt)):'')
   +(fIt.length?sec('🌱 مخصبات')+fIt.map(line).join('')+sub('المخصبات',sumOf(fIt)):'');
 })()}
 </table>
 <p style="font-weight:800;margin-top:8px">الإجمالي: ${money(inv.total)} · اتدفع: ${money(pd)} (${PAY[inv.pay_method]||'كاش'})${rm>0.001?' · الباقي: <b style="color:#c00">'+money(rm)+'</b>':''}</p>
 ${(()=>{const T=invTotals(inv);return `<div style="margin-top:10px;border:1.5px solid var(--line);border-radius:12px;padding:8px 12px;background:var(--card2)">
 <table style="width:100%;font-size:13px">
 <tr><td>إجمالي المبيعات</td><td style="text-align:left;font-weight:800">${money(T.sales)}</td></tr>
 <tr><td>السابق (مديونية قديمة)</td><td style="text-align:left;font-weight:800">${money(T.prev)}</td></tr>
 <tr><td>إجمالي</td><td style="text-align:left;font-weight:800">${money(T.grand)}</td></tr>
 <tr><td>المدفوع</td><td style="text-align:left;font-weight:800">${money(T.paid)}</td></tr>
 ${T.ex>0.001?`<tr><td style="color:var(--accInk);font-weight:800">زيادة مدفوعة نزلت من المديونية</td><td style="text-align:left;font-weight:800;color:var(--accInk)">${money(T.ex)}</td></tr>`:''}
 <tr><td>المتبقي على الفاتورة</td><td style="text-align:left;font-weight:800">${money(T.invLeft)}</td></tr>
 <tr><td style="font-weight:800">رصيد الحساب بعد الدفع</td><td style="text-align:left;font-weight:900">${money(T.after)}</td></tr>
 </table>
 ${(T.prev>0.001||T.ex>0.001)?`<p class="small" style="margin-top:6px;font-weight:800">كانت مديونيته: ${money(T.prev)} ← بقت: ${money(T.after)} بعد الدفع</p>`:''}
 </div>`;})()}
 ${cred>0?`<p class="small" style="color:var(--redInk);font-weight:700">↩️ إشعارات دائن عليها: ${money(cred)} (${crs.map(c=>'رقم '+c.credit_no).join('، ')})</p>`:''}
 ${inv.edited_at?`<p class="cph">اتعدلت آخر مرة: ${fmtDT(inv.edited_at)}</p>`:''}
 ${inv.canceled?`<p class="cph" style="color:var(--redInk)">اتلغت: ${fmtDT(inv.canceled_at)}</p>`:''}
 <div id="acts" style="margin-top:12px"></div>
 <div id="th-host" style="margin-top:14px"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 thermalSheet(inv,its||[],'th-host');
 const acts=document.getElementById('acts');
 acts.appendChild(homeBtn('🖨️','اطبع أو احفظ','للعميل',()=>shareInvoice(inv,its||[])));
 if(!inv.delivered&&!inv.canceled){
 acts.appendChild(homeBtn('✅','تسليم للعميل','ينزل البضاعة من العربية',async()=>{
 const r=await deliverInvoice(inv.id);
 if(!r.ok){alert(r.msg);return;}
 invoiceDetail(invId,back);
 },true));
 }
 if(canEdit){
 acts.appendChild(homeBtn('✏️','تعديل الفاتورة','قبل التسليم بس',()=>invEdit(inv,its||[],()=>invoiceDetail(invId,back))));
 acts.appendChild(homeBtn('🚫','إلغاء الفاتورة','هتفضل ظاهرة كملغية، مش بتتمسح',async()=>{
 if(!confirm('متأكد إنك عايز تلغي فاتورة رقم '+inv.invoice_no+'؟'))return;
 await sb.from('pest_payments').delete().eq('invoice_id',inv.id);
 const {error}=await sb.from('pest_invoices').update({canceled:true,canceled_at:new Date().toISOString(),canceled_by:me.id}).eq('id',inv.id);
 if(error){alert('ما اتلغتش: '+error.message);return;}
 await auditLog('cancel',inv.id,{invoice_no:inv.invoice_no,total:inv.total});
 try{const __u=(await roleUids('owner')).concat(await truckRepUids(inv.truck_id));await notify(__u,'invoice_cancel','فاتورة اتلغت رقم '+inv.invoice_no,'بقيمة '+money(inv.total)+' · بواسطة '+(profile.display_name||''),inv.id,null);}catch(e){}
 invoiceDetail(invId,back);
 }));
 }
 if(profile.role==='owner'&&inv.delivered&&!inv.canceled)acts.appendChild(homeBtn('🗑','إلغاء وترجيع البضاعة','للمالك بس — البضاعة ترجع للمصدر',async()=>{
 let payRows=[];
 try{const {data:ps}=await sb.from('pest_payments').select('amount,created_at,method').eq('invoice_id',inv.id).eq('canceled',false);payRows=ps||[];}catch(e){}
 const paid=payRows.reduce((a,x)=>a+(+x.amount||0),0);
 let closed=false;
 if(paid>0.001){try{const {data:cl}=await sb.from('pest_closings').select('day').eq('truck_id',inv.truck_id);const days=new Set((cl||[]).map(x=>String(x.day)));closed=payRows.some(p=>days.has(cairoDay(new Date(p.created_at))));}catch(e){}}
 const src=(inv.truck_id==='0bd937b9-f309-42e6-ba1e-e5185046f1bc')?'المخزن':((inv.pest_trucks&&inv.pest_trucks.name)||'العربية');
 const reason=(prompt('هتلغي فاتورة رقم '+inv.invoice_no+' وترجّع البضاعة لـ '+src+'، والفاتورة هتفضل في السجلات كملغية.\n'+(paid>0.001?('عليها تحصيل '+money(paid)+' — هنسألك بعده لو تحب تلغيه.\n'):'')+'\nاكتب سبب الإلغاء:')||'').trim();
 if(!reason){alert('لازم تكتب سبب الإلغاء.');return;}
 let cancelPay=false;
 if(paid>0.001){
  cancelPay=confirm('الفاتورة عليها تحصيل '+money(paid)+'.\n\n'+(closed?'⚠️ التحصيل ده داخل في تقفيل يوم خلص — لو ألغيته، الخزنة وتقفيل اليوم لازم يتظبطوا.\n\n':'')+'الغِ التحصيل المرتبط كمان؟\n\nموافق = الغِ التحصيل (هيتعلّم ملغي ومش بيتمسح) · إلغاء = سيب التحصيل زي ما هو');
 }
 const {data,error}=await sb.rpc('pest_cancel_invoice',{p_invoice:inv.id,p_reason:reason,p_cancel_payments:cancelPay});
 if(error){alert('ما اتلغتش: '+error.message);return;}
 try{const __u=(await roleUids('owner')).concat(await truckRepUids(inv.truck_id));await notify(__u,'invoice_cancel','فاتورة اتلغت واترجعت رقم '+inv.invoice_no,'بقيمة '+money(inv.total)+' · '+reason+' · '+(profile.display_name||''),inv.id,null);}catch(e){}
 invoiceDetail(invId,back);
 }));
 if(canCredit)acts.appendChild(homeBtn('↩️','إشعار دائن / مرتجع','تصحيح بعد التسليم برقم مسلسل',()=>creditNew(inv,its||[],()=>invoiceDetail(invId,back))));
}

async function invEdit(inv,its,back){
 navEnter('invEdit',()=>invEdit(inv, its, back));
 shell('تعديل '+inv.invoice_no,`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>✏️ تعديل فاتورة رقم ${inv.invoice_no}</h2>
 <p class="small">التعديل بيتسجل في سجل التغييرات باسمك. التسليم لسه ما حصلش، فمفيش أثر على رصيد العربية.</p>
 <label>الأصناف</label><div id="eitems"></div>
 <button class="big" id="eadd" style="padding:12px;font-size:15px;justify-content:center">+ صنف تاني</button>
 <label>طريقة الدفع</label>
 <div class="pays" id="epays"><button data-v="cash">💵 كاش</button><button data-v="wallet">📱 محفظة</button><button data-v="instapay">🏦 انستاباي</button></div>
 <label>المدفوع دلوقتي (والباقي آجل)</label><input id="epaid" type="number" min="0" step="0.5" inputmode="decimal">
 <div class="msg ok" id="etotal" style="font-size:18px">الإجمالي: 0 ج.م</div>
 <div id="em"></div>
 <button class="big go" id="esave">احفظ التعديل</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const items=document.getElementById('eitems');
 const calc=()=>{let t=0;items.querySelectorAll('.item').forEach(d=>{t+=(+d.querySelector('.q').value||0)*(+d.querySelector('.pr').value||0);});document.getElementById('etotal').textContent='الإجمالي: '+money(t);};
 function eadd(pid,pqty,pprice){
 const d=document.createElement('div'); d.className='item';
 d.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
 <input type="hidden" class="pd"><div class="pk-host" style="flex:1"></div>
 <button class="del">مسح ✕</button></div>
 <div class="qty" style="margin-top:10px"><button type="button" class="mn">−</button><input class="q" type="number" min="1" step="1" inputmode="decimal"><button type="button" class="pl">+</button></div>
 <label class="small" style="margin-top:8px">سعر الوحدة</label><input class="pr" type="number" min="0" step="0.5" inputmode="decimal">`;
 const pd2=d.querySelector('.pd'), q=d.querySelector('.q'), pr=d.querySelector('.pr');
 const opts=products.map(pp=>({v:pp.id,label:pp.name,sub:fmt(pp.price)}));
 if(pid){pd2.value=pid;}else if(opts.length){pd2.value=opts[0].v;}
 pr.value=pprice!==undefined?pprice:((products.find(pp=>pp.id===pd2.value)||{}).price||0);
 if(pqty)q.value=pqty;
 const pk=picker(pd2,opts,o=>{pr.value=(products.find(pp=>pp.id===o.v)||{}).price||0;calc();},'اختار الصنف');
 d.querySelector('.pk-host').appendChild(pk); pk.refresh();
 d.querySelector('.mn').onclick=()=>{q.value=Math.max(1,(+q.value||1)-1);calc();};
 d.querySelector('.pl').onclick=()=>{q.value=(+q.value||0)+1;calc();};
 q.oninput=calc; pr.oninput=calc;
 d.querySelector('.del').onclick=()=>{d.remove();calc();};
 items.appendChild(d); calc();
 }
 (its&&its.length?its:[null]).forEach(x=>x?eadd(x.product_id,x.qty,x.unit_price):eadd());
 document.getElementById('eadd').onclick=()=>eadd();
 document.getElementById('epaid').value=+(inv.paid_amount||0);
 const selM=inv.pay_method||'cash';
 document.querySelectorAll('#epays button').forEach(b=>{if(b.dataset.v===selM)b.classList.add('sel');b.onclick=()=>{document.querySelectorAll('#epays button').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');};});
 document.getElementById('esave').onclick=async()=>{
 const rows=[...items.querySelectorAll('.item')].map(d=>({product_id:d.querySelector('.pd').value,qty:+d.querySelector('.q').value||0,unit_price:+d.querySelector('.pr').value||0}));
 if(!rows.length||rows.some(r=>!r.product_id||r.qty<=0)){document.getElementById('em').innerHTML='<div class="msg err">راجع الأصناف والكميات.</div>';return;}
 const total=rows.reduce((t,r)=>t+r.qty*r.unit_price,0);
 let paid=+document.getElementById('epaid').value||0;
 if(paid<0)paid=0;
 if(paid>total){document.getElementById('em').innerHTML='<div class="msg err">المدفوع أكتر من الإجمالي.</div>';return;}
 const pmethod=document.querySelector('#epays .sel').dataset.v;
 const ptype=paid>=total?'cash':'credit';
 document.getElementById('esave').disabled=true;
 const {error:e1}=await sb.from('pest_invoice_items').delete().eq('invoice_id',inv.id);
 if(e1){document.getElementById('em').innerHTML='<div class="msg err">ما اتعدلتش: '+esc(e1.message)+'</div>';document.getElementById('esave').disabled=false;return;}
 const {error:e2}=await sb.from('pest_invoice_items').insert(rows.map(r=>({...r,invoice_id:inv.id})));
 if(e2){document.getElementById('em').innerHTML='<div class="msg err">الأصناف ما اتحفظتش: '+esc(e2.message)+' — كلم الإدارة فوراً.</div>';document.getElementById('esave').disabled=false;return;}
 await sb.from('pest_payments').delete().eq('invoice_id',inv.id);
 if(ptype==='credit'&&paid>0)await sb.from('pest_payments').insert({customer_id:inv.customer_id,amount:paid,method:pmethod,created_by:me.id,invoice_id:inv.id});
 await sb.from('pest_invoices').update({total,paid_amount:paid,payment_type:ptype,pay_method:pmethod,edited_at:new Date().toISOString(),edited_by:me.id}).eq('id',inv.id);
 await auditLog('edit',inv.id,{invoice_no:inv.invoice_no,old_total:+inv.total,new_total:total,old_paid:+(inv.paid_amount||0),new_paid:paid});
 try{const __u=(await roleUids('owner')).concat(await truckRepUids(inv.truck_id));await notify(__u,'invoice_edit','فاتورة اتعدلت رقم '+inv.invoice_no,'من '+money(inv.total)+' لـ '+money(total)+' · بواسطة '+(profile.display_name||''),inv.id,null);}catch(e){}
 navBack();
 };
}

async function creditNew(inv,its,back){
 navEnter('creditNew',()=>creditNew(inv, its, back));
 const {data:prev}=await sb.from('pest_credit_note_items').select('product_id,qty,pest_credit_notes!inner(invoice_id)').eq('pest_credit_notes.invoice_id',inv.id);
 const used={};(prev||[]).forEach(r=>{used[r.product_id]=(used[r.product_id]||0)+ +r.qty;});
 const rows=(its||[]).map(x=>({pid:x.product_id,name:x.pest_products?x.pest_products.name:'',unit:x.pest_products?x.pest_products.unit:'',price:+x.unit_price,max:(+x.qty)-(used[x.product_id]||0)})).filter(r=>r.max>0.0001);
 if(!rows.length){shell('إشعار دائن',`<button class="back" id="bk">→ رجوع</button><div class="card"><div class="msg err">كل أصناف الفاتورة دي اتعملها إشعارات دائن قبل كده.</div></div>`);document.getElementById('bk').onclick=navBack;return;}
 shell('إشعار دائن',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>↩️ إشعار دائن لفاتورة ${inv.invoice_no}</h2>
 <p class="small">اختار الكمية الراجعة من كل صنف. الإشعار بياخد رقم مسلسل وبينقص من المبيعات ومن مديونية العميل، وبيتحفظ في سجل التغييرات.</p>
 <table><tr><th>الصنف</th><th>المتاح</th><th>الراجع</th></tr>
 ${rows.map((r,ix)=>`<tr><td>${esc(r.name)}<div class="cph">${fmt(r.price)} ج.م</div></td><td>${fmt(r.max)} ${esc(r.unit)}</td><td><input class="cq" data-i="${ix}" type="number" min="0" max="${r.max}" step="1" value="0" inputmode="decimal" style="width:90px"></td></tr>`).join('')}
 </table>
 <label style="margin-top:10px"><input type="checkbox" id="ctk" checked> البضاعة رجعت على العربية (ترجع في رصيد العربية)</label>
 <label>السبب</label><input id="cr" placeholder="مثال: غلط في الكمية / مرتجع من العميل">
 <div class="msg ok" id="ctot" style="font-size:18px;margin-top:8px">قيمة الإشعار: 0 ج.م</div>
 <div id="cm"></div>
 <button class="big go" id="cs">احفظ الإشعار</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const calc=()=>{let t=0;document.querySelectorAll('.cq').forEach(inp=>{const r=rows[+inp.dataset.i];let v=+inp.value||0;if(v>r.max){v=r.max;inp.value=v;}t+=v*r.price;});document.getElementById('ctot').textContent='قيمة الإشعار: '+money(t);return t;};
 document.querySelectorAll('.cq').forEach(inp=>inp.oninput=calc);
 document.getElementById('cs').onclick=async()=>{
 const total=calc();
 const picked=rows.map((r,ix)=>({r,qty:+([...document.querySelectorAll('.cq')].find(i=>+i.dataset.i===ix).value)||0})).filter(x=>x.qty>0);
 const reason=document.getElementById('cr').value.trim();
 if(!picked.length){document.getElementById('cm').innerHTML='<div class="msg err">حدد كمية صنف واحد على الأقل.</div>';return;}
 if(!reason){document.getElementById('cm').innerHTML='<div class="msg err">اكتب السبب.</div>';return;}
 document.getElementById('cs').disabled=true;
 const {data:cn,error:e1}=await sb.from('pest_credit_notes').insert({invoice_id:inv.id,customer_id:inv.customer_id,truck_id:inv.truck_id,reason,total,created_by:me.id}).select().single();
 if(e1){document.getElementById('cm').innerHTML='<div class="msg err">ما اتسجلش: '+esc(e1.message)+'</div>';document.getElementById('cs').disabled=false;return;}
 const {error:e2}=await sb.from('pest_credit_note_items').insert(picked.map(x=>({credit_id:cn.id,product_id:x.r.pid,qty:x.qty,price:x.r.price,total:x.qty*x.r.price})));
 if(e2){document.getElementById('cm').innerHTML='<div class="msg err">البنود ما اتحفظتش — كلم الإدارة.</div>';document.getElementById('cs').disabled=false;return;}
 if(document.getElementById('ctk').checked){
 for(const x of picked){await sb.from('pest_loads').insert({truck_id:inv.truck_id,product_id:x.r.pid,qty:x.qty,note:'مرتجع عميل - إشعار دائن رقم '+cn.credit_no,created_by:me.id});}
 try{for(const x of picked){await sb.rpc('pest_batch_return',{p_truck:inv.truck_id,p_product:x.r.pid,p_qty:x.qty,p_ref:cn.id,p_by:me.id});}}catch(e){}
 }
 await auditLog('credit',inv.id,{invoice_no:inv.invoice_no,credit_no:cn.credit_no,total,reason,to_truck:document.getElementById('ctk').checked});
 try{const __u=(await roleUids('owner')).concat(await truckRepUids(inv.truck_id));await notify(__u,'credit_note','إشعار دائن رقم '+cn.credit_no,'على فاتورة '+inv.invoice_no+' بقيمة '+money(total),inv.id,null);}catch(e){}
 shell('إشعار دائن',`<div class="card done"><div class="tick">↩️</div><div class="no">اتسجل إشعار دائن رقم ${cn.credit_no}</div><p class="small">بقيمة ${money(total)} على فاتورة ${inv.invoice_no}</p><div id="dn" style="margin-top:16px"></div></div>`);
 (document.getElementById('dn').className='grid',document.getElementById('dn')).appendChild(homeBtn('🏠','رجوع للفاتورة','',back));
 };
}

/* ---------------- السجل: كل الحركات من السيرفر ---------------- */
const AUD_TBL={
 pest_invoices:['🧾','فاتورة بيع'], pest_invoice_items:['📦','صنف في فاتورة'],
 pest_orders:['📝','طلب عميل'], pest_order_items:['📦','صنف في طلب'],
 pest_payments:['💰','تحصيل/دفعة'], pest_customers:['👤','عميل'],
 pest_customer_prices:['💲','سعر عميل'], pest_products:['🏷️','صنف'],
 pest_loads:['🚚','تحميل عربية'], pest_truck_lots:['🚚','رصيد صنف في عربية'],
 pest_warehouse_in:['🏭','توريد للمخزن'], pest_purchase_invoices:['🧾','فاتورة شراء'],
 pest_purchase_items:['📦','صنف في فاتورة شراء'], pest_returns:['↩️','مرتجع'],
 pest_return_checks:['🔍','جرد مرتجع'], pest_return_check_items:['🔍','صنف في جرد مرتجع'],
 pest_writeoffs:['🗑️','نواقص/هالك'], pest_batches:['⏳','تشغيلة'], pest_batch_moves:['⏳','حركة تشغيلة'],
 pest_credit_notes:['↩️','إشعار دائن'], pest_credit_note_items:['↩️','صنف في إشعار دائن'],
 pest_cash_receipts:['💵','استلام كاش عربية'], pest_closings:['🔒','تقفيل يوم'],
 pest_suppliers:['🏭','مورد'], pest_supplier_payments:['💵','دفعة لمورد'],
 pest_supplier_prices:['💲','سعر مورد'], pest_trucks:['🚚','عربية'],
 pest_employees:['👥','موظف'], pest_payroll_pays:['💵','مرتب'], pest_payroll_advances:['💵','سلفة'],
 pest_profiles:['🔑','مستخدم'], pest_rep_perms:['🔑','صلاحية مندوب']
};
const AUD_OP={insert:['➕','إضافة'],update:['✏️','تعديل'],delete:['🗑️','حذف']};
const AUD_F={
 invoice_no:'رقم الفاتورة',total:'الإجمالي',subtotal:'قبل الخصم',discount:'الخصم',paid_amount:'المدفوع',
 due:'الباقي',balance:'الرصيد',status:'الحالة',qty:'الكمية',quantity:'الكمية',price:'السعر',
 unit_price:'سعر الوحدة',cost_price:'التكلفة',avg_cost:'متوسط التكلفة',amount:'المبلغ',method:'طريقة الدفع',
 pay_method:'طريقة الدفع',name:'الاسم',phone:'التليفون',area:'المنطقة',address:'العنوان',notes:'ملاحظات',
 note:'ملاحظة',body:'النص',stock:'الرصيد',surplus:'زيادة',delivered:'اتسلّمت',payment_type:'نوع الدفع',
 expiry:'الصلاحية',reason:'السبب',role:'الصلاحية',active:'مفعّل',day:'اليوم',date:'التاريخ',
 credit_no:'رقم الإشعار',supplier_id:'المورد',expected:'المتوقع',expected_cash:'الكاش المتوقع',
 wallet:'محفظة',instapay:'انستاباي',revenue:'الإيراد',code:'الكود',unit:'الوحدة',type:'النوع'
};
const AUD_SKIP=new Set(['id','created_at','updated_at','created_by','row_id','tbl','op','before','after','err']);
const AUD_ROLE={owner:'المالك',storekeeper:'المخزن',sales:'مندوب'};
function audVal(v){
 if(v===null||v===undefined||v==='')return 'فاضي';
 if(typeof v==='boolean')return v?'أيوه':'لأ';
 if(typeof v==='number')return fmt(v);
 if(typeof v==='object')return '';
 return String(v).slice(0,42);
}
function audName(t,id,kind){
 try{
  if(kind==='p'){const p=(typeof products!=='undefined'&&products?products:[]).find(x=>x.id===id);return p?p.name:'';}
  if(kind==='t'){const q=(typeof trucks!=='undefined'&&trucks?trucks:[]).find(x=>x.id===id);return q?q.name:'';}
 }catch(e){}
 return '';
}
function audEnt(t,b){
 if(!b)return '';
 const g=k=>{const v=b[k];return (v===null||v===undefined)?'':v;};
 const pn=id=>audName(t,id,'p'), tn=id=>audName(t,id,'t');
 switch(t){
  case 'pest_invoices': return ['فاتورة '+(g('invoice_no')||''), g('total')!==''?money(g('total')):''].filter(Boolean).join(' · ');
  case 'pest_invoice_items': case 'pest_order_items': case 'pest_purchase_items': case 'pest_return_check_items':
   return [pn(g('product_id')), g('qty')!==''?'كمية '+qtyS(g('qty')):'', g('price')!==''?money(g('price')):''].filter(Boolean).join(' · ');
  case 'pest_payments': return [money(g('amount')||0), payName(g('method'))].filter(Boolean).join(' · ');
  case 'pest_cash_receipts': return [tn(g('truck_id')), g('total')!==''?money(g('total')):''].filter(Boolean).join(' · ');
  case 'pest_closings': return [tn(g('truck_id')), g('day')||''].filter(Boolean).join(' · ');
  case 'pest_customers': return [g('name'), g('phone')].filter(Boolean).join(' · ');
  case 'pest_suppliers': return g('name')||'';
  case 'pest_products': return [g('name'), g('price')!==''?money(g('price')):''].filter(Boolean).join(' · ');
  case 'pest_loads': case 'pest_return_checks': return tn(g('truck_id'))||'';
  case 'pest_truck_lots': case 'pest_warehouse_in': case 'pest_returns': case 'pest_writeoffs':
   return [pn(g('product_id')), g('qty')!==''?'كمية '+qtyS(g('qty')):'', g('truck_id')?tn(g('truck_id')):''].filter(Boolean).join(' · ');
  case 'pest_credit_notes': return ['إشعار '+(g('credit_no')||''), g('total')!==''?money(g('total')):''].filter(Boolean).join(' · ');
  case 'pest_orders': return [g('order_no')?('طلب '+g('order_no')):'', g('total')!==''?money(g('total')):''].filter(Boolean).join(' · ');
  case 'pest_purchase_invoices': return ['فاتورة شراء '+(g('invoice_no')||''), g('total')!==''?money(g('total')):''].filter(Boolean).join(' · ');
  case 'pest_employees': case 'pest_profiles': return g('display_name')||g('name')||'';
  case 'pest_payroll_pays': case 'pest_payroll_advances': return [g('name')||'', g('amount')!==''?money(g('amount')):''].filter(Boolean).join(' · ');
  case 'pest_trucks': return g('name')||'';
  case 'pest_batches': return [g('name')||g('code')||'', g('expiry')||''].filter(Boolean).join(' · ');
  default: return [g('name'),g('invoice_no'),g('number'),g('credit_no'),g('total')!==''?money(g('total')):''].filter(Boolean).join(' · ');
 }
}
function audDiff(r){
 const d=r.details||{}; const b=d.before, a=d.after;
 if(d.op!=='update'||!b||!a)return '';
 const ch=[];
 Object.keys(a).forEach(k=>{
  if(AUD_SKIP.has(k)||/_id$/.test(k))return;
  const x=b[k], y=a[k];
  if(JSON.stringify(x)===JSON.stringify(y))return;
  const vx=audVal(x), vy=audVal(y);
  if(!vx||!vy)return;
  ch.push((AUD_F[k]||k)+': '+vy+(vx?' (كان '+vx+')':''));
 });
 return ch.slice(0,4).join(' · ')+(ch.length>4?' · …':'');
}
const AUD_LEG={cancel:'🚫 إلغاء فاتورة',edit:'✏️ تعديل فاتورة',credit:'↩️ إشعار دائن',invoice_price:'💲 سعر مختلف عن المتفق',cust_price:'💲 أسعار عميل',price_change:'💲 تعديل سعر صنف',return_receipt:'📦 استلام مرتجع من عربية',cash_receipt:'💰 استلام كاش عربية'};
const AUD_GROUPS=[
 {k:'all',label:'الكل'},
 {k:'sales',label:'فواتير وبيع',tbl:['pest_invoices','pest_invoice_items','pest_credit_notes','pest_credit_note_items','pest_orders','pest_order_items']},
 {k:'money',label:'فلوس',tbl:['pest_payments','pest_cash_receipts','pest_closings','pest_customer_prices']},
 {k:'stock',label:'مخزن وعربيات',tbl:['pest_loads','pest_truck_lots','pest_warehouse_in','pest_returns','pest_return_checks','pest_return_check_items','pest_writeoffs','pest_batches','pest_batch_moves','pest_purchase_invoices','pest_purchase_items']},
 {k:'people',label:'عملاء وموردين',tbl:['pest_customers','pest_suppliers','pest_supplier_payments','pest_supplier_prices']},
 {k:'items',label:'أصناف',tbl:['pest_products']},
 {k:'team',label:'الفريق',tbl:['pest_employees','pest_payroll_pays','pest_payroll_advances','pest_profiles','pest_rep_perms','pest_trucks']}
];
async function ownerAudit(back,mode){ if(!can('audit.view')){permDeny();return;}
 navEnter('ownerAudit',()=>ownerAudit(back, mode));

 const STORE=mode==='store';
 const SRC=STORE?'pest_audit_store':'pest_audit_log';
 const PAGE=200;
 let rows=[], flt='all', done=false, busy=false;
 shell('السجل',`<button class="back" id="bk">→ رجوع</button>
 ${profile.role!=='owner'?'<p class="small" style="margin:6px 2px 10px">بيبان لك حركاتك انت بس في المخزن والعربيات — من غير أسعار تكلفة ولا أرباح.</p>':''}
 <div class="audf" id="audf">${AUD_GROUPS.filter(g=>!STORE||['all','stock','items','sales'].indexOf(g.k)>=0).map(g=>`<button class="audc${g.k==='all'?' on':''}" data-k="${g.k}">${g.label}</button>`).join('')}</div>
 <div id="audlist"><div class="card"><p class="small">بيتحمّل…</p></div></div>
 <div id="audmore"></div>`);
 document.getElementById('bk').onclick=()=>back?navBack():ownerHome();
 const listEl=document.getElementById('audlist'), moreEl=document.getElementById('audmore');
 function rowHtml(r){
  const d=r.details||{};
  const tbl=d.tbl||'';
  const meta=AUD_TBL[tbl]||['•','حركة'];
  const opKey=(d.op||'').toLowerCase();
  let title='', ent='', diff='';
  if(opKey&&AUD_OP[opKey]){
   title=AUD_OP[opKey][0]+' '+AUD_OP[opKey][1]+' · '+meta[1];
   ent=audEnt(tbl,opKey==='delete'?d.before:d.after);
   diff=audDiff(r);
   if(!diff&&d.err)diff='';
  }else{
   title=AUD_LEG[r.action]||('• '+String(r.action||''));
   ent=[d.invoice_no?('فاتورة '+d.invoice_no):'',d.product||'',d.total!==undefined?money(d.total):''].filter(Boolean).join(' · ');
  }
  const who=r.actor_name&&r.actor_name!=='—'?r.actor_name:'حد من غير ما يسجّل دخول';
  const rl=(AUD_ROLE[d.role]&&AUD_ROLE[d.role]!==who)?(' · '+AUD_ROLE[d.role]):'';
  return `<div class="audrow">
   <div class="audt"><span class="audic">${meta[0]}</span><b>${esc(title)}</b><span class="audtime">${fmtDT(r.created_at)}</span></div>
   ${ent?`<div class="audent">${esc(ent)}</div>`:''}
   ${diff?`<div class="auddiff">${esc(diff)}</div>`:''}
   <div class="audwho">${esc(who)}${rl}</div>
  </div>`;
 }
 function render(){
  const g=AUD_GROUPS.find(x=>x.k===flt)||AUD_GROUPS[0];
  const list=rows.filter(r=>{const t=(r.details||{}).tbl||'';return g.k==='all'||(g.tbl||[]).indexOf(t)>=0;});
  if(!list.length){listEl.innerHTML='<div class="card"><p class="small">مفيش حركات مسجلة في القسم ده.</p></div>';}
  else{
   let html='', lastDay='';
   list.forEach(r=>{
    const day=cairoDay(new Date(r.created_at));
    if(day!==lastDay){lastDay=day;html+=`<div class="audday">${fmtDate(r.created_at)}</div>`;}
    html+=rowHtml(r);
   });
   listEl.innerHTML=html;
  }
  moreEl.innerHTML=done?'':`<button class="big" id="am">عرض أقدم</button>`;
  const am=document.getElementById('am'); if(am)am.onclick=()=>load(true);
 }
 async function load(more){
  if(busy)return; busy=true;
  const from=more?rows.length:0;
  let data,error;
  if(STORE){const r=await sb.rpc('pest_audit_store_json',{p_limit:PAGE,p_offset:from});data=r.data||[];error=r.error;}
  else{const r=await sb.from(SRC).select('*').order('created_at',{ascending:false}).range(from,from+PAGE-1);data=r.data;error=r.error;}
  busy=false;
  if(error){listEl.innerHTML='<div class="card"><div class="msg err">ما اتحمّلش: '+esc(error.message)+'</div></div>';return;}
  rows=more?rows.concat(data||[]):(data||[]);
  if((data||[]).length<PAGE)done=true;
  render();
 }
 document.querySelectorAll('.audc').forEach(b=>{b.onclick=()=>{
  flt=b.dataset.k;
  document.querySelectorAll('.audc').forEach(x=>x.classList.toggle('on',x===b));
  render();
 };});
 load(false);
}

/* ---------------- TASKS (مهام) ---------------- */
const STL={sent:'أُرسلت',read:'اتقرت',done:'اتعملت'};
function tgtLabel(t){return t==='store'?'المخزن':((trucks.find(x=>x.id===t)||{}).name||'عربية');}
async function tasksPage(back){ if(!can('tasks.view')){permDeny();return;}
 navEnter('tasksPage',()=>tasksPage(back));

 const isOwner=profile.role==='owner';
 const canTargets=isOwner?[{v:'store',label:'المخزن'}].concat(trucks.map(t=>({v:t.id,label:t.name}))):trucks.map(t=>({v:t.id,label:t.name}));
 let q=sb.from('pest_tasks').select('*').order('created_at',{ascending:false}).limit(60);
 if(!isOwner)q=q.eq('created_by',me.id);
 const {data:rows}=await q;
 shell('المهام',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>مهمة جديدة</h2>
 <div class="fld"><label for="tb">اكتب المهمة</label>
 <textarea id="tb" rows="3"></textarea></div>
 <div class="fld"><label>لمين؟</label>
 <div id="tgts" class="tgts">${canTargets.map(t=>`<label class="tgt"><input type="checkbox" value="${t.v}"><span>${esc(t.label)}</span></label>`).join('')}</div></div>
 <div id="vhost" style="margin-top:12px"></div>
 <div id="tm"></div>
 <button class="big go" id="tsend">ابعت المهمة</button>
 </div>
 <div class="card"><h2>${isOwner?'كل المهام':'مهامي اللي بعتها'}</h2>
 ${rows&&rows.length?rows.map(r=>`<div class="taskrow">
 <div class="tk-b">${esc(r.body)}</div>
 <div class="tk-m"><span class="tk-chip">${esc(tgtLabel(r.target))}</span><span class="tk-st">${STL[r.status]||esc(r.status)}</span></div>
 <div class="cph">${esc(r.sender_name||'')} · ${fmtDT(r.created_at)}${r.done_at?' · اتعملت '+fmtDT(r.done_at):(r.read_at?' · اتقرت '+fmtDT(r.read_at):'')}</div>
 </div>`).join(''):'<p class="small">مفيش مهام لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 attachVoiceRecorder('vhost');
 document.getElementById('tsend').onclick=async()=>{
 const v=window.__voice;
 const body=document.getElementById('tb').value.trim()||(v?'رسالة صوتية':'');
 const ts=[...document.querySelectorAll('#tgts input:checked')].map(c=>c.value);
 if(!body){document.getElementById('tm').innerHTML='<div class="msg err">اكتب المهمة الأول.</div>';return;}
 if(!ts.length){document.getElementById('tm').innerHTML='<div class="msg err">اختار مين المفروض يشوفها.</div>';return;}
 let __paths={};
 if(v){for(const t of ts){try{__paths[t]=await uploadVoice(v.blob,t,v.ext);}catch(e){}}}
 const {error}=await sb.from('pest_tasks').insert(ts.map(t=>({body,target:t,created_by:me.id,sender_name:profile.display_name||'',audio_path:__paths[t]||null,audio_dur:v?v.dur:null})));
 if(error){document.getElementById('tm').innerHTML='<div class="msg err">ما اتبعتتش: '+esc(error.message)+'</div>';return;}
 try{let __r=[];for(const t of ts){__r=__r.concat(t==='store'?await roleUids('storekeeper'):await truckRepUids(t));}await notify(__r,'task','مهمة جديدة من '+(profile.display_name||'الإدارة'),body.slice(0,140)+(v?' · رسالة صوتية '+v.dur+'ث':''),null,null);}catch(e){}
 tasksPage(back);
 };
}
async function staffTasks(back){ if(!can('tasks.view')){permDeny();return;}
 navEnter('staffTasks',()=>staffTasks(back));

 const {data:all}=await sb.from('pest_tasks').select('*').eq('kind','task').neq('status','done').order('created_at',{ascending:false});
 const rows=(all||[]).filter(r=>r.created_by!==me.id);
 shell('مهام من المالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📋 مهام (${rows.length})</h2>
 ${rows.length?rows.map(r=>`<div class="item" style="text-align:right">
 <div style="font-weight:700;font-size:16px">${esc(r.body)}</div>
 <div class="cph" style="margin:4px 0">من: ${esc(r.sender_name||'المالك')} · ${fmtDT(r.created_at)}</div>
 ${r.audio_path?`<button class="pv" data-p="${r.audio_path}" style="margin:4px 0;padding:8px 12px;border-radius:12px;border:1.5px solid var(--g);background:var(--card);color:var(--g);font-family:inherit;font-size:14px;font-weight:800;cursor:pointer">▶️ اسمع الرسالة${r.audio_dur?' ('+r.audio_dur+'ث)':''}</button>`:''}
 ${r.status==='sent'?`<button class="big go" data-id="${r.id}" data-s="read" style="padding:10px;font-size:15px">وصلتني ✔</button>`
 :`<button class="big go" data-id="${r.id}" data-s="done" style="padding:10px;font-size:15px">تم ✔✔</button>`}
 </div>`).join(''):'<p class="small">مفيش مهام مفتوحة. كله تمام 👌</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.pv').forEach(b=>b.onclick=()=>playVoice(b.dataset.p));
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{
 b.disabled=true;
 const upd=b.dataset.s==='read'?{status:'read',read_at:new Date().toISOString()}:{status:'done',done_at:new Date().toISOString()};
 const {error}=await sb.from('pest_tasks').update(upd).eq('id',b.dataset.id);
 if(error){alert('ما اتحفظش: '+error.message);b.disabled=false;return;}
 staffTasks(back);
 });
}
async function openNoteCount(){try{const {data}=await sb.from('pest_tasks').select('id').eq('kind','note').eq('target','mgmt').neq('status','done');return (data||[]).length;}catch(e){return 0;}}
const NREASONS=['العميل مش موجود','ما اتسلمتش','مشكلة في الصنف','أخرى'];
async function noteNew(back){
 navEnter('noteNew',()=>noteNew(back));
 let invs=[];
 try{let q=sb.from('pest_invoices').select('id,invoice_no,created_at,pest_customers(name)').order('created_at',{ascending:false}).limit(30);if(profile.truck_id)q=q.eq('truck_id',profile.truck_id);const {data}=await q;invs=data||[];}catch(e){}
 shell('ملاحظة للإدارة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📨 ابعت ملاحظة للإدارة</h2>
 <label>السبب</label>
 <div id="rz">${NREASONS.map((r,i)=>`<button class="rz${i===0?' sel':''}" data-i="${i}" style="margin:4px 4px 0 0;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:14px">${esc(r)}</button>`).join('')}</div>
 <label style="margin-top:10px">تفاصيل (اختياري)</label>
 <textarea id="nt" rows="3" style="width:100%;font-family:inherit;font-size:16px;border:1.5px solid var(--line);border-radius:14px;padding:10px;resize:vertical" placeholder="اكتب أي تفاصيل تفيد الإدارة"></textarea>
 <label>فاتورة (اختياري)</label>
 <select id="ni"><option value="">مفيش فاتورة</option>${invs.map(i=>`<option value="${i.id}">${i.invoice_no} — ${esc(i.pest_customers?i.pest_customers.name:'')}</option>`).join('')}</select>
 <div id="vhost" style="margin-top:12px"></div>
 <div id="nm"></div>
 <button class="big go" id="ns">ابعت الملاحظة</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.rz').forEach(b=>b.onclick=()=>{document.querySelectorAll('.rz').forEach(x=>{x.classList.remove('sel');x.style.borderColor='var(--line)';x.style.background='#fff';});b.classList.add('sel');b.style.borderColor='var(--g)';b.style.background='var(--gl)';});
 attachVoiceRecorder('vhost');
 document.getElementById('ns').onclick=async()=>{
 const sel=document.querySelector('.rz.sel');
 const reason=NREASONS[+sel.dataset.i];
 const txt=document.getElementById('nt').value.trim();
 const iid=document.getElementById('ni').value||null;
 const v=window.__voice;
 const body=reason+(txt?' — '+txt:'')+(v?' 🎙️':'');
 document.getElementById('ns').disabled=true;
 let apath=null;
 if(v){ try{ apath=await uploadVoice(v.blob,'mgmt',v.ext); }catch(e){ document.getElementById('nm').innerHTML='<div class="msg err">الصوت ما اتحفظش: '+esc(e.message||e)+'</div>'; document.getElementById('ns').disabled=false; return; } }
 const {error}=await sb.from('pest_tasks').insert({body,target:'mgmt',kind:'note',reason,invoice_id:iid,created_by:me.id,sender_name:profile.display_name||'',audio_path:apath,audio_dur:v?v.dur:null});
 if(error){document.getElementById('nm').innerHTML='<div class="msg err">ما اتبعتتش: '+esc(error.message)+'</div>';document.getElementById('ns').disabled=false;return;}
 try{const u=(await roleUids('owner')).concat(await roleUids('storekeeper'));const tn=(trucks.find(t=>t.id===profile.truck_id)||{}).name||'مندوب';await notify(u,'note','ملاحظة من '+tn+' 📨',body.slice(0,140)+(v?' · رسالة صوتية '+v.dur+'ث':''),iid,null);}catch(e){}
 shell('ملاحظة للإدارة',`<div class="card done"><div class="tick">📨</div><div class="no">اتبعتت للإدارة ✔</div><p class="small">المالك والمخزن هيشوفوها في شاشة الملاحظات.</p><div id="dn" style="margin-top:14px"></div></div>`);
 (document.getElementById('dn').className='grid',document.getElementById('dn')).appendChild(homeBtn('🏠','الرئيسية','',back));
 };
}
const SREASONS=['نقص في صنف','بضاعة تالفة','مشكلة في تحميل عربية','مشكلة في مرتجع','أخرى'];
async function storeNoteNew(back){
 navEnter('storeNoteNew',()=>storeNoteNew(back));
 shell('ملاحظة للمالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>✍️ ابعت ملاحظة للمالك</h2>
 <label>الموضوع</label>
 <div id="rz">${SREASONS.map((r,i)=>`<button class="rz${i===0?' sel':''}" data-i="${i}" style="margin:4px 4px 0 0;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:14px">${esc(r)}</button>`).join('')}</div>
 <label style="margin-top:10px">التفاصيل</label>
 <textarea id="nt" rows="4" style="width:100%;font-family:inherit;font-size:16px;border:1.5px solid var(--line);border-radius:14px;padding:10px;resize:vertical" placeholder="مثال: صنف كذا خلص من المخزن ومحتاج توريد"></textarea>
 <div id="vhost" style="margin-top:12px"></div>
 <div id="nm"></div>
 <button class="big go" id="ns">ابعت للمالك</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.rz').forEach(b=>b.onclick=()=>{document.querySelectorAll('.rz').forEach(x=>{x.classList.remove('sel');x.style.borderColor='var(--line)';x.style.background='#fff';});b.classList.add('sel');b.style.borderColor='var(--g)';b.style.background='var(--gl)';});
 attachVoiceRecorder('vhost');
 document.getElementById('ns').onclick=async()=>{
 const sel=document.querySelector('.rz.sel');
 const reason=SREASONS[+sel.dataset.i];
 const txt=document.getElementById('nt').value.trim();
 const v=window.__voice;
 if(!txt && !v){ document.getElementById('nm').innerHTML='<div class="msg err">اكتب التفاصيل أو سجل رسالة صوتية</div>'; return; }
 const body='[المخزن] '+(txt||'رسالة صوتية')+(v?' 🎙️':'');
 document.getElementById('ns').disabled=true;
 let apath=null;
 if(v){ try{ apath=await uploadVoice(v.blob,'mgmt',v.ext); }catch(e){ document.getElementById('nm').innerHTML='<div class="msg err">الصوت ما اتحفظش: '+esc(e.message||e)+'</div>'; document.getElementById('ns').disabled=false; return; } }
 const {error}=await sb.from('pest_tasks').insert({body,target:'mgmt',kind:'note',reason,invoice_id:null,created_by:me.id,sender_name:profile.display_name||'المخزن',audio_path:apath,audio_dur:v?v.dur:null});
 if(error){document.getElementById('nm').innerHTML='<div class="msg err">ما اتبعتتش: '+esc(error.message)+'</div>';document.getElementById('ns').disabled=false;return;}
 try{const u=await roleUids('owner');await notify(u,'note','ملاحظة من المخزن 📨',(reason+(txt?' · '+txt:'')).slice(0,140)+(v?' · رسالة صوتية '+v.dur+'ث':''),null,null);}catch(e){}
 shell('ملاحظة للمالك',`<div class="card done"><div class="tick">📨</div><div class="no">وصلت للمالك ✔</div><p class="small">هتلاقيها في شاشة الملاحظات، والمالك هيتشعر بيها على طول.</p><div id="dn" style="margin-top:14px"></div></div>`);
 (document.getElementById('dn').className='grid',document.getElementById('dn')).appendChild(homeBtn('🏠','الرئيسية','',back));
 };
}
async function notesPage(back){
 navEnter('notesPage',()=>notesPage(back));
 const {data:rows}=await sb.from('pest_tasks').select('*').eq('kind','note').eq('target','mgmt').order('created_at',{ascending:false}).limit(60);
 const ids=[...new Set((rows||[]).map(r=>r.invoice_id).filter(Boolean))];
 let imap={};
 if(ids.length){try{const {data:ii}=await sb.from('pest_invoices').select('id,invoice_no').in('id',ids);(ii||[]).forEach(i=>imap[i.id]=i.invoice_no);}catch(e){}}
 const RROLE={owner:'المالك',storekeeper:'المخزن',sales:'مندوب'};
 let RMAP={};
 const uids=[...new Set((rows||[]).map(r=>r.created_by).filter(Boolean))];
 if(uids.length){try{const {data:pp}=await sb.from('pest_profiles').select('user_id,role').in('user_id',uids);(pp||[]).forEach(p=>RMAP[p.user_id]=p.role);}catch(e){}}
 shell('الملاحظات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📨 الملاحظات (${(rows||[]).filter(r=>r.status!=='done').length} مفتوحة)</h2>
 ${rows&&rows.length?rows.map(r=>`<div class="item" style="text-align:right;${r.status==='done'?'opacity:.55':''}">
 <div style="font-weight:700;font-size:16px">${esc(r.reason||'ملاحظة')}</div>
 <div class="small" style="margin-top:2px">${esc(r.body||'')}</div>
 <div class="cph" style="margin:4px 0">${esc(r.sender_name||'مستخدم')}${r.created_by===me.id?' (أنت)':' · '+(RROLE[RMAP[r.created_by]]||'')} · ${fmtDT(r.created_at)}${r.invoice_id&&imap[r.invoice_id]?' · فاتورة '+imap[r.invoice_id]:''}${r.read_at?' · اتقرت '+fmtDT(r.read_at):''}</div>
 ${r.audio_path?`<button class="pv" data-p="${r.audio_path}" style="margin:4px 0;padding:8px 12px;border-radius:12px;border:1.5px solid var(--g);background:var(--card);color:var(--g);font-family:inherit;font-size:14px;font-weight:800;cursor:pointer">▶️ اسمع الرسالة${r.audio_dur?' ('+r.audio_dur+'ث)':''}</button>`:''}
 ${r.status!=='done'?`<button class="big go" data-id="${r.id}" data-s="${r.status==='sent'?'read':'done'}" style="padding:8px;font-size:14px">${r.status==='sent'?'تم الاطلاع ✔':'تم الحل ✔✔'}</button>`:'<div class="cph" style="color:var(--g);font-weight:800">اتحلت ✔</div>'}
 </div>`).join(''):'<p class="small" style="text-align:center;padding:14px">مفيش ملاحظات لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.pv').forEach(b=>b.onclick=()=>playVoice(b.dataset.p));
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=async()=>{
 b.disabled=true;
 const upd=b.dataset.s==='read'?{status:'read',read_at:new Date().toISOString()}:{status:'done',done_at:new Date().toISOString()};
 const {error}=await sb.from('pest_tasks').update(upd).eq('id',b.dataset.id);
 if(error){alert('ما اتحفظش: '+error.message);b.disabled=false;return;}
 notesPage(back);
 });
}
async function openTaskCount(){
 try{const {data}=await sb.from('pest_tasks').select('id,created_by').eq('kind','task').neq('status','done');return (data||[]).filter(r=>r.created_by!==me.id).length;}catch(e){return 0;}
}

/* ---------------- PAYROLL (owner) + my salary (employee) ---------------- */
const SECTIONS=[['store','المخزن'],['truck1','عربية 1'],['truck2','عربية 2']];
const SECNAME=k=>{const f=SECTIONS.find(x=>x[0]===k);return f?f[1]:(k||'');};
const monthKey=()=>cairoDay(new Date()).slice(0,7);
const MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const fmtDay=iso=>{const q=String(iso||'').slice(0,10).split('-');return q.length===3?((+q[2])+' '+(MONTHS[+q[1]-1]||'')+' '+q[0]):'';};
const monthName=m=>{const p=String(m||'').split('-');const i=+p[1]-1;return (MONTHS[i]||m)+' '+p[0];};
const monthOpts=n=>{const out=[];const d=new Date();for(let i=0;i<n;i++){const y=d.getFullYear(),m=d.getMonth()-i;out.push(cairoDay(new Date(y,m,1)).slice(0,7));}return out;};

async function payrollLoad(){
 const [{data:emps},{data:advs},{data:pays}]=await Promise.all([
 sb.from('pest_employees').select('*').order('name'),
 sb.from('pest_payroll_advances').select('*').order('adv_date',{ascending:false}),
 sb.from('pest_payroll_pays').select('*')
 ]);
 return {emps:emps||[],advs:advs||[],pays:pays||[]};
}

async function payrollHome(back){ if(!can('payroll.view')){permDeny();return;}
 navEnter('payrollHome',()=>payrollHome(back));

 const {emps,advs,pays}=await payrollLoad();
 const mk=monthKey();
 const advM={},payM={};
 advs.forEach(a=>{if(String(a.adv_date||'').slice(0,7)===mk)advM[a.employee_id]=(advM[a.employee_id]||0)+(+a.amount||0);});
 pays.forEach(p=>{if(p.month===mk)payM[p.employee_id]=p;});
 const SECAR={store:'المخزن',sales:'المناديب',owner:'الإدارة',warehouse:'المخزن'};
 const extra=[...new Set(emps.map(e=>e.section).filter(k=>!SECTIONS.some(x=>x[0]===k)))];
 const groups=SECTIONS.concat(extra.map(k=>[k,SECAR[k]||'أقسام تانية']));
 let total=0;
 emps.forEach(e=>{total+=Math.max(0,(+e.monthly_salary||0)-(advM[e.id]||0)-((payM[e.id]||{}).amount||0));});
 let body='';
 groups.forEach(([k,n])=>{
 const list=emps.filter(e=>e.section===k);
 if(!list.length)return;
 body+='<div style="margin-top:14px"><div style="font-weight:800;color:var(--g);margin-bottom:6px">'+esc(n)+'</div>'+
 list.map(e=>{
 const adv=advM[e.id]||0, paid=(payM[e.id]||{}).amount||0;
 const rem=Math.max(0,(+e.monthly_salary||0)-adv-paid);
 return '<div class="item" data-e="'+e.id+'" style="text-align:right;cursor:pointer">'+
 '<div style="font-weight:700;font-size:16px">'+esc(e.name)+(e.role_label?' <span class="cph">'+esc(e.role_label)+'</span>':'')+'</div>'+
 '<div class="small">مرتب '+money(e.monthly_salary)+' · سلف '+money(adv)+(paid?' · اتدفع '+money(paid):'')+'</div>'+
 '<div style="font-weight:800;margin-top:2px;color:'+(rem?'var(--accInk)':'var(--g)')+'">'+(rem?'الباقي '+money(rem):'اتدفع ✔')+'</div>'+
 '</div>';
 }).join('')+'</div>';
 });
 shell('الموظفين',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>👥 الموظفين والمرتبات</h2>
 <p class="small" style="margin-bottom:4px">شهر ${monthName(mk)} · الباقي = المرتب − السلف − المدفوع</p>
 ${emps.length?'<div class="item" style="text-align:right;background:var(--gl);border:1.5px solid var(--g)"><div class="small">إجمالي الباقي لكل الموظفين الشهر ده</div><div style="font-weight:800;font-size:18px">'+money(total)+'</div></div>':''}
 ${body||'<p class="small" style="padding:10px">مفيش موظفين مسجلين لسه. اضغط "+ إضافة موظف" تحت.</p>'}
 <button class="big go" id="addemp" style="margin-top:12px">➕ إضافة موظف</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('addemp').onclick=()=>empEdit(null,()=>payrollHome(back));
 document.querySelectorAll('[data-e]').forEach(el=>el.onclick=()=>employeePage(el.dataset.e,()=>payrollHome(back)));
}

async function employeePage(id,back){
 navEnter('employeePage',()=>employeePage(id, back));
 const [{data:emp},{data:advs},{data:pays}]=await Promise.all([
 sb.from('pest_employees').select('*').eq('id',id).maybeSingle(),
 sb.from('pest_payroll_advances').select('*').eq('employee_id',id).order('adv_date',{ascending:false}),
 sb.from('pest_payroll_pays').select('*').eq('employee_id',id).order('month',{ascending:false})
 ]);
 if(!emp){ shell('الموظف',`<button class="back" id="bk">→ رجوع</button><div class="card"><p class="small">الموظف مش موجود.</p></div>`); document.getElementById('bk').onclick=navBack; return; }
 const mk=monthKey();
 const advM=(advs||[]).filter(a=>String(a.adv_date||'').slice(0,7)===mk);
 const advSum=advM.reduce((t,a)=>t+(+a.amount||0),0);
 const paid=(pays||[]).find(p=>p.month===mk);
 const rem=Math.max(0,(+emp.monthly_salary||0)-advSum-(paid?(+paid.amount||0):0));
 const hist=monthOpts(6).map(m=>{
 const a=(advs||[]).filter(x=>String(x.adv_date||'').slice(0,7)===m).reduce((t,x)=>t+(+x.amount||0),0);
 const p=(pays||[]).find(x=>x.month===m);
 return {m,adv:a,paid:p?(+p.amount||0):0};
 }).filter(x=>x.adv||x.paid||x.m===mk);
 shell('الموظف',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${esc(emp.name)}</h2>
 <p class="small">${esc(SECNAME(emp.section))}${emp.role_label?' · '+esc(emp.role_label):''}${emp.user_id?' · عنده حساب دخول':''}</p>
 <div class="item" style="text-align:right"><div class="small">المرتب الشهري</div><div style="font-weight:800;font-size:18px">${money(emp.monthly_salary)}</div></div>
 <div class="item" style="text-align:right"><div class="small">سلف شهر ${monthName(mk)}</div><div style="font-weight:800;font-size:18px">${money(advSum)}</div></div>
 <div class="item" style="text-align:right;background:var(--gl);border:1.5px solid var(--g)"><div class="small">الباقي له الشهر ده</div><div style="font-weight:800;font-size:20px">${paid?'0 ج.م (اتدفع)':money(rem)}</div></div>
 <button class="big go" id="pay" style="margin-top:10px" ${paid?'disabled style="opacity:.5;margin-top:10px"':''}>${paid?'✔ المرتب اتدفع '+fmtDay(paid.paid_on):'💵 ادفع مرتب '+monthName(mk)}</button>
 <div style="display:flex;gap:8px;margin-top:8px">
 <button class="big" id="adv" style="flex:1">➖ سلفة</button>
 <button class="big" id="edit" style="flex:1">✏️ تعديل</button>
 </div>
 <div id="pm"></div>
 ${advM.length?'<div style="margin-top:14px"><div style="font-weight:800;margin-bottom:6px">سلف الشهر</div>'+advM.map(a=>'<div class="item" style="text-align:right"><div>'+money(a.amount)+' · '+esc(a.note||'')+'</div><div class="cph">'+esc(a.adv_date)+'</div></div>').join('')+'</div>':''}
 ${hist.length?'<div style="margin-top:14px"><div style="font-weight:800;margin-bottom:6px">السجل</div><table><tr><th>الشهر</th><th>سلف</th><th>اتدفع</th><th>الباقي</th></tr>'+hist.map(h=>'<tr><td>'+monthName(h.m)+'</td><td>'+money(h.adv)+'</td><td>'+(h.paid?money(h.paid):'—')+'</td><td>'+money(Math.max(0,(+emp.monthly_salary||0)-h.adv-h.paid))+'</td></tr>').join('')+'</table></div>':''}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('edit').onclick=()=>empEdit(emp,()=>employeePage(id,back));
 document.getElementById('adv').onclick=()=>advNew(emp,()=>employeePage(id,back));
 const pb=document.getElementById('pay');
 if(pb&&!paid)pb.onclick=async()=>{
 if(!rem){document.getElementById('pm').innerHTML='<div class="msg err">مفيش باقي يتدفع.</div>';return;}
 pb.disabled=true;
 const {error}=await sb.from('pest_payroll_pays').insert({employee_id:emp.id,month:mk,amount:rem,paid_on:cairoDay(new Date()),created_by:me.id});
 if(error){document.getElementById('pm').innerHTML='<div class="msg err">ما اتحفظش: '+esc(error.message)+'</div>';pb.disabled=false;return;}
 employeePage(id,back);
 };
}

async function advNew(emp,back){
 navEnter('advNew',()=>advNew(emp, back));
 shell('سلفة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>➖ سلفة لـ ${esc(emp.name)}</h2>
 <label>المبلغ</label>
 <input id="av" type="number" inputmode="decimal" placeholder="0" style="width:100%;font-size:18px">
 <label>التاريخ</label>
 ${dateField('ad',cairoDay(new Date()),null,false)}
 <label>ملاحظة (اختياري)</label>
 <input id="an" placeholder="مثال: سلفة نص الشهر" style="width:100%">
 <div id="am"></div>
 <button class="big go" id="ok">احفظ السلفة</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('ok').onclick=async()=>{
 const amt=+document.getElementById('av').value||0;
 if(amt<=0){document.getElementById('am').innerHTML='<div class="msg err">اكتب مبلغ أكبر من صفر</div>';return;}
 const {error}=await sb.from('pest_payroll_advances').insert({employee_id:emp.id,amount:amt,adv_date:document.getElementById('ad').value||cairoDay(new Date()),note:document.getElementById('an').value.trim()||null,created_by:me.id});
 if(error){document.getElementById('am').innerHTML='<div class="msg err">ما اتحفظتش: '+esc(error.message)+'</div>';return;}
 navBack();
 };
}

async function empEdit(emp,back){
 navEnter('empEdit',()=>empEdit(emp, back));
 let profs=[];
 try{const {data}=await sb.from('pest_profiles').select('user_id,display_name,role');profs=data||[];}catch(e){}
 const ROLES={owner:'مالك',storekeeper:'مشرف مخزن',sales:'مندوب'};
 const cur=emp||{name:'',section:'store',role_label:'',monthly_salary:0,user_id:null};
 shell(emp?'تعديل موظف':'موظف جديد',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${emp?'✏️ تعديل '+esc(emp.name):'➕ موظف جديد'}</h2>
 <label>الاسم</label>
 <input id="en" value="${esc(cur.name)}" placeholder="اسم الموظف" style="width:100%">
 <label>القسم</label>
 <select id="es">${SECTIONS.map(([k,n])=>`<option value="${k}"${cur.section===k?' selected':''}>${n}</option>`).join('')}${SECTIONS.some(x=>x[0]===cur.section)?'':`<option value="${esc(cur.section)}" selected>${esc(cur.section)}</option>`}</select>
 <label>الوظيفة</label>
 <input id="er" value="${esc(cur.role_label||'')}" placeholder="مثال: مشرف مخزن / مساعد عربية" style="width:100%">
 <label>المرتب الشهري</label>
 <input id="esal" type="number" inputmode="decimal" value="${+cur.monthly_salary||0}" style="width:100%;font-size:18px">
 <label>حساب الدخول (اختياري — للموظف اللي بيدخل التطبيق)</label>
 <select id="eu"><option value="">مفيش حساب</option>${profs.map(p=>`<option value="${p.user_id}"${cur.user_id===p.user_id?' selected':''}>${esc(p.display_name||'')} (${ROLES[p.role]||p.role})</option>`).join('')}</select>
 <div id="em"></div>
 <button class="big go" id="ok">${emp?'احفظ التعديل':'أضف الموظف'}</button>
 ${emp?'<button class="big" id="del" style="margin-top:8px;color:var(--redInk);border-color:var(--redBg)">حذف الموظف</button>':''}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('ok').onclick=async()=>{
 const name=document.getElementById('en').value.trim();
 if(!name){document.getElementById('em').innerHTML='<div class="msg err">اكتب اسم الموظف</div>';return;}
 const row={name,section:document.getElementById('es').value,role_label:document.getElementById('er').value.trim()||null,monthly_salary:+document.getElementById('esal').value||0,user_id:document.getElementById('eu').value||null};
 const q=emp?sb.from('pest_employees').update(row).eq('id',emp.id):sb.from('pest_employees').insert(row);
 const {error}=await q;
 if(error){document.getElementById('em').innerHTML='<div class="msg err">ما اتحفظش: '+esc(error.message)+'</div>';return;}
 navBack();
 };
 const del=document.getElementById('del');
 if(del)del.onclick=async()=>{
 if(!confirm('حذف '+cur.name+' وكل سلفه ومرتباته؟'))return;
 const {error}=await sb.from('pest_employees').delete().eq('id',emp.id);
 if(error){document.getElementById('em').innerHTML='<div class="msg err">ما اتحذفش: '+esc(error.message)+'</div>';return;}
 navBack();
 };
}

async function myPayroll(back){ if(!can('payroll.view')){permDeny();return;}
 navEnter('myPayroll',()=>myPayroll(back));

 const {data:emp}=await sb.from('pest_employees').select('*').eq('user_id',me.id).maybeSingle();
 if(!emp){
 shell('مرتبي',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💵 مرتبي</h2><p class="small">لسه مفيش مرتب متسجل باسمك. كلم المالك.</p></div>`);
 document.getElementById('bk').onclick=navBack; return;
 }
 const [{data:advs},{data:pays}]=await Promise.all([
 sb.from('pest_payroll_advances').select('*').eq('employee_id',emp.id).order('adv_date',{ascending:false}),
 sb.from('pest_payroll_pays').select('*').eq('employee_id',emp.id).order('month',{ascending:false})
 ]);
 const mk=monthKey();
 const advM=(advs||[]).filter(a=>String(a.adv_date||'').slice(0,7)===mk);
 const advSum=advM.reduce((t,a)=>t+(+a.amount||0),0);
 const paid=(pays||[]).find(p=>p.month===mk);
 const rem=Math.max(0,(+emp.monthly_salary||0)-advSum-(paid?(+paid.amount||0):0));
 const hist=monthOpts(6).map(m=>{
 const a=(advs||[]).filter(x=>String(x.adv_date||'').slice(0,7)===m).reduce((t,x)=>t+(+x.amount||0),0);
 const p=(pays||[]).find(x=>x.month===m);
 return {m,adv:a,paid:p?(+p.amount||0):0};
 }).filter(x=>x.adv||x.paid||x.m===mk);
 shell('مرتبي',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💵 مرتبي — ${esc(emp.name)}</h2>
 <p class="small">${esc(SECNAME(emp.section))}${emp.role_label?' · '+esc(emp.role_label):''}</p>
 <div class="item" style="text-align:right"><div class="small">المرتب الشهري</div><div style="font-weight:800;font-size:18px">${money(emp.monthly_salary)}</div></div>
 <div class="item" style="text-align:right"><div class="small">سلفي شهر ${monthName(mk)}</div><div style="font-weight:800;font-size:18px">${money(advSum)}</div></div>
 <div class="item" style="text-align:right;background:var(--gl);border:1.5px solid var(--g)"><div class="small">الباقي ليّا الشهر ده</div><div style="font-weight:800;font-size:20px">${paid?'0 ج.م (اتقبض)':money(rem)}</div></div>
 ${advM.length?'<div style="margin-top:12px"><div style="font-weight:800;margin-bottom:6px">السلف</div>'+advM.map(a=>'<div class="item" style="text-align:right"><div>'+money(a.amount)+' · '+esc(a.note||'')+'</div><div class="cph">'+esc(a.adv_date)+'</div></div>').join('')+'</div>':''}
 ${hist.length?'<div style="margin-top:12px"><div style="font-weight:800;margin-bottom:6px">الشهور اللي فاتت</div><table><tr><th>الشهر</th><th>سلف</th><th>اتقبض</th><th>الباقي</th></tr>'+hist.map(h=>'<tr><td>'+monthName(h.m)+'</td><td>'+money(h.adv)+'</td><td>'+(h.paid?money(h.paid):'—')+'</td><td>'+money(Math.max(0,(+emp.monthly_salary||0)-h.adv-h.paid))+'</td></tr>').join('')+'</table></div>':''}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

/* ---------------- NOTIFICATIONS ---------------- */
const NICONS={order_new:'📝',invoice_new:'🧾',delivered:'✅',invoice_edit:'✏️',invoice_cancel:'🚫',credit_note:'↩️',truck_load:'🚚',payment:'💰',stock_low:'⚠️',task:'📋',note:'💬',eod:'📊',return_done:'↩️'};
function homeForRole(){return profile.role==='sales'?salesHome:(profile.role==='storekeeper'?storeHome:ownerHome);}
async function updateBell(){
 const b=document.getElementById('bellb');if(!b)return;
 const now=Date.now();
 if(window.__bellAt&&now-window.__bellAt<45000&&window.__bellN!=null){const n=window.__bellN;b.style.display=n?'flex':'none';b.textContent=n>99?'99+':n;return;}
 try{const {count}=await sb.from('pest_notifications').select('id',{count:'exact',head:true}).eq('user_id',me.id).is('read_at',null);const n=count||0;window.__bellN=n;window.__bellAt=Date.now();b.style.display=n?'flex':'none';b.textContent=n>99?'99+':n;}catch(e){}}
async function notifsPage(back){
 navEnter('notifsPage',()=>notifsPage(back));
 const {data:rows}=await sb.from('pest_notifications').select('*').eq('user_id',me.id).order('created_at',{ascending:false}).limit(80);
 shell('الإشعارات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>الإشعارات</h2>
 ${rows&&rows.length?rows.map(r=>`<div class="item notif${r.read_at?'':' new'}" data-id="${r.id}" data-inv="${r.invoice_id||''}">
 <div class="nf-h"><span class="nf-ic">${IC(NICONS[r.type]||'🔔')}</span><b>${esc(r.title)}</b></div>
 ${r.body?`<div class="small">${esc(r.body)}</div>`:''}
 <div class="cph">${fmtDT(r.created_at)}${r.read_at?'':' · <span class="nf-new">جديد</span>'}</div>
 </div>`).join(''):'<p class="small" style="text-align:center;padding:14px">مفيش إشعارات لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('.notif').forEach(d=>d.onclick=async()=>{
 await sb.from('pest_notifications').update({read_at:new Date().toISOString()}).eq('id',d.dataset.id).is('read_at',null);
 if(d.dataset.inv)invoiceDetail(d.dataset.inv,()=>notifsPage(back)); else notifsPage(back);
 });
}

/* ---------------- TRUCKS DASHBOARD ---------------- */
function sellPickTruck(back){
 navEnter('sellPickTruck',()=>sellPickTruck(back));
 const list=(trucks||[]).filter(t=>t.active);
 shell('بيع من عربية',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>هتبيع من أنهي عربية؟</h2>
 <p class="small">الكمية هتتخصم من رصيد العربية زي ما المندوب بيعمل بالظبط.</p>
 ${list.length?list.map(t=>`<button class="big go" data-t="${t.id}" style="width:100%;justify-content:center;margin-top:10px;padding:14px;font-size:16px">🚚 ${esc(t.name)}</button>`).join(''):'<p class="small">مفيش عربيات متسجلة.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>saleNew(null,{truck_id:b.dataset.t}));
}
async function trucksDash(back,pick){
 navEnter('trucksDash',()=>trucksDash(back,pick));
 const {data:__wo}=await sb.from('pest_writeoffs').select('truck_id,product_id,qty');
 const [{data:tr},pr,{data:lds},{data:sold},{data:rts},{data:pend},{data:ds}]=await Promise.all([
 sb.from('pest_trucks').select('*').eq('active',true).order('name'),
 productsCached(),
 sb.from('pest_loads').select('truck_id,product_id,qty'),
 sb.from('pest_invoice_items').select('product_id,qty,unit_price,pest_invoices!inner(truck_id,delivered)').eq('pest_invoices.delivered',true),
 sb.from('pest_returns').select('truck_id,product_id,qty,surplus'),
 sb.from('pest_invoices').select('id,truck_id').eq('delivered',false),
 sb.from('pest_v_daily_sales').select('*').eq('day',cairoDay(new Date()))]);
 const P={},PU={},PP={},PK={};(pr||[]).forEach(p=>{P[p.id]=p.name;PU[p.id]=p.unit;PP[p.id]=+p.price||0;PK[p.id]=+p.pack_qty||0;});
 const truckList=(tr||[]).slice();
 const dayTot={},pendN={};
 (ds||[]).forEach(r=>{dayTot[r.truck_id]=+r.total||0;});
 (pend||[]).forEach(r=>{pendN[r.truck_id]=(pendN[r.truck_id]||0)+1;});
 const rows=truckList.map(t=>{
 const prod={};
 const rec=pid=>prod[pid]||(prod[pid]={loaded:0,sold:0,ret:0,sur:0,val:0});
 (lds||[]).forEach(r=>{if(r.truck_id===t.id)rec(r.product_id).loaded+=+r.qty||0;});
 (sold||[]).forEach(r=>{const iv=r.pest_invoices||{};if(iv.truck_id===t.id){const x=rec(r.product_id);x.sold+=+r.qty||0;x.val+=(+r.qty||0)*(+r.unit_price||0);}});
 (rts||[]).forEach(r=>{if(r.truck_id===t.id){const x=rec(r.product_id);x.ret+=+r.qty||0;x.sur+=(+r.surplus||0);}});
 (__wo||[]).forEach(r=>{if(r.truck_id===t.id)rec(r.product_id).wo=(rec(r.product_id).wo||0)+(+r.qty||0);});
 const items=Object.keys(prod).map(pid=>{const x=prod[pid];return {pid,name:P[pid]||'',unit:PU[pid]||'',loaded:x.loaded,sold:x.sold,ret:x.ret,sur:x.sur||0,wo:x.wo||0,val:x.val,remain:x.loaded-x.sold-x.ret+(x.sur||0)-(x.wo||0)};}).filter(x=>x.name&&(x.loaded>0||x.sold>0||x.ret>0)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
 const sum=k=>items.reduce((t,x)=>t+(+x[k]||0),0);
 return {t,items,loaded:sum('loaded'),sold:sum('sold'),ret:sum('ret'),sur:sum('sur'),wo:sum('wo'),remain:sum('remain'),val:sum('val'),today:dayTot[t.id]||0,pend:pendN[t.id]||0};
 });
 const arPl=(n,one,two,few,many)=>{const k=+n;if(k===1)return one;if(k===2)return two;if(k>=3&&k<=10)return few;return many;};
 const packTxt=(qty,pid)=>{const pk=PK[pid]||0;const q=+qty||0;if(!pk||!(q>0))return '';const c=Math.floor(q/pk),r=Math.round((q-c*pk)*100)/100;const cw=arPl(c,'كرتونة','كرتونتين','كراتين','كرتونة'),uw=arPl(r,'عبوة','عبوتين','عبوات','عبوة');if(!c)return `أقل من كرتونة (الكرتونة ${fmt(pk)})`;return `${fmt(c)} ${cw}${r?' + '+fmt(r)+' '+uw:''} (الكرتونة ${fmt(pk)})`;};
 const rowHtml=(x,i)=>{const pk=packTxt(x.remain,x.pid);const val=x.remain*(PP[x.pid]||0);
 return `<div class="trow" data-i="${i}" style="display:${i>=30?'none':'flex'};justify-content:space-between;align-items:flex-start;gap:10px;padding:11px 2px;border-bottom:1px solid var(--line)">
 <div style="min-width:0"><b style="display:block">${esc(x.name)}</b>${pk?`<div class="cph">= ${pk}</div>`:''}${x.sold?`<div class="cph">اتباع ${fmt(x.sold)}</div>`:''}</div>
 <div style="text-align:left;white-space:nowrap"><b>${qtyW(x.remain,x.unit)}</b><div class="cph">${money(val)}</div></div>
 </div>`;};
 const isRep=profile&&profile.role==='sales';
 const vis=rows.filter(r=>!isRep||r.t.id===profile.truck_id);
 if(!vis.length){shell('حركة العربيات',`<button class="back" id="bk">→ رجوع</button><div class="card"><p class="small">مفيش عربيات متسجلة.</p></div>`);document.getElementById('bk').onclick=navBack;return;}
 const activeId=(pick&&vis.some(r=>r.t.id===pick))?pick:(vis.slice().sort((a,b)=>b.remain-a.remain)[0]||vis[0]).t.id;
 const tabs=vis.length>1?`<div class="tabs" id="ttabs" style="margin-bottom:12px">${vis.map(r=>`<button class="tab${r.t.id===activeId?' sel':''}" data-t="${r.t.id}">🚚 ${esc(r.t.name)}</button>`).join('')}</div>`:'';
 shell('حركة العربيات',`<button class="back" id="bk">→ رجوع</button>
 ${tabs}
 ${vis.map(r=>{const shown=r.items.filter(x=>x.remain>0.0001);const extra=shown.length>30;
 return `<div class="card tcard" data-truck="${r.t.id}" style="${r.t.id===activeId?'':'display:none'}">
 <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
 <h2 style="margin:0">🚚 ${esc(r.t.name)}</h2>
 ${r.pend?`<span class="pill">⏳ ${r.pend} مستنية تسليم</span>`:''}
 </div>
 <div class="stats stats4" style="margin:12px 0 10px">
 <div class="stat"><div class="v">${fmt(r.loaded)}</div><div class="l">اتحمّل</div></div>
 <div class="stat"><div class="v">${fmt(r.sold)}</div><div class="l">اتسلّم للعملاء</div></div>
 <div class="stat"><div class="v">${fmt(r.ret)}</div><div class="l">مرتجع للمخزن</div></div>
 <div class="stat"><div class="v">${qtyS(r.remain)}</div><div class="l">متبقي</div></div>
 </div>
 <p class="small" style="margin:0 0 6px">الحساب: اتحمّل ${fmt(r.loaded)} − اتباع ${fmt(r.sold)}${r.ret?' − مرتجع '+fmt(r.ret):''}${r.wo?' − شطب '+fmt(r.wo):''}${r.sur?' + زيادة استلام '+fmt(r.sur):''} = الباقي ${qtyS(r.remain)}</p>
 <div class="msg ok" style="font-size:14px;margin:0 0 4px">مبيعات النهاردة: <b>${money(r.today)}</b>${r.val?' · قيمة اللي اتباع: '+money(r.val):''}</div>
 ${(profile.role!=='sales')?`<button class="big go sellbtn" data-sell="${r.t.id}" style="width:100%;justify-content:center;margin:6px 0 4px;padding:12px;font-size:15px">🧾 فاتورة بيع من ${esc(r.t.name)}</button>`:''}
 <div class="small" style="margin:10px 0 2px;font-weight:800">أصناف العربية (${fmt(shown.length)} صنف · ${qtyW(r.remain)}</div>
 <div class="titems" id="tl-${r.t.id}">${shown.length?shown.map(rowHtml).join(''):'<p class="small" style="margin-top:10px">مفيش أصناف عليها رصيد في العربية دي.</p>'}</div>
 ${extra?`<button class="big tmore" data-truck="${r.t.id}" style="margin-top:12px;padding:12px;font-size:15px;justify-content:center">شوف الباقي (${shown.length-30} صنف)</button>`:''}
 </div>`;}).join('')}`);
 document.getElementById('bk').onclick=navBack;
 const tb=[...document.querySelectorAll('#ttabs .tab')];
 tb.forEach(b=>b.onclick=()=>{tb.forEach(x=>x.classList.toggle('sel',x===b));document.querySelectorAll('.tcard').forEach(c=>{c.style.display=c.dataset.truck===b.dataset.t?'':'none';});});
 document.querySelectorAll('.sellbtn').forEach(b=>b.onclick=()=>saleNew(null,{truck_id:b.dataset.sell}));
 document.querySelectorAll('.tmore').forEach(b=>b.onclick=()=>{
 const box=document.getElementById('tl-'+b.dataset.truck);if(!box)return;
 const hidden=[...box.querySelectorAll('.trow')].filter(r=>r.style.display==='none');
 hidden.slice(0,50).forEach(r=>{r.style.display='flex';});
 const left=[...box.querySelectorAll('.trow')].filter(r=>r.style.display==='none').length;
 if(left)b.textContent='شوف الباقي ('+left+' صنف)';else b.remove();
 });
}

/* ---------------- OWNER ---------------- */

/* ---------------- BACKUP EXPORT (owner) ---------------- */
const BK_TABLES=[
 ['pest_products','الأصناف'],['pest_customers','العملاء'],['pest_trucks','العربيات'],
 ['pest_warehouse_in','إدخال المخزن'],['pest_loads','تحميل العربيات'],['pest_returns','المرتجعات'],
 ['pest_invoices','الفواتير'],['pest_invoice_items','بنود الفواتير'],['pest_payments','المدفوعات'],
 ['pest_orders','طلبات العملاء'],['pest_order_items','بنود الطلبات'],['pest_tasks','المهام'],['pest_notifications','الإشعارات'],['pest_credit_notes','إشعارات الدائن'],['pest_credit_note_items','بنود إشعارات الدائن'],['pest_cash_receipts','استلام الكاش'],['pest_audit_log','سجل التغييرات'],['pest_profiles','المستخدمين']];
function bkCrc32(bytes){
 let tbl=bkCrc32.t;
 if(!tbl){tbl=bkCrc32.t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);tbl[n]=c>>>0;}}
 let crc=0xFFFFFFFF;
 for(let i=0;i<bytes.length;i++)crc=tbl[(crc^bytes[i])&0xFF]^(crc>>>8);
 return (crc^0xFFFFFFFF)>>>0;
}
function bkZip(files){
 const enc=new TextEncoder(); const chunks=[]; const centrals=[]; let offset=0;
 for(const f of files){
 const name=enc.encode(f.name); const crc=bkCrc32(f.data);
 const local=new Uint8Array(30+name.length+f.data.length);
 const dv=new DataView(local.buffer);
 dv.setUint32(0,0x04034b50,true); dv.setUint16(4,20,true); dv.setUint16(6,0x0800,true);
 dv.setUint16(8,0,true); dv.setUint16(10,0,true); dv.setUint16(12,0x21,true);
 dv.setUint32(14,crc,true); dv.setUint32(18,f.data.length,true); dv.setUint32(22,f.data.length,true);
 dv.setUint16(26,name.length,true); dv.setUint16(28,0,true);
 local.set(name,30); local.set(f.data,30+name.length);
 const off0=offset; chunks.push(local); offset+=local.length;
 const c=new Uint8Array(46+name.length);
 const cd=new DataView(c.buffer);
 cd.setUint32(0,0x02014b50,true); cd.setUint16(4,20,true); cd.setUint16(6,20,true); cd.setUint16(8,0x0800,true);
 cd.setUint16(10,0,true); cd.setUint16(12,0,true); cd.setUint16(14,0x21,true);
 cd.setUint32(16,crc,true); cd.setUint32(20,f.data.length,true); cd.setUint32(24,f.data.length,true);
 cd.setUint16(28,name.length,true); cd.setUint16(30,0,true); cd.setUint16(32,0,true);
 cd.setUint16(34,0,true); cd.setUint16(36,0,true); cd.setUint32(38,0,true);
 cd.setUint32(42,off0,true);
 c.set(name,46); centrals.push(c);
 }
 let cdSize=0; centrals.forEach(c=>cdSize+=c.length);
 const end=new Uint8Array(22); const ed=new DataView(end.buffer);
 ed.setUint32(0,0x06054b50,true); ed.setUint16(4,0,true); ed.setUint16(6,0,true);
 ed.setUint16(8,files.length,true); ed.setUint16(10,files.length,true);
 ed.setUint32(12,cdSize,true); ed.setUint32(16,offset,true); ed.setUint16(20,0,true);
 const all=new Uint8Array(offset+cdSize+22); let pos=0;
 chunks.forEach(c=>{all.set(c,pos);pos+=c.length;});
 centrals.forEach(c=>{all.set(c,pos);pos+=c.length;});
 all.set(end,pos);
 return all;
}
function bkXmlEsc(v){return String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,'');}
function bkColL(n){let s='';while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26);}return s;}
function bkSheet2(headers,rows,widths){
 const esc=bkXmlEsc;
 let cols='<cols>';
 headers.forEach((h,i)=>{const w=(widths&&widths[i])||Math.min(38,Math.max(14,String(h).length+8));cols+='<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>';});
 cols+='</cols>';
 let out='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'+cols+'<sheetData>';
 out+='<row r="1" ht="22" customHeight="1">'+headers.map((h,i)=>'<c r="'+bkColL(i+1)+'1" s="1" t="inlineStr"><is><t>'+esc(h)+'</t></is></c>').join('')+'</row>';
 rows.forEach((r,ri)=>{
 out+='<row r="'+(ri+2)+'">'+headers.map((h,i)=>{
 const v=r[i]; if(v===null||v===undefined||v==='')return '';
 const ref=bkColL(i+1)+(ri+2);
 if(typeof v==='number'&&isFinite(v))return '<c r="'+ref+'" s="2"><v>'+v+'</v></c>';
 return '<c r="'+ref+'" t="inlineStr"><is><t>'+esc(v)+'</t></is></c>';
 }).join('')+'</row>';
 });
 return out+'</sheetData></worksheet>';
}
function bkXlsx(sheets){
 const enc=new TextEncoder();
 const escN=n=>bkXmlEsc(n).replace(/[\[\]\:\*\?\/\\]/g,'').slice(0,31)||'Sheet';
 const wb='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map((x,i)=>'<sheet name="'+escN(x.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>';
 const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map((x,i)=>'<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rId'+(sheets.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
 const ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((x,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>';
 const rootRels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
 const styles='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0F7B3F"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf xfId="0"/><xf xfId="0" fontId="1" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf xfId="0" numFmtId="4" applyNumberFormat="1"/></cellXfs></styleSheet>';
 const files=[{name:'[Content_Types].xml',data:enc.encode(ct)},{name:'_rels/.rels',data:enc.encode(rootRels)},{name:'xl/workbook.xml',data:enc.encode(wb)},{name:'xl/_rels/workbook.xml.rels',data:enc.encode(rels)},{name:'xl/styles.xml',data:enc.encode(styles)}];
 sheets.forEach((x,i)=>files.push({name:'xl/worksheets/sheet'+(i+1)+'.xml',data:enc.encode(x.xml)}));
 return bkZip(files);
}
async function bkAll(t){
 if(window.__bkSnap){const r=window.__bkSnap[t]; return {rows:Array.isArray(r)?r:[],err:''};}
 const rows=[]; let from=0;
 for(;;){ const {data,error}=await sb.from(t).select('*').range(from,from+999); if(error)return {rows,err:error.message}; rows.push(...(data||[])); if(!data||data.length<1000)break; from+=1000; }
 return {rows,err:''};
}
/* ---------- نسخة JSON كاملة: قراءة وتنزيل بس، مفيش أي كتابة على البيانات ---------- */
const BK_JSON_TABLES=['pest_products','pest_product_costs','pest_customers','pest_customer_prices','pest_invoices','pest_invoice_items','pest_invoice_item_costs','pest_payments','pest_orders','pest_order_items','pest_trucks','pest_truck_lots','pest_batches','pest_batch_moves','pest_loads','pest_warehouse_in','pest_returns','pest_return_checks','pest_return_check_items','pest_writeoffs','pest_suppliers','pest_supplier_prices','pest_supplier_payments','pest_purchase_invoices','pest_purchase_items','pest_expenses','pest_cash_receipts','pest_closings','pest_employees','pest_payroll_pays','pest_payroll_advances','pest_tasks','pest_notifications','pest_rep_perms','pest_profiles','pest_audit_log','settings'];
async function bkJsonBuild(onStep){
 const data={}, errs=[];
 const list=BK_JSON_TABLES.slice();
 let next=0, done=0;
 const worker=async()=>{
  for(;;){
   const i=next++; if(i>=list.length)return;
   const t=list[i];
   const r=await bkAll(t);
   data[t]=(r.rows||[]);
   done++;
   if(onStep)onStep(t,done,list.length);
   if(r.err)errs.push(t+' → '+r.err);
  }
 };
 await Promise.all([worker(),worker(),worker(),worker(),worker(),worker()]);
 return {obj:{at:new Date().toISOString(),project:'yomiwucdhbnkktafijpo',data:data},errs:errs};
}
async function backupJson(back){
 navEnter('backupJson',()=>backupJson(back));
 shell('نسخة JSON',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>نسخة JSON كاملة</h2>
 <p class="small">بينزّل ملف واحد فيه كل جداول الشركة (37 جدول) بنفس شكل نسخة 11 ديسمبر: التاريخ والمشروع والبيانات. بيقرأ وينزّل بس — مفيش أي تعديل على أي بيانات.</p>
 <button class="big go" id="bkjgo" style="width:100%">نزّل نسخة JSON دلوقتي</button>
 <div id="bkjst" class="small" style="margin-top:10px"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('bkjgo').onclick=async()=>{
  const st=document.getElementById('bkjst'), btn=document.getElementById('bkjgo');
  btn.disabled=true; btn.style.opacity=.6;
  st.textContent='بيقرا البيانات…';
  const t0=Date.now();
  const res=await bkJsonBuild((t,d,n)=>{st.textContent='بيقرا '+d+' من '+n+' ('+t.replace('pest_','').replace(/_/g,' ')+')…';});
  const secs=Math.max(1,Math.round((Date.now()-t0)/1000));
  const txt=JSON.stringify(res.obj);
  const bytes=new Blob([txt]).size;
  const keys=Object.keys(res.obj.data).length;
  const rows=Object.keys(res.obj.data).reduce((a,k)=>a+res.obj.data[k].length,0);
  const bad=res.errs.length;
  const name='laiq-backup-'+cairoDay(new Date())+(bad?'-ناقص':'')+'.json';
  const blob=new Blob([txt],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob); a.download=name;
  document.body.appendChild(a); a.click();
  setTimeout(()=>{try{URL.revokeObjectURL(a.href);}catch(e){} a.remove();},3000);
  btn.disabled=false; btn.style.opacity=1;
  st.innerHTML=(bad
    ? '<div class="msg err"><b>النسخة ناقصة — '+bad+' جدول ما اتقريش ومش موجودين في الملف:</b><br>'+esc(res.errs.join('<br>'))+'<br><b>متعتمدش على الملف ده كنسخة كاملة.</b></div>'
    : '')
   +'<div class="msg '+(bad?'err':'ok')+'">نزل الملف: <b>'+esc(name)+'</b><br>'+keys+' جدول · '+rows+' صف · '+(Math.round(bytes/1024))+' كيلوبايت · '+secs+' ثانية'+(bad?' · <b>ناقص '+bad+'</b>':' · كامل ✓')+'</div>';
 };
}
async function backupAll(back){
 navEnter('backupAll',()=>backupAll(back));
 shell('المالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>💾 نسخة احتياطية</h2>
 <p class="small">بينزّل كل بيانات الشركة في ملف إكسل حقيقي (.xlsx) — صفحة لكل حاجة، بأسماء العملاء والأصناف والعربيات (مش أكواد)، وتواريخ مقروءة. بيفتح في إكسل وجوجل شيتس وعلى الموبايل.</p>
 <button class="big go" id="bkgo">نزّل النسخة دلوقتي</button>
 <div id="bkst" class="small" style="margin-top:10px"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('bkgo').onclick=async()=>{
 const st=document.getElementById('bkst'), btn=document.getElementById('bkgo');
 btn.disabled=true; btn.style.opacity=.6;
 const sheets=[];
 const d=iso=>{try{const x=new Date(iso);const p=n=>String(n).padStart(2,'0');return p(x.getDate())+'/'+p(x.getMonth()+1)+'/'+x.getFullYear()+' '+p(x.getHours())+':'+p(x.getMinutes());}catch(e){return '';}};
 const ROLES={owner:'مالك',storekeeper:'مشرف مخزن',sales:'مندوب'};
 const STL2={sent:'اتبعتت',read:'اتقرت',done:'اتعملت'};
 const TYPES={order_new:'طلب جديد',invoice_new:'فاتورة جديدة',delivered:'تسليم',invoice_edit:'تعديل فاتورة',invoice_cancel:'إلغاء فاتورة',credit_note:'إشعار دائن',truck_load:'تحميل عربية',payment:'تحصيل',stock_low:'نواقص',task:'مهمة',note:'ملاحظة',return_done:'استلام مرتجع'};
 const step=async(label,fn)=>{st.textContent='بيجهّز: '+label;await new Promise(r=>setTimeout(r,10));sheets.push(await fn());};

 st.textContent='بيحمّل البيانات…';
 const [cust,prod,truck,prof,inv,its,pays,cns,cni,loads,rets,win,orders,tasks,notifs,audit,stk,bal]=await Promise.all([
 bkAll('pest_customers'),bkAll('pest_products'),bkAll('pest_trucks'),bkAll('pest_profiles'),
 bkAll('pest_invoices'),bkAll('pest_invoice_items'),bkAll('pest_payments'),bkAll('pest_credit_notes'),bkAll('pest_credit_note_items'),
 bkAll('pest_loads'),bkAll('pest_returns'),bkAll('pest_warehouse_in'),bkAll('pest_orders'),
 bkAll('pest_tasks'),bkAll('pest_notifications'),bkAll('pest_cash_receipts'),bkAll('pest_audit_log'),bkAll('pest_v_truck_stock'),bkAll('pest_v_customer_balance')]);
 const CM={},PM={},TM={},UM={};
 (cust.rows||[]).forEach(c=>CM[c.id]={name:c.name,phone:c.phone,area:c.area});
 (prod.rows||[]).forEach(x=>PM[x.id]={name:x.name,unit:x.unit,price:+x.price||0});
 (truck.rows||[]).forEach(t=>TM[t.id]=t.name);
 (prof.rows||[]).forEach(u=>UM[u.user_id]={name:u.display_name||'',role:ROLES[u.role]||u.role,truck:TM[u.truck_id]||''});
 const empBk=await bkAll('pest_employees'), advBk=await bkAll('pest_payroll_advances'), payBk=await bkAll('pest_payroll_pays');
 const cName=id=>(CM[id]&&CM[id].name)||'';
 const pName=id=>(PM[id]&&PM[id].name)||'';
 const tName=id=>TM[id]||(id==='store'?'المخزن':id==='mgmt'?'الإدارة':'');
 const uName=id=>(UM[id]&&UM[id].name)||'';
 const PAYL={cash:'كاش',wallet:'محفظة',instapay:'انستاباي'};
 const invBy={};(inv.rows||[]).forEach(i=>invBy[i.id]=i);

 await step('الفواتير',()=>{
 const H=['رقم الفاتورة','التاريخ','العميل','الموبايل','المنطقة','العربية','المندوب','نوع الدفع','طريقة الدفع','الإجمالي','المدفوع','الباقي آجل','الرصيد السابق','الرصيد بعد الفاتورة','الحالة'];
 const rows=(inv.rows||[]).slice().sort((a,b)=>new Date(a.created_at)-new Date(b.created_at)).map(i=>{
 const c=CM[i.customer_id]||{}, pd=i.payment_type==='cash'?+i.total:+(i.paid_amount||0);
 const status=i.canceled?'ملغية':(i.delivered?'اتسلمت':'مستنية تسليم');
 const hasPB=!(i.prev_balance===null||i.prev_balance===undefined);
 return [i.invoice_no,d(i.created_at),c.name||'',c.phone||'',c.area||'',TM[i.truck_id]||'',uName(i.created_by),i.payment_type==='cash'?'كاش':'آجل',PAYL[i.pay_method]||'كاش',+i.total,pd,(+i.total-pd),hasPB?+i.prev_balance:'',hasPB?(+i.prev_balance+ +i.total-pd):'',status];
 });
 return {name:'الفواتير',xml:bkSheet2(H,rows,[12,16,22,14,14,12,16,10,10,12,12,12,12,14,14])};
 });
 await step('أصناف الفواتير',()=>{
 const H=['رقم الفاتورة','التاريخ','العميل','الصنف','الوحدة','الكمية','السعر','القيمة'];
 const rows=(its.rows||[]).map(x=>{const i=invBy[x.invoice_id]||{};const p=PM[x.product_id]||{};return [i.invoice_no||'',d(i.created_at),cName(i.customer_id),p.name||'',p.unit||'',+x.qty,+x.unit_price,+(x.qty*x.unit_price)];});
 return {name:'أصناف الفواتير',xml:bkSheet2(H,rows,[12,16,22,26,8,10,10,12])};
 });
 await step('العملاء',()=>{
 const H=['العميل','الموبايل','المنطقة','عدد الفواتير','إجمالي المشتريات','إجمالي المدفوع','الرصيد الحالي'];
 const agg={};
 (inv.rows||[]).filter(i=>i.delivered&&!i.canceled).forEach(i=>{const a=agg[i.customer_id]=agg[i.customer_id]||{n:0,t:0,p:0};a.n++;a.t+=+i.total;a.p+=(i.payment_type==='cash'?+i.total:+(i.paid_amount||0));});
 const balm={};(bal.rows||[]).forEach(b=>balm[b.customer_id]=+b.balance||0);
 const rows=(cust.rows||[]).map(c=>{const a=agg[c.id]||{n:0,t:0,p:0};return [c.name,c.phone||'',c.area||'',a.n,a.t,a.p,balm[c.id]||0];});
 rows.sort((a,b)=>b[6]-a[6]);
 return {name:'العملاء',xml:bkSheet2(H,rows,[26,14,16,10,14,14,14])};
 });
 await step('المخزن والأصناف',()=>{
 const tks=(truck.rows||[]);
 const H=['الصنف','الوحدة','السعر','رصيد المخزن'].concat(tks.map(t=>'رصيد '+t.name));
 const byP={};
 (stk.rows||[]).forEach(r=>{byP[r.product_id]=byP[r.product_id]||{};byP[r.product_id][r.truck_id]=+r.qty||0;});
 const rows=(prod.rows||[]).map(p=>[p.name,p.unit||'',+p.price||0,0].concat(tks.map(t=>(byP[p.id]&&byP[p.id][t.id])||0)));
 return {name:'المخزن والأصناف',xml:bkSheet2(H,rows,[30,8,10,12].concat(tks.map(()=>12)))};
 });
 await step('العربيات',()=>{
 const H=['العربية','المندوب','المحمّل','المرتجع','زيادة استلام','المباع (متسلم)','الباقي على العربية'];
 const byT={};
 (truck.rows||[]).forEach(t=>byT[t.id]={load:0,ret:0,sur:0,sold:0,rem:0});
 (loads.rows||[]).forEach(l=>{if(byT[l.truck_id])byT[l.truck_id].load+=+l.qty||0;});
 (rets.rows||[]).forEach(r=>{if(byT[r.truck_id]){byT[r.truck_id].ret+=+r.qty||0;byT[r.truck_id].sur+=(+r.surplus||0);}});
 (stk.rows||[]).forEach(r=>{if(byT[r.truck_id])byT[r.truck_id].rem+=+r.qty||0;});
 (its.rows||[]).forEach(x=>{const i=invBy[x.invoice_id];if(i&&i.delivered&&!i.canceled&&byT[i.truck_id])byT[i.truck_id].sold+=+x.qty||0;});
 const rows=(truck.rows||[]).map(t=>{const b=byT[t.id];const reps=(prof.rows||[]).filter(u=>u.truck_id===t.id&&u.role==='sales').map(u=>u.display_name).join('، ');return [t.name,reps,b.load,b.ret,b.sur,b.sold,b.rem];});
 return {name:'العربيات',xml:bkSheet2(H,rows,[16,26,12,12,12,14,16])};
 });
 await step('المدفوعات',()=>{
 const H=['التاريخ','العميل','المبلغ','طريقة الدفع','رقم الفاتورة','المحصّل'];
 const rows=(pays.rows||[]).slice().sort((a,b)=>new Date(a.created_at)-new Date(b.created_at)).map(p=>[d(p.created_at),cName(p.customer_id),+p.amount,PAYL[p.method]||'كاش',(invBy[p.invoice_id]||{}).invoice_no||'',uName(p.created_by)]);
 return {name:'المدفوعات',xml:bkSheet2(H,rows,[16,24,12,12,12,18])};
 });
 await step('إشعارات الدائن',()=>{
 const H=['رقم الإشعار','التاريخ','رقم الفاتورة','العميل','العربية','السبب','القيمة','أنشأه'];
 const rows=(cns.rows||[]).map(c=>[c.credit_no,d(c.created_at),(invBy[c.invoice_id]||{}).invoice_no||'',cName(c.customer_id),TM[c.truck_id]||'',c.reason||'',+c.total,uName(c.created_by)]);
 return {name:'إشعارات الدائن',xml:bkSheet2(H,rows,[12,16,12,24,12,30,12,16])};
 });
 await step('بنود إشعارات الدائن',()=>{
 const cnBy={};(cns.rows||[]).forEach(c=>cnBy[c.id]=c);
 const H=['رقم الإشعار','التاريخ','العميل','الصنف','الكمية','السعر','القيمة'];
 const rows=(cni.rows||[]).map(x=>{const c=cnBy[x.credit_id]||{};const p=PM[x.product_id]||{};return [c.credit_no||'',d(c.created_at),cName(c.customer_id),p.name||'',+x.qty,+x.price,+(x.qty*x.price)];});
 return {name:'بنود إشعارات الدائن',xml:bkSheet2(H,rows,[12,16,22,26,10,10,12])};
 });
 await step('طلبات العملاء',()=>{
 const H=['التاريخ','العميل','العربية','الحالة','رقم الفاتورة','ملاحظة'];
 const rows=(orders.rows||[]).map(o=>[d(o.created_at),cName(o.customer_id),TM[o.truck_id]||'',o.status==='done'?'اتعملت':'مفتوحة',(invBy[o.invoice_id]||{}).invoice_no||'',o.note||'']);
 return {name:'طلبات العملاء',xml:bkSheet2(H,rows,[16,24,12,10,12,26])};
 });
 await step('المهام والملاحظات',()=>{
 const H=['التاريخ','النوع','من','إلى','النص','السبب','الحالة','اتقرت','اتعملت','صوتي'];
 const rows=(tasks.rows||[]).map(t=>[d(t.created_at),t.kind==='note'?'ملاحظة':'مهمة',t.sender_name||uName(t.created_by),tName(t.target),t.body||'',t.reason||'',STL2[t.status]||t.status,d(t.read_at),d(t.done_at),t.audio_path?('رسالة صوتية '+(t.audio_dur||'')+'ث'):'']);
 return {name:'المهام والملاحظات',xml:bkSheet2(H,rows,[16,10,18,14,40,20,10,16,16,14])};
 });
 await step('الإشعارات',()=>{
 const H=['التاريخ','المستلم','النوع','العنوان','النص','مقروء'];
 const rows=(notifs.rows||[]).map(n=>[d(n.created_at),uName(n.user_id),TYPES[n.type]||n.type,n.title||'',n.body||'',n.read_at?'نعم':'لا']);
 return {name:'الإشعارات',xml:bkSheet2(H,rows,[16,18,14,34,40,8])};
 });
 await step('الموظفين',()=>{
 const H=['الاسم','القسم','الوظيفة','المرتب الشهري','حساب الدخول'];
 const rows=(empBk.rows||[]).map(e=>[e.name,SECNAME(e.section),e.role_label||'',+e.monthly_salary||0,uName(e.user_id)]);
 return {name:'الموظفين',xml:bkSheet2(H,rows,[26,16,22,14,20])};
 });
 await step('المرتبات',()=>{
 const H=['الشهر','الموظف','القسم','المرتب','السلف','المدفوع','الباقي'];
 const rows=[];
 (empBk.rows||[]).forEach(e=>{
 const ms=[...new Set([].concat((advBk.rows||[]).filter(a=>a.employee_id===e.id).map(a=>String(a.adv_date||'').slice(0,7)),(payBk.rows||[]).filter(p=>p.employee_id===e.id).map(p=>p.month)))].sort().reverse();
 ms.forEach(m=>{
 const a=(advBk.rows||[]).filter(x=>x.employee_id===e.id&&String(x.adv_date||'').slice(0,7)===m).reduce((t,x)=>t+(+x.amount||0),0);
 const p=(payBk.rows||[]).find(x=>x.employee_id===e.id&&x.month===m);
 const paid=p?(+p.amount||0):0;
 rows.push([monthName(m),e.name,SECNAME(e.section),+e.monthly_salary||0,a,paid,Math.max(0,(+e.monthly_salary||0)-a-paid)]);
 });
 });
 return {name:'المرتبات',xml:bkSheet2(H,rows,[16,24,16,12,12,12,12])};
 });
 await step('السلف',()=>{
 const H=['التاريخ','الموظف','المبلغ','ملاحظة'];
 const EM={};(empBk.rows||[]).forEach(e=>EM[e.id]=e.name);
 const rows=(advBk.rows||[]).slice().sort((a,b)=>String(b.adv_date).localeCompare(String(a.adv_date))).map(a=>[String(a.adv_date||'').split('-').reverse().join('/'),EM[a.employee_id]||'',+a.amount||0,a.note||'']);
 return {name:'السلف',xml:bkSheet2(H,rows,[16,24,12,30])};
 });
 await step('سجل التغييرات',()=>{
 const H=['التاريخ','العملية','رقم الفاتورة','المستخدم','التفاصيل'];
 const ACT={edit:'تعديل',cancel:'إلغاء',credit:'إشعار دائن'};
 const rows=(audit.rows||[]).map(a=>{const det=a.details||{};const inv2=invBy[a.invoice_id]||{};return [d(a.created_at),ACT[a.action]||a.action,det.invoice_no||inv2.invoice_no||'',a.actor_name||uName(a.actor),JSON.stringify(det).replace(/[{}"]/g,' ').trim()];});
 return {name:'سجل التغييرات',xml:bkSheet2(H,rows,[16,12,12,18,50])};
 });
 await step('تحميل ومرتجعات',()=>{
 const H=['التاريخ','النوع','العربية','الصنف','الكمية','بواسطة','ملاحظة'];
 const rows=[];
 (loads.rows||[]).forEach(l=>rows.push([d(l.created_at),'تحميل عربية',TM[l.truck_id]||'',pName(l.product_id),+l.qty,uName(l.created_by),l.note||'']));
 (rets.rows||[]).forEach(r=>rows.push([d(r.created_at),'مرتجع من عربية',TM[r.truck_id]||'',pName(r.product_id),+r.qty,uName(r.created_by),r.note||'']));
 (win.rows||[]).forEach(w=>rows.push([d(w.created_at),'توريد للمخزن','',pName(w.product_id),+w.qty,uName(w.created_by),w.note||'']));
 rows.sort((a,b)=>String(b[0]).localeCompare(String(a[0])));
 return {name:'تحميل ومرتجعات',xml:bkSheet2(H,rows,[16,16,12,26,10,18,24])};
 });
 await step('المستخدمين',()=>{
 const H=['الاسم','الصلاحية','العربية'];
 const rows=(prof.rows||[]).map(u=>[u.display_name||'',ROLES[u.role]||u.role,TM[u.truck_id]||'']);
 return {name:'المستخدمين',xml:bkSheet2(H,rows,[24,14,16])};
 });

 const bytes=bkXlsx(sheets);
 const blob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 const a=document.createElement('a');
 a.href=URL.createObjectURL(blob);
 a.download='أسراب-نسخة-'+(window.__bkDay||cairoDay(new Date()))+'.xlsx';
 document.body.appendChild(a); a.click();
 setTimeout(()=>{try{URL.revokeObjectURL(a.href);a.remove();}catch(e){}},3000);
 st.innerHTML='<b style="color:var(--g)">✔ الملف نزل ('+sheets.length+' صفحة). افتحه في إكسل أو ارفعه على جوجل درايف وهيفتح في شيتس.</b>';
 btn.disabled=false; btn.style.opacity=1;
 };
}


function groupPage(title,sub,items,back){
 navEnter('groupPage',()=>groupPage(title, sub, items, back));
 shell(title,`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${esc(title)}</h2>${sub?`<p class="small">${esc(sub)}</p>`:''}
  <div class="grid" id="grp" style="margin-top:10px"></div></div>`);
 document.getElementById('bk').onclick=navBack;
 const host=document.getElementById('grp');
 (items||[]).forEach(it=>host.appendChild(homeBtn(it.ic,it.label,it.sub||'',it.fn,it.big,it.badge)));
}

async function priceUpdate(back){
 navEnter('priceUpdate',()=>priceUpdate(back));
 const [{data:prods},{data:st},{data:costs}]=await Promise.all([
  sb.from('pest_products').select('id,name,unit,price,price_manual,price_changed_at').eq('active',true).order('name'),
  sb.from('settings').select('*').eq('key','default_margin_pct').maybeSingle(),
  sb.from('pest_product_costs').select('*')]);
 const cm={};(costs||[]).forEach(c=>{cm[c.product_id]=c;});
 const defM=(st&&+st.value)||20;
 const list=(prods||[]).map(p=>({id:p.id,name:p.name,unit:p.unit||'',
  buy:(cm[p.id]&&cm[p.id].buy_price!=null)?+cm[p.id].buy_price:null,
  margin:(cm[p.id]&&cm[p.id].margin_pct!=null)?+cm[p.id].margin_pct:null,
  price:+p.price||0, manual:!!p.price_manual, changed:p.price_changed_at, touched:false}));
 const calc=(b,m)=>b>0?Math.round(b*(1+(m==null?defM:m)/100)*2)/2:null;
 shell('تحديث الأسعار',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <div class="fld" style="max-width:240px"><label for="pu-def">نسبة الربح الافتراضية %</label><input id="pu-def" type="number" min="0" step="1" inputmode="numeric" value="${defM}"></div>
  <p class="small" style="margin-top:6px">سعر البيع = سعر الشراء + النسبة، وبيتقرب لأقرب نص جنيه. آخر فاتورة شراء بتحدّث سعر الشراء والنسبة بتحسب البيع لوحده. لو كتبت السعر النهائي بإيدك، بيتحفظ «يدوي» وما بيتغيرش لوحده تاني.</p>
 </div>
 <div class="card">
  <input id="pu-q" placeholder="ابحث باسم الصنف" autocomplete="off">
  <div class="puhint cph" id="pu-cnt"></div>
 </div>
 <div class="pulist" id="pulist"></div>
 <div class="pubar"><button class="big go" id="pu-save">حفظ التغييرات</button></div>`);
 document.getElementById('bk').onclick=navBack;
 const host=document.getElementById('pulist');
 const fmtD=v=>v?fmtDate(new Date(v)):'—';
 function draw(filter){
  const t=String(filter||'').trim();
  const rows=list.filter(r=>!t||r.name.includes(t));
  host.innerHTML=rows.map(r=>`<div class="purow" data-id="${r.id}">
   <div class="pun">${esc(r.name)}${r.unit?' <span class="cph">'+esc(r.unit)+'</span>':''}${r.manual?' <span class="puman">يدوي</span>':''}</div>
   <div class="puf">
    <label>شراء<input class="pu-buy" type="number" min="0" step="0.25" inputmode="decimal" value="${r.buy!=null?r.buy:''}" placeholder="—"></label>
    <label>ربح %<input class="pu-mar" type="number" min="0" step="1" inputmode="numeric" value="${r.margin!=null?r.margin:''}" placeholder="${defM}"></label>
    <label>البيع<input class="pu-price" type="number" min="0" step="0.5" inputmode="decimal" value="${r.price>0?r.price:''}" placeholder="—"></label>
   </div>
   <div class="cph puch">${r.changed?'آخر تغيير '+fmtD(r.changed):'لسه ما اتسعّرش'}</div>
  </div>`).join('')||'<div class="card"><p class="small">مفيش أصناف بالاسم ده.</p></div>';
  host.querySelectorAll('.purow').forEach(el=>{
   const r=list.find(x=>x.id===el.dataset.id);
   const b=el.querySelector('.pu-buy'), m=el.querySelector('.pu-mar'), pr=el.querySelector('.pu-price');
   const recalc=()=>{const bb=+b.value||0;const mm=m.value===''?null:+m.value;const v=calc(bb,mm);pr.value=v!=null?v:'';r.buy=bb>0?bb:null;r.margin=mm;r.price=v!=null?v:0;r.manual=false;r.touched=true;cnt();};
   b.oninput=recalc; m.oninput=recalc;
   pr.oninput=()=>{const v=+pr.value||0;r.price=v;r.manual=v>0;r.touched=true;cnt();};
  });
  cnt();
 }
 function cnt(){
  const n=list.filter(r=>r.touched).length;
  const txt=n?n+' صنف متغير':'مفيش تغيير لسه';
  document.getElementById('pu-cnt').textContent=txt;
  const sb=document.getElementById('pu-save'); if(sb)sb.textContent=n?('حفظ التغييرات ('+n+')'):'حفظ التغييرات';
 }
 document.getElementById('pu-q').oninput=e=>draw(e.target.value);
 document.getElementById('pu-def').onchange=async e=>{
  const v=+e.target.value||0;
  const {error}=await sb.from('settings').upsert({key:'default_margin_pct',value:v,note:'نسبة الربح الافتراضية %'},{onConflict:'key'});
  if(error){alert('ما اتحفظتش: '+error.message);return;}
  list.forEach(r=>{if(r.margin==null){const vv=calc(r.buy,null);if(vv!=null&&!r.manual){r.price=vv;r.touched=true;}}});
  draw(document.getElementById('pu-q').value);
 };
 document.getElementById('pu-save').onclick=async()=>{
  const ch=list.filter(r=>r.touched);
  if(!ch.length){alert('مفيش تغيير.');return;}
  const btn=document.getElementById('pu-save'); btn.disabled=true; btn.textContent='بيحفظ…';
  let ok=0,fail='';
  for(const r of ch){
   const {error:ce}=await sb.from('pest_product_costs').upsert({product_id:r.id,buy_price:r.buy,margin_pct:r.margin,updated_at:new Date().toISOString()},{onConflict:'product_id'});
   if(ce){fail=ce.message;continue;}
   const upd={price:r.price,price_manual:r.manual,price_changed_at:new Date().toISOString()};
   const {error}=await sb.from('pest_products').update(upd).eq('id',r.id);
   if(error){fail=error.message;continue;}
   ok++;
   try{await sb.from('pest_audit_log').insert({action:'price_change',actor:me.id,actor_name:profile.display_name||'',details:{product_id:r.id,product:r.name,old_price:0,new_price:r.price,buy:r.buy,margin:r.margin,manual:r.manual}});}catch(e){}
  }
  btn.disabled=false; btn.textContent='حفظ التغييرات';
  if(fail){alert('اتحفظ '+ok+' وفشل بعضهم: '+fail);}
  await reloadRefs();
  priceUpdate(back);
 };
 draw('');
}

async function reportsPage(back){
 navEnter('reportsPage',()=>reportsPage(back));
 const {data:H}=await sb.rpc('pest_home');
 const days=[];for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);days.push(cairoDay(d));}
 const agg={};days.forEach(d=>agg[d]={total:0,invs:0});
 ((H&&H.sales)||[]).forEach(r=>{const a=agg[r.day];if(!a)return;a.total+=+r.total||0;a.invs+=+r.invoices||0;});
 const week=days.reduce((t,d)=>t+agg[d].total,0);
 const weekInvs=days.reduce((t,d)=>t+agg[d].invs,0);
 const avg=weekInvs?week/weekInvs:0;
 const mx=Math.max(...days.map(d=>agg[d].total),1);
 const best=days.reduce((b,d)=>agg[d].total>agg[b].total?d:b,days[0]);
 const anySale=days.some(d=>agg[d].total>0);
 const bars=[...days].reverse().map(d=>{const v=agg[d].total;const h=Math.max(5,Math.round(v/mx*96));return `<div class="bcol"><div class="bv">${v?fmt(Math.round(v)):''}</div><i style="height:${h}px"${d===days[0]?' class="on"':''}></i><span>${d.slice(8,10)}</span></div>`;}).join('');
 shell('التقارير',`<button class="back" id="bk">→ رجوع</button>
 <div class="kpis2">
  <div class="kpi hero"><div class="kh"><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg> مبيعات 7 أيام</div><div class="kv">${money(week)}</div><div class="ks">${weekInvs} فاتورة</div></div>
  <div class="kpi"><div class="kh"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9.5 9.5h5"/></svg> متوسط الفاتورة</div><div class="kv">${money(avg)}</div><div class="ks">${anySale?('أعلى يوم: '+fmtDate(new Date(best))):'مفيش مبيعات'}</div></div>
 </div>
 <div class="card"><div class="ctop"><h2>مبيعات آخر 7 أيام</h2><span class="ctot">${money(week)}</span></div><div class="chart${anySale?'':' is-empty'}">${anySale?bars:'<div class="chart-empty">مفيش مبيعات في آخر 7 أيام</div>'}</div></div>
 <div class="card"><div class="ctop"><h2>أعلى الأصناف</h2><span class="ctot" id="top-sum">—</span></div>
  <div class="rchips" id="top-chips"><button class="on" data-d="30">30 يوم</button><button data-d="7">7 أيام</button><button data-d="90">90 يوم</button></div>
  <div id="top-list"><p class="small">بيتحمّل…</p></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 let per=30;
 async function loadTop(){
  const host=document.getElementById('top-list');
  host.innerHTML='<p class="small">بيتحمّل…</p>';
  const since=new Date();since.setDate(since.getDate()-per);
  const {data,error}=await sb.from('pest_invoice_items')
   .select('qty,unit_price,product_id,pest_products(name,unit),pest_invoices!inner(delivered,canceled,created_at)')
   .eq('pest_invoices.delivered',true).eq('pest_invoices.canceled',false)
   .gte('pest_invoices.created_at',since.toISOString()).limit(4000);
  if(error){host.innerHTML='<div class="msg err">ما اتحمّلش: '+esc(error.message)+'</div>';return;}
  const m={};
  (data||[]).forEach(r=>{
   const pid=r.product_id;const nm=(r.pest_products&&r.pest_products.name)||'صنف';
   const v=(+r.qty||0)*(+r.unit_price||0);
   if(!m[pid])m[pid]={name:nm,unit:(r.pest_products&&r.pest_products.unit)||'',qty:0,val:0};
   m[pid].qty+=+r.qty||0;m[pid].val+=v;
  });
  const arr=Object.values(m).sort((a,b)=>b.val-a.val);
  const totVal=arr.reduce((s,x)=>s+x.val,0);
  document.getElementById('top-sum').textContent=totVal>0?money(totVal):'';
  if(!arr.length){host.innerHTML='<p class="small">مفيش مبيعات في الفترة دي.</p>';return;}
  const top=arr.slice(0,10);
  const maxv=Math.max(...top.map(x=>x.val),1);
  host.innerHTML=top.map((x,i)=>`<div class="ritem">
   <div class="rn">${i+1}. ${esc(x.name)}</div>
   <div class="rv">${x.val>0?money(x.val):'<span class="cph">من غير سعر</span>'}</div>
   <div class="rbarw"><i style="width:${Math.max(3,Math.round(x.val/maxv*100))}%"></i></div>
   <div class="rs">${qtyW(x.qty,x.unit)}${totVal>0?(' · '+Math.round(x.val/totVal*100)+'% من المبيعات'):''}</div>
  </div>`).join('');
 }
 document.querySelectorAll('#top-chips button').forEach(b=>b.onclick=()=>{
  per=+b.dataset.d;
  document.querySelectorAll('#top-chips button').forEach(x=>x.classList.toggle('on',x===b));
  loadTop();
 });
 loadTop();
}

/* ================= v208: شاشة التحليلات (بالكمية أساسًا) ================= */
const AN_CACHE={};
function anISO(day){return new Date(day+'T00:00:00+02:00').toISOString();}
function anPeriod(kind,from,to){
 const today=cairoDay(new Date());
 const base=new Date(today+'T00:00:00+02:00').getTime();
 if(kind==='today')return{from:anISO(today),to:new Date(base+864e5-1).toISOString(),lbl:'النهاردة'};
 if(kind==='week')return{from:new Date(base-6*864e5).toISOString(),to:new Date(base+864e5-1).toISOString(),lbl:'آخر 7 أيام'};
 if(kind==='month')return{from:new Date(base-29*864e5).toISOString(),to:new Date(base+864e5-1).toISOString(),lbl:'آخر 30 يوم'};
 const f=from||cairoDay(new Date(base-29*864e5)), t=to||today;
 return{from:anISO(f),to:new Date(t+'T23:59:59+02:00').toISOString(),lbl:'من '+fmtDate(new Date(f))+' لـ '+fmtDate(new Date(t))};
}
async function anLoad(fromISO,toISO){
 const key=fromISO+'|'+toISO;
 if(AN_CACHE[key])return AN_CACHE[key];
 const out=[];const PAGE=1000;
 for(let i=0;i<25;i++){
  const {data,error}=await sb.from('pest_invoice_items')
   .select('qty,unit_price,product_id,pest_invoices!inner(id,invoice_no,created_at,customer_id)')
   .eq('pest_invoices.delivered',true).eq('pest_invoices.canceled',false)
   .gte('pest_invoices.created_at',fromISO).lte('pest_invoices.created_at',toISO)
   .range(i*PAGE,i*PAGE+PAGE-1);
  if(error)throw error;
  if(!data||!data.length)break;
  for(const r of data)out.push(r);
  if(data.length<PAGE)break;
 }
 AN_CACHE[key]=out;return out;
}
function anNames(){
 const P={},PU={},C={};
 (products||[]).forEach(p=>{P[p.id]=p.name;PU[p.id]=p.unit||'عبوة';});
 (customers||[]).forEach(c=>{C[c.id]=c.name;});
 return {P,PU,C};
}
function anAgg(rows){
 const {P,PU,C}=anNames();
 const byP={},byC={};
 rows.forEach(r=>{
  const inv=r.pest_invoices||{};
  const q=+r.qty||0, up=+r.unit_price||0, v=q*up;
  const p=byP[r.product_id]||(byP[r.product_id]={pid:r.product_id,name:P[r.product_id]||'صنف',unit:PU[r.product_id]||'عبوة',qty:0,val:0,has:false});
  p.qty+=q;p.val+=v;if(up>0)p.has=true;
  const c=byC[inv.customer_id]||(byC[inv.customer_id]={cid:inv.customer_id,name:C[inv.customer_id]||'عميل',qty:0,val:0,has:false,invs:{}});
  c.qty+=q;c.val+=v;if(up>0)c.has=true;c.invs[inv.id]=1;
 });
 return {byP,byC};
}
const anVal=(v,has)=>has&&v>0?money(v):'<span class="cph">من غير سعر</span>';

async function analyticsPage(back,tab){
 if(!can('reports.view')){permDeny();return;}
 navEnter('analyticsPage',()=>analyticsPage(back,tab));
 const st=window.__an||(window.__an={per:'month',from:'',to:'',sort:'qty',pid:'',cid:'',gkind:'prod'});
 tab=tab||'prod';st.tab=tab;
 const TABS=[['prod','مبيعات صنف'],['cust','أفضل عميل'],['top','أعلى الأصناف'],['grow','النمو أسبوع بأسبوع']];
 shell('التحليلات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📊 التحليلات</h2>
 <p class="small" style="margin-bottom:8px">كل الأرقام بالكمية أساسًا، والقيمة بتظهر لوحدها أول ما أسعار البيع تتسجل.</p>
 <div class="rchips" id="an-tabs">${TABS.map(([k,l])=>`<button data-k="${k}" class="${k===tab?'on':''}">${l}</button>`).join('')}</div>
 <div id="an-body"><p class="small">بيتحمّل…</p></div></div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('#an-tabs button').forEach(b=>b.onclick=()=>analyticsPage(back,b.dataset.k));
 const body=document.getElementById('an-body');
 const bar=()=>`<div class="rchips" id="an-per">${[['today','النهاردة'],['week','الأسبوع'],['month','الشهر'],['custom','فترة']].map(([k,l])=>`<button data-k="${k}" class="${k===st.per?'on':''}">${l}</button>`).join('')}</div>
  <div id="an-custom" style="display:${st.per==='custom'?'flex':'none'};gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0">${dateField('an-f',st.from||cairoDay(new Date()),null,false)}${dateField('an-t',st.to||cairoDay(new Date()),null,false)}<button class="mini" id="an-go">عرض</button></div>`;
 const wire=(redraw)=>{
  document.querySelectorAll('#an-per button').forEach(b=>b.onclick=()=>{st.per=b.dataset.k;redraw();});
  const g=document.getElementById('an-go');
  if(g)g.onclick=()=>{const f=document.getElementById('an-f').value,t=document.getElementById('an-t').value;if(!f||!t){alert('اختار التاريخين.');return;}if(f>t){alert('تاريخ البداية بعد النهاية.');return;}st.from=f;st.to=t;st.per='custom';redraw();};
 };
 const sortBar=()=>`<div class="rchips" id="an-sort" style="margin:8px 0">${[['qty','بالكمية'],['val','بالقيمة']].map(([k,l])=>`<button data-k="${k}" class="${k===st.sort?'on':''}">${l}</button>`).join('')}</div>`;
 const wireSort=(redraw)=>{document.querySelectorAll('#an-sort button').forEach(b=>b.onclick=()=>{st.sort=b.dataset.k;redraw();});};
 const rowCard=(rank,name,main,sub,right)=>`<div class="item" style="text-align:right"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><b>${rank?rank+'. ':''}${esc(name)}</b><b style="white-space:nowrap">${right}</b></div><div class="cph">${sub}</div>${main?'<div class="cph">'+main+'</div>':''}</div>`;

 /* ---------- 1) مبيعات صنف ---------- */
 const drawProd=async()=>{
  body.innerHTML=bar()+`<div id="an-pk" style="margin:10px 0"></div><div id="an-out"></div>`;
  wire(drawProd);
  const hidden=document.createElement('input');hidden.type='hidden';hidden.value=st.pid||'';
  const opts=(products||[]).map(p=>({v:p.id,label:p.name,sub:p.unit||''}));
  const pk=picker(hidden,opts,o=>{st.pid=o.v;drawProd();},'اختار الصنف','product');
  document.getElementById('an-pk').appendChild(pk);
  const out=document.getElementById('an-out');
  if(!st.pid){out.innerHTML='<p class="small">اختار صنف تشوف مبيعاته في الفترة.</p>';return;}
  out.innerHTML='<p class="small">بيتحمّل…</p>';
  const p=anPeriod(st.per,st.from,st.to);
  let rows;
  try{rows=await anLoad(p.from,p.to);}catch(e){out.innerHTML='<div class="msg err">ما اتحمّلش: '+esc(e.message||'')+'</div>';return;}
  const mine=rows.filter(r=>r.product_id===st.pid);
  const {P,PU,C}=anNames();
  let q=0,v=0,has=false;
  mine.forEach(r=>{const x=+r.qty||0,u=+r.unit_price||0;q+=x;v+=x*u;if(u>0)has=true;});
  const lines=mine.map(r=>({name:C[(r.pest_invoices||{}).customer_id]||'عميل',qty:+r.qty||0,date:(r.pest_invoices||{}).created_at,no:(r.pest_invoices||{}).invoice_no,val:(+r.qty||0)*(+r.unit_price||0),has:(+r.unit_price||0)>0}))
   .sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  out.innerHTML=`<div class="kpis2">
   <div class="kpi hero"><div class="kh">${esc(P[st.pid]||'الصنف')}</div><div class="kv">${qtyW(q,PU[st.pid])}</div><div class="ks">${p.lbl} · ${fmt(lines.length)} سطر بيع</div></div>
   <div class="kpi"><div class="kh">القيمة</div><div class="kv" style="font-size:${has&&v>0?'':'15px'}">${anVal(v,has)}</div><div class="ks">${has?'كمية × سعر البيع':'أسعار البيع لسه مش متسجلة'}</div></div>
  </div>
  ${lines.length?`<h2 style="margin-top:14px;font-size:15px">مين اشتراه (${fmt(lines.length)})</h2>`+lines.map(x=>rowCard('',x.name,'','الكمية: <b>'+qtyW(x.qty,PU[st.pid])+'</b>'+(x.has?' · القيمة '+money(x.val):''),esc(fmtDate(new Date(x.date)))+' · فاتورة '+esc(String(x.no||'')))).join(''):'<p class="small">مفيش مبيعات للصنف ده في الفترة دي.</p>'}`;
 };

 /* ---------- 2) أفضل عميل ---------- */
 const drawCust=async()=>{
  body.innerHTML=bar()+sortBar()+'<div id="an-out"><p class="small">بيتحمّل…</p></div>';
  wire(drawCust);wireSort(drawCust);
  const out=document.getElementById('an-out');
  const p=anPeriod(st.per,st.from,st.to);
  let rows;
  try{rows=await anLoad(p.from,p.to);}catch(e){out.innerHTML='<div class="msg err">ما اتحمّلش: '+esc(e.message||'')+'</div>';return;}
  const {byC}=anAgg(rows);
  const list=Object.values(byC).sort((a,b)=>st.sort==='val'?(b.val-a.val)||(b.qty-a.qty):(b.qty-a.qty)||(b.val-a.val)).slice(0,30);
  if(!list.length){out.innerHTML='<p class="small">مفيش مبيعات في الفترة دي.</p>';return;}
  out.innerHTML=`<p class="small">${p.lbl} · ${fmt(Object.keys(byC).length)} عميل اشترى</p>`+
   list.map((c,i)=>rowCard(i+1,c.name,'عدد الفواتير: <b>'+fmt(Object.keys(c.invs).length)+'</b>','','<span style="color:var(--accInk)">'+qtyS(c.qty)+'</span><div class="cph">'+(c.has&&c.val>0?money(c.val):'من غير سعر')+'</div>')).join('');
 };

 /* ---------- 3) أعلى الأصناف ---------- */
 const drawTop=async()=>{
  body.innerHTML=bar()+sortBar()+'<div id="an-out"><p class="small">بيتحمّل…</p></div>';
  wire(drawTop);wireSort(drawTop);
  const out=document.getElementById('an-out');
  const p=anPeriod(st.per,st.from,st.to);
  let rows;
  try{rows=await anLoad(p.from,p.to);}catch(e){out.innerHTML='<div class="msg err">ما اتحمّلش: '+esc(e.message||'')+'</div>';return;}
  const {byP}=anAgg(rows);
  const list=Object.values(byP).sort((a,b)=>st.sort==='val'?(b.val-a.val)||(b.qty-a.qty):(b.qty-a.qty)||(b.val-a.val)).slice(0,30);
  if(!list.length){out.innerHTML='<p class="small">مفيش مبيعات في الفترة دي.</p>';return;}
  const max=Math.max(...list.map(x=>st.sort==='val'?x.val:x.qty),1);
  out.innerHTML=`<p class="small">${p.lbl} · ${fmt(Object.keys(byP).length)} صنف اتباع</p>`+
   list.map((x,i)=>{const w=Math.max(4,Math.round((st.sort==='val'?x.val:x.qty)/max*100));return `<div class="ritem"><div class="rn">${i+1}. ${esc(x.name)}</div><div class="rv">${qtyW(x.qty,x.unit)}</div><div class="rbarw"><i style="width:${w}%"></i></div><div class="rs">${x.has&&x.val>0?money(x.val):'من غير سعر'}</div></div>`;}).join('');
 };

 /* ---------- 4) النمو أسبوع بأسبوع ---------- */
 const drawGrow=async()=>{
  body.innerHTML=`<div class="rchips" id="an-gk" style="margin:4px 0 8px">${[['prod','لكل صنف'],['cust','لكل عميل']].map(([k,l])=>`<button data-k="${k}" class="${k===st.gkind?'on':''}">${l}</button>`).join('')}</div>
   <div id="an-pk" style="margin:8px 0"></div><div id="an-out"><p class="small">بيتحمّل…</p></div>`;
  document.querySelectorAll('#an-gk button').forEach(b=>b.onclick=()=>{st.gkind=b.dataset.k;drawGrow();});
  const hidden=document.createElement('input');hidden.type='hidden';hidden.value=st.gkind==='prod'?(st.pid||''):(st.cid||'');
  const opts=st.gkind==='prod'?(products||[]).map(p=>({v:p.id,label:p.name,sub:p.unit||''})):(customers||[]).map(c=>({v:c.id,label:c.name,sub:c.area||''}));
  const pk=picker(hidden,opts,o=>{if(st.gkind==='prod')st.pid=o.v;else st.cid=o.v;drawGrow();},st.gkind==='prod'?'اختار الصنف':'اختار العميل',st.gkind==='prod'?'product':'customer');
  document.getElementById('an-pk').appendChild(pk);
  const out=document.getElementById('an-out');
  const sel=st.gkind==='prod'?st.pid:st.cid;
  if(!sel){out.innerHTML='<p class="small">اختار '+(st.gkind==='prod'?'صنف':'عميل')+' تشوف نموه أسبوع بأسبوع.</p>';return;}
  const WEEKS=8;
  const base=new Date(cairoDay(new Date())+'T00:00:00+02:00').getTime();
  const fromISO=new Date(base-(WEEKS*7-1)*864e5).toISOString();
  const toISO=new Date(base+864e5-1).toISOString();
  let rows;
  try{rows=await anLoad(fromISO,toISO);}catch(e){out.innerHTML='<div class="msg err">ما اتحمّلش: '+esc(e.message||'')+'</div>';return;}
  const {P,PU,C}=anNames();
  const buckets=new Array(WEEKS).fill(0).map(()=>({q:0,v:0,has:false}));
  rows.forEach(r=>{
   const inv=r.pest_invoices||{};
   const match=st.gkind==='prod'?r.product_id===st.pid:inv.customer_id===st.cid;
   if(!match)return;
   const days=Math.floor((base-new Date(inv.created_at).getTime())/864e5);
   if(days<0)return;
   const w=Math.floor(days/7);
   if(w<0||w>=WEEKS)return;
   const q=+r.qty||0,u=+r.unit_price||0;
   buckets[w].q+=q;buckets[w].v+=q*u;if(u>0)buckets[w].has=true;
  });
  const label=w=>w===0?'الأسبوع ده':(w===1?'الأسبوع اللي فات':(w*7)+' لـ '+((w+1)*7-1)+' يوم');
  const cur=buckets[0].q,prev=buckets[1].q;
  const diff=cur-prev;
  const pct=prev>0?Math.round(diff/prev*1000)/10:null;
  const name=st.gkind==='prod'?(P[st.pid]||'الصنف'):(C[st.cid]||'العميل');
  const unit=st.gkind==='prod'?(PU[st.pid]||'عبوة'):'عبوة';
  const totV=buckets.reduce((s,b)=>s+b.v,0), anyHas=buckets.some(b=>b.has);
  const max=Math.max(...buckets.map(b=>b.q),1);
  out.innerHTML=`<div class="kpis2">
   <div class="kpi hero"><div class="kh">${esc(name)} — الأسبوع ده</div><div class="kv">${qtyW(cur,unit)}</div><div class="ks">الأسبوع اللي فات ${qtyW(prev,unit)}</div></div>
   <div class="kpi"><div class="kh">التغيير</div><div class="kv" style="color:${diff>0?'#0a7a4a':(diff<0?'var(--redInk)':'inherit')}">${pct==null?(diff>0?'جديد':'—'):((pct>0?'+':'')+fmt(pct)+'%')}</div><div class="ks">${diff>0?'+':''}${qtyS(diff)} ${unit}</div></div>
  </div>
  <h2 style="margin-top:14px;font-size:15px">آخر ٨ أسابيع</h2>
  <table><tr><th>الأسبوع</th><th>الكمية</th><th>التغيير</th><th>القيمة</th></tr>
  ${buckets.map((b,w)=>{const nb=buckets[w+1];const d=nb?(b.q-nb.q):null;const pc=nb&&nb.q>0?Math.round(d/nb.q*1000)/10:null;return `<tr${w===0?' style="background:var(--gl);font-weight:800"':''}><td>${label(w)}</td><td>${qtyS(b.q)}</td><td style="color:${d>0?'#0a7a4a':(d<0?'var(--redInk)':'var(--gray)')}">${d==null?'—':((d>0?'+':'')+qtyS(d))}${pc!=null?' ('+(pc>0?'+':'')+fmt(pc)+'%)':''}</td><td>${b.has&&b.v>0?money(b.v):'—'}</td></tr>`;}).join('')}
  </table>
  <p class="small" style="margin-top:8px">إجمالي الـ٨ أسابيع: ${qtyW(buckets.reduce((s,b)=>s+b.q,0),unit)}${anyHas?' · '+money(totV):' · القيمة لسه صفر (أسعار البيع مش متسجلة)'}</p>`;
 };

 if(tab==='cust')await drawCust();
 else if(tab==='top')await drawTop();
 else if(tab==='grow')await drawGrow();
 else await drawProd();
}
window.analyticsPage=analyticsPage;

const PERMMAT=[
 ['بيع جديد (فاتورة)','مسموح','مسموح','مسموح (من عربيته)'],
 ['تحصيل من عميل','مسموح','مسموح','مسموح (على فواتيره)'],
 ['تحميل بضاعة على عربية','مسموح','مسموح','—'],
 ['توريد للمخزن / مرتجع','مسموح','مسموح','—'],
 ['استلام كاش من العربيات','مسموح','مسموح','—'],
 ['تسجيل مصروف','مسموح','مسموح','—'],
 ['خزينة اليوم','مسموح','—','—'],
 ['السجل (كل الحركات)','مسموح','—','—'],
 ['السجل (حركاته هو بس، من غير تكلفة)','مسموح','✔ محدود','—'],
 ['الأسعار وتحديثها','مسموح','—','—'],
 ['التقارير','مسموح','—','—'],
 ['إلغاء / تعديل فاتورة','مسموح','—','حسب الصلاحية'],
 ['إشعار دائن','مسموح','—','—'],
 ['إعدادات الشركة','مسموح','—','—'],
 ['قراءة أسعار التكلفة والربح','مسموح','—','—']
];
async function permMatrix(back){
 navEnter('permMatrix',()=>permMatrix(back));
 const rl=['المالك','أمين المخزن','المندوب'];
 shell('مصفوفة الصلاحيات',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>مين يقدر يعمل إيه</h2>
  <p class="small" style="margin-bottom:10px">الجدول ده مش إعدادات — ده اللي النظام بيمنع أو يسمح بيه فعلًا على السيرفر (RLS) وعلى الشاشة. أي تعديل في الصلاحيات بيتعمل في الكود وبيتأكد في قاعدة البيانات.</p>
  <div class="ptable">
   <div class="prow-h"><span>الصلاحية</span>${rl.map(r=>`<span>${r}</span>`).join('')}</div>
   ${PERMMAT.map(r=>`<div class="prow2"><span class="pl">${r[0]}</span>${r.slice(1).map(v=>`<span class="pv ${v==='—'?'no':(v.includes('محدود')||v.includes('حسب')?'lim':'yes')}">${v}</span>`).join('')}</div>`).join('')}
  </div>
 </div>
 <div class="card"><h2>قواعد ثابتة</h2>
  <p class="small">• أمين المخزن بيشوف حركاته هو بس في السجل، ومن غير أي سعر تكلفة أو ربح أو مبلغ.<br>• أسعار التكلفة والربح مخزّنة في جدول المالك بس، ومفيش أي مسار بيرجّعها لأمين المخزن أو المندوب.<br>• تكلفة بند الفاتورة بتتحسب على السيرفر، مش بتيجي من الشاشة.<br>• كل حركة بتتسجل باسم صاحبها ووقتها.</p>
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

function biNorm(s){return String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim().toLowerCase();}
function biParse(txt){
 const out=[];const lines=String(txt||'').split(/\r?\n/);
 for(const ln of lines){
  if(!ln.trim())continue;
  const parts=ln.split(/\t|,|;/).map(x=>x.trim());
  if(parts.length<1)continue;
  const nm=parts[0];
  if(!nm)continue;
  if(/اسم الصنف|الصنف|name/i.test(nm)&&parts.length>1)continue;
  out.push({name:nm,buy:parts[1]?parseFloat(parts[1]):null,qty:parts[2]?parseFloat(parts[2]):null,min:parts[3]?parseFloat(parts[3]):null});
 }
 return out;
}
function biDownloadTemplate(prods){
 const head='اسم الصنف,سعر الشراء,الكمية الافتتاحية,الحد الأدنى';
 const rows=(prods||[]).map(p=>'"'+String(p.name).replace(/"/g,'""')+'",,,' );
 const csv='\ufeff'+[head].concat(rows).join('\r\n');
 const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='قالب-أسعار-وبضاعة.csv';
 document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},800);
}
async function bulkImport(back){
 navEnter('bulkImport',()=>bulkImport(back));
 if(profile.role!=='owner'){alert('الشاشة دي للمالك بس.');return;}
 const [{data:prods},{data:costs},{data:st}]=await Promise.all([
  sb.from('pest_products').select('id,name,unit,price,price_manual,low_stock_at,active').order('name'),
  sb.from('pest_product_costs').select('product_id,buy_price,margin_pct'),
  sb.from('settings').select('*').eq('key','default_margin_pct').maybeSingle()]);
 const cm={};(costs||[]).forEach(c=>{cm[c.product_id]=c;});
 const defM=(st&&+st.value)||20;
 const byN={};(prods||[]).forEach(p=>{byN[biNorm(p.name)]=p;});
 let plan=[];
 shell('استيراد أسعار وبضاعة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>📥 استيراد أسعار الشراء والبضاعة الافتتاحية</h2>
  <p class="small">الأعمدة بالترتيب: اسم الصنف، سعر الشراء، الكمية الافتتاحية، الحد الأدنى (اختياري). تقدر تلصق من إكسل مباشرة أو ترفع ملف CSV. مفيش أي حاجة بتتحفظ قبل ما تأكد.</p>
  <button class="big" id="bi-tpl" style="width:100%;justify-content:center;margin-bottom:10px">⬇️ نزّل قالب فيه الـ${(prods||[]).length} صنف</button>
  <label>الصق الجدول هنا</label>
  <textarea id="bi-txt" rows="6" placeholder="اسم الصنف	سعر الشراء	الكمية	الحد الأدنى" style="width:100%;font-size:14px"></textarea>
  <label style="margin-top:8px">أو ارفع ملف CSV</label>
  <input id="bi-file" type="file" accept=".csv,.txt,text/csv">
  <button class="big go" id="bi-rev" style="width:100%;justify-content:center;margin-top:10px">راجع الملف</button>
 </div>
 <div id="bi-prev"></div>
 <div id="bi-res"></div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('bi-tpl').onclick=()=>biDownloadTemplate(prods);
 document.getElementById('bi-file').onchange=e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>{document.getElementById('bi-txt').value=String(r.result||'');document.getElementById('bi-rev').click();};r.readAsText(f,'utf-8');
 };
 document.getElementById('bi-rev').onclick=()=>{
  const rows=biParse(document.getElementById('bi-txt').value);
  const host=document.getElementById('bi-prev');
  document.getElementById('bi-res').innerHTML='';
  if(!rows.length){host.innerHTML='<div class="card"><p class="small">مفيش صفوف في الملف.</p></div>';return;}
  const seen={};
  plan=rows.map(r=>{
   const p=byN[biNorm(r.name)];
   const old= p&&cm[p.id] ? cm[p.id] : null;
   const oldBuy= old&&old.buy_price!=null? +old.buy_price : null;
   const newPrice= (p&&r.buy!=null) ? (Math.round(r.buy*(1+((old&&old.margin_pct!=null?+old.margin_pct:defM))/100)*2)/2) : null;
   const priceChange = p && r.buy!=null && !p.price_manual && newPrice!=null && Math.abs((+p.price||0)-newPrice)>0.001;
   if(p)seen[p.id]=1;
   return {...r,pid:p?p.id:null,pname:p?p.name:null,unit:p?p.unit:'',oldBuy,newPrice,priceChange,manual:p?!!p.price_manual:false};
  });
  const ok=plan.filter(x=>x.pid);
  const bad=plan.filter(x=>!x.pid);
  const dup=Object.keys(seen).length!==ok.length;
  const withBuy=ok.filter(x=>x.buy!=null&&x.buy>0).length;
  const withQty=ok.filter(x=>x.qty!=null&&x.qty>0).length;
  const withMin=ok.filter(x=>x.min!=null&&x.min>=0).length;
  const chg=ok.filter(x=>x.priceChange).length;
  const manual=ok.filter(x=>x.manual&&x.buy!=null).length;
  host.innerHTML=`<div class="card"><h2>المراجعة قبل الحفظ</h2>
   <div class="stats" style="margin-bottom:8px">
    <div class="stat"><div class="v">${ok.length}</div><div class="l">صنف اتطابق</div></div>
    <div class="stat"><div class="v" style="color:${bad.length?'var(--red)':'var(--gd)'}">${bad.length}</div><div class="l">اسم مش مطابق</div></div>
   </div>
   <p class="small">${withBuy} صنف هيتكتب له سعر شراء · ${withQty} صنف هتتسجل له بضاعة افتتاحية · ${withMin} صنف هيتحدث له الحد الأدنى · ${chg} صنف سعر بيعه هيتغير تلقائيًا${manual?' · '+manual+' صنف سعره يدوي فهيفضل زي ما هو':''}${dup?' · <b style="color:var(--redInk)">في اسم متكرر في الملف</b>':''}</p>
   ${bad.length?'<div class="msg err" style="text-align:right"><b>أسماء مش موجودة في الأصناف (هتتجاهل):</b><br>'+bad.map(b=>esc(b.name)).join('<br>')+'</div>':''}
   ${ok.length?`<details style="margin-top:8px"><summary class="small">شوف التفاصيل (${ok.length})</summary><div class="small" style="margin-top:6px">`+ok.map(x=>`• ${esc(x.pname)}${x.buy!=null?' — شراء '+fmt(x.buy):''}${x.priceChange?' → بيع '+fmt(x.newPrice):''}${x.qty?' · كمية '+qtyS(x.qty):''}${x.min!=null?' · حد أدنى '+fmt(x.min):''}`).join('<br>')+`</div></details>`:''}
   <button class="big go" id="bi-go" style="width:100%;justify-content:center;margin-top:12px" ${ok.length?'':'disabled'}>تأكيد الحفظ (${ok.length} صنف)</button>
  </div>`;
  const go=document.getElementById('bi-go');
  if(go)go.onclick=async()=>{
   go.disabled=true;go.textContent='بيحفظ…';
   let saved=0,fails=[];
   for(const x of plan.filter(y=>y.pid)){
    try{
     if(x.buy!=null&&x.buy>0){
      const {error:ce}=await sb.from('pest_product_costs').upsert({product_id:x.pid,buy_price:x.buy,updated_at:new Date().toISOString()},{onConflict:'product_id'});
      if(ce)throw ce;
      if(!x.manual&&x.newPrice!=null){
       const {error:pe}=await sb.from('pest_products').update({price:x.newPrice,price_changed_at:new Date().toISOString()}).eq('id',x.pid);
       if(pe)throw pe;
      }
     }
     if(x.min!=null&&x.min>=0){
      const {error:me}=await sb.from('pest_products').update({low_stock_at:x.min}).eq('id',x.pid);
      if(me)throw me;
     }
     if(x.qty!=null&&x.qty>0){
      const {error:be}=await sb.rpc('pest_batch_receive',{p_product:x.pid,p_supplier:null,p_qty:x.qty,p_cost:(x.buy!=null&&x.buy>0)?x.buy:0,p_expiry:null,p_source:'opening',p_source_id:null,p_by:profile.id});
      if(be)throw be;
     }
     saved++;
    }catch(e){fails.push(x.pname+': '+(e.message||e));}
   }
   document.getElementById('bi-res').innerHTML=`<div class="card"><h2>النتيجة</h2>
    <div class="stats"><div class="stat"><div class="v" style="color:var(--gd)">${saved}</div><div class="l">صنف اتحفظ</div></div><div class="stat"><div class="v" style="color:${fails.length?'var(--red)':'var(--gd)'}">${fails.length}</div><div class="l">فشل</div></div></div>
    ${fails.length?'<div class="msg err" style="text-align:right">'+fails.slice(0,10).map(f=>esc(f)).join('<br>')+'</div>':''}
    <p class="small">كل حركة اتسجلت في السجل باسمك ووقتها.</p></div>`;
   go.textContent='اتحفظ ✓';
  };
 };
}

async function companySettings(back){
 navEnter('companySettings',()=>companySettings(back));
 const keys=['company_name','company_phone','company_address','company_footer','default_margin_pct'];
 const {data:rows}=await sb.from('settings').select('*').in('key',keys);
 const m={};(rows||[]).forEach(r=>{m[r.key]=r.value;});
 const g=k=>m[k]==null?'':String(m[k]);
 shell('إعدادات الشركة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <div class="fld"><label for="cs-name">اسم الشركة</label><input id="cs-name" value="${esc(g('company_name')||'أسراب أجرو')}"></div>
  <div class="fld"><label for="cs-phone">تليفون الشركة</label><input id="cs-phone" inputmode="tel" value="${esc(g('company_phone'))}" placeholder="01xxxxxxxxx"></div>
  <div class="fld"><label for="cs-addr">العنوان</label><input id="cs-addr" value="${esc(g('company_address'))}" placeholder="المعادي، القاهرة"></div>
  <div class="fld"><label for="cs-foot">كلام تحت الفاتورة</label><input id="cs-foot" value="${esc(g('company_footer'))}" placeholder="شكرًا لتعاملكم معنا"></div>
  <div class="fld" style="max-width:240px"><label for="cs-mar">نسبة الربح الافتراضية %</label><input id="cs-mar" type="number" min="0" step="1" inputmode="numeric" value="${esc(g('default_margin_pct')||'20')}"></div>
 </div>
 <div class="card"><p class="small">الاسم والتليفون والعنوان والكلام اللي تحت بيطلعوا على الفاتورة المطبوعة. نسبة الربح دي بتتحسب بيها أسعار البيع في شاشة «تحديث الأسعار».</p></div>
 <div class="card"><button class="big go" id="cs-save" style="width:100%">حفظ</button></div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('cs-save').onclick=async()=>{
  const b=document.getElementById('cs-save'); b.disabled=true; b.textContent='بيحفظ…';
  const val={company_name:document.getElementById('cs-name').value.trim(),
   company_phone:document.getElementById('cs-phone').value.trim(),
   company_address:document.getElementById('cs-addr').value.trim(),
   company_footer:document.getElementById('cs-foot').value.trim(),
   default_margin_pct:document.getElementById('cs-mar').value.trim()};
  const notes={company_name:'اسم الشركة على الفاتورة',company_phone:'تليفون الشركة',company_address:'عنوان الشركة',company_footer:'كلام تحت الفاتورة',default_margin_pct:'نسبة الربح الافتراضية %'};
  for(const k of Object.keys(val)){
   const {error}=await sb.from('settings').upsert({key:k,value:val[k],note:notes[k]},{onConflict:'key'});
   if(error){b.disabled=false;b.textContent='حفظ';alert('ما اتحفظش: '+error.message);return;}
  }
  b.textContent='اتحفظ ✓'; setTimeout(back,700);
 };
}

async function cashBox(back){
 navEnter('cashBox',()=>cashBox(back));
 const today=cairoDay(new Date());
 const start=new Date(today+'T00:00:00+02:00').toISOString();
 const [{data:invs},{data:pays},{data:recs},{data:exps}]=await Promise.all([
  sb.from('pest_invoices').select('total,paid_amount,payment_type,pay_method,created_at').gte('created_at',start).eq('delivered',true).eq('canceled',false),
  sb.from('pest_payments').select('amount,method,created_at').gte('created_at',start).eq('canceled',false),
  sb.from('pest_cash_receipts').select('amount,channel,day,created_at,truck_id').eq('day',today),
  sb.from('pest_expenses').select('amount,category,note,day').eq('day',today)]);
 const cashOf=i=>{const t=+i.total||0,p=+i.paid_amount||0;return i.payment_type==='cash'?(p>0?p:t):p;};
 const cashInvs=(invs||[]).filter(i=>i.pay_method==='cash');
 const cashSales=cashInvs.reduce((s,i)=>s+cashOf(i),0);
 const cashSalesN=cashInvs.filter(i=>cashOf(i)>0).length;
 const __unlinked=(pays||[]).filter(p=>!p.invoice_id);
 const collCash=__unlinked.filter(p=>p.method==='cash').reduce((s,p)=>s+ +p.amount,0);
 const collOther=__unlinked.filter(p=>p.method!=='cash').reduce((s,p)=>s+ +p.amount,0);
 const recvCash=(recs||[]).filter(r=>r.channel==='cash').reduce((s,r)=>s+ +r.amount,0);
 const recvOther=(recs||[]).filter(r=>r.channel!=='cash').reduce((s,r)=>s+ +r.amount,0);
 const exp=(exps||[]).reduce((s,e)=>s+ +e.amount,0);
 const pendingRep=Math.max(0,collCash-recvCash);
 const inn=cashSales+recvCash;
 const net=inn-exp;
 const rows=[
  ['🧾 بيع كاش','المدفوع فعلًا في فواتير الكاش والآجلة',cashSales,'in'],
  ['🚚 استلام كاش من العربيات','اللي أمين المخزن استلمه كاش',recvCash,'in'],
  ['💰 تحصيلات لسه ما دخلتش الدرج','مش محسوبة في الدرج لحد ما تتسلّم',pendingRep,'mut'],
  ['🧾 مصروفات','مصروفات النهاردة',exp,'out']
 ];
 shell('خزينة اليوم',`<button class="back" id="bk">→ رجوع</button>
 <div class="kpis2">
  <div class="kpi hero"><div class="kh"><svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg> صافي الخزنة</div><div class="kv">${money(net)}</div><div class="ks">داخل ${fmt(inn)} − خارج ${fmt(exp)}</div></div>
  <div class="kpi"><div class="kh"><svg viewBox="0 0 24 24"><path d="M12 3v18M6 8h9a3 3 0 010 6H6"/></svg> كاش داخل</div><div class="kv">${money(inn)}</div><div class="ks">${cashSalesN} فاتورة · ${(recs||[]).length} استلام</div></div>
 </div>
 <div class="card"><h2>التفصيل</h2>
 ${rows.map(r=>`<div class="cxrow"><div class="cxl"><b>${r[0]}</b><span class="cph">${r[1]}</span></div><div class="cxv ${r[3]}">${r[3]==='out'?'− ':''}${money(r[2])}</div></div>`).join('')}
 <div class="cxrow total"><div class="cxl"><b>الصافي في الدرج</b><span class="cph">كاش بس — المحفظة والانستاباي بره الخزنة</span></div><div class="cxv in">${money(net)}</div></div>
 </div>
 <div class="card"><h2>مش كاش النهاردة</h2>
 <div class="cxrow"><div class="cxl"><b>📱 محفظة وانستاباي</b><span class="cph">تحصيل + استلام من العربيات</span></div><div class="cxv">${money(collOther+recvOther)}</div></div>
 </div>
 <div class="sec"><b>حركة الخزنة النهاردة</b><span class="cph">${fmtDate(new Date())}</span></div>
 <div class="card">${(exps||[]).length?`<h2>مصروفات (${(exps||[]).length})</h2>`+exps.map(e=>`<div class="cxrow"><div class="cxl"><b>${expCatName(e.category)}</b><span class="cph">${esc(e.note||'')}</span></div><div class="cxv out">− ${money(e.amount)}</div></div>`).join(''):'<p class="small">مفيش حركة مصروفات النهاردة.</p>'}</div>
 `);
 document.getElementById('bk').onclick=navBack;
}

const EXPCAT=[['fuel','⛽ بنزين'],['maint','🔧 صيانة'],['transport','🚚 نقل وشحن'],['office','🏢 مكتب'],['salary','💵 مرتبات'],['other','📦 أخرى']];
function expCatName(k){const f=EXPCAT.find(x=>x[0]===k);return f?f[1]:'📦 أخرى';}
async function expensesPage(back){ if(!can('expenses.add')){permDeny();return;}
 navEnter('expensesPage',()=>expensesPage(back));

 const {data:rows,error}=await sb.from('pest_expenses').select('*, pest_trucks(name)').order('day',{ascending:false}).order('created_at',{ascending:false}).limit(200);
 const list=rows||[];
 const today=cairoDay(new Date());
 const mon=today.slice(0,7);
 const tTot=list.filter(r=>String(r.day)===today).reduce((s,r)=>s+(+r.amount||0),0);
 const mTot=list.filter(r=>String(r.day||'').startsWith(mon)).reduce((s,r)=>s+(+r.amount||0),0);
 const catTot={};list.filter(r=>String(r.day||'').startsWith(mon)).forEach(r=>{catTot[r.category]=(catTot[r.category]||0)+(+r.amount||0);});
 const cats=Object.keys(catTot).sort((a,b)=>catTot[b]-catTot[a]);
 shell('المصروفات',`<button class="back" id="bk">→ رجوع</button>
 <div class="kpis2">
  <div class="kpi hero"><div class="kh"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10"/></svg> مصروفات النهاردة</div><div class="kv">${money(tTot)}</div><div class="ks">${list.filter(r=>String(r.day)===today).length} حركة</div></div>
  <div class="kpi"><div class="kh"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/></svg> مصروفات الشهر</div><div class="kv">${money(mTot)}</div><div class="ks">${cats.length?cats.slice(0,2).map(k=>expCatName(k)+' '+fmt(catTot[k])).join(' · '):'مفيش مصروفات'}</div></div>
 </div>
 <div class="card"><h2>سجّل مصروف</h2>
  <div class="fld"><label for="ex-a">المبلغ</label><input id="ex-a" type="number" min="0" step="0.5" inputmode="decimal" placeholder="المبلغ"></div>
  <label>النوع</label>
  <div class="rchips" id="ex-c">${EXPCAT.map((c,i)=>`<button class="${i===0?'on':''}" data-k="${c[0]}">${c[1]}</button>`).join('')}</div>
  <div class="fld"><label for="ex-n">ملاحظة (اختياري)</label><input id="ex-n" placeholder="مثال: بنزين العربية 1"></div>
  <div class="fld"><label for="ex-t">عربية (اختياري)</label><select id="ex-t"><option value="">— مفيش —</option>${trucks.map(t=>`<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></div>
  <div id="ex-m"></div>
  <button class="big go" id="ex-s" style="width:100%">سجّل المصروف</button>
 </div>
 <div class="sec"><b>آخر المصروفات</b><span class="cph">${list.length}</span></div>
 <div id="ex-list">${list.length?list.slice(0,60).map(r=>`<div class="card exprow">
   <div class="etop"><b>${expCatName(r.category)}</b><span class="ev">${money(r.amount)}</span></div>
   ${r.note?`<div class="cph">${esc(r.note)}</div>`:''}
   <div class="cph">${fmtDate(new Date(r.day+'T12:00:00'))}${r.pest_trucks&&r.pest_trucks.name?(' · '+esc(r.pest_trucks.name)):''}${profile.role==='owner'?` · <a href="#" class="exdel" data-id="${r.id}">مسح</a>`:''}</div>
  </div>`).join(''):'<div class="card"><p class="small">مفيش مصروفات مسجلة لسه.</p></div>'}</div>`);
 document.getElementById('bk').onclick=navBack;
 document.querySelectorAll('#ex-c button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#ex-c button').forEach(x=>x.classList.toggle('on',x===b));});
 document.getElementById('ex-s').onclick=async()=>{
  const m=document.getElementById('ex-m');
  const amt=+document.getElementById('ex-a').value||0;
  if(amt<=0){m.innerHTML='<div class="msg err">اكتب المبلغ.</div>';return;}
  const cat=document.querySelector('#ex-c .on').dataset.k;
  const note=document.getElementById('ex-n').value.trim()||null;
  const tid=document.getElementById('ex-t').value||null;
  const btn=document.getElementById('ex-s');btn.disabled=true;btn.textContent='بيسجل…';
  const {error:e}=await sb.from('pest_expenses').insert({amount:amt,category:cat,note,truck_id:tid,created_by:me.id});
  btn.disabled=false;btn.textContent='سجّل المصروف';
  if(e){m.innerHTML='<div class="msg err">ما اتسجلش: '+esc(e.message)+'</div>';return;}
  expensesPage(back);
 };
 document.querySelectorAll('.exdel').forEach(a=>a.onclick=async ev=>{
  ev.preventDefault();
  if(!confirm('تمسح المصروف ده؟'))return;
  await sb.from('pest_expenses').delete().eq('id',a.dataset.id);
  expensesPage(back);
 });
}

async function ownerHome(){
 navEnter('ownerHome',()=>ownerHome());
 const today=cairoDay(new Date());
 const days=[];for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);days.push(cairoDay(d));}
 let gAlert='',sAlert='';
 const {data:H}=await sb.rpc('pest_home');
 const nNotes=(H&&+H.notes)||0;
 const tr={data:(H&&H.trucks)||[]},cl={data:(H&&H.closings)||[]},ck={data:(H&&H.checks)||[]},
       sk={data:(H&&H.stock)||[]},dsR={data:(H&&H.sales)||[]},srR={data:(H&&H.surplus)||[]};
 try{
 const late=[];(tr.data||[]).forEach(t=>{
 const lc=(cl.data||[]).filter(c=>c.truck_id===t.id).map(c=>c.day).sort().pop();
 const lr=(ck.data||[]).filter(c=>c.truck_id===t.id).map(c=>cairoDay(new Date(c.created_at))).sort().pop();
 if(lc&&(!lr||lr<lc)&&(sk.data||[]).some(r=>r.truck_id===t.id&&+r.qty>0.0001))late.push({n:t.name,d:lc.split('-').reverse().join('/')});});
 if(late.length)gAlert=`<div id="gal" style="background:var(--redBg);border:1px solid var(--red);border-radius:14px;padding:13px 14px;margin-bottom:10px;text-align:right;cursor:pointer"><b style="color:var(--redInk);font-size:17px">⚠️ بضاعة لسه ما اتسلمتش</b>${late.map(x=>`<div style="color:var(--redInk);margin-top:4px">${esc(x.n)}: قفلت الكاش يوم ${x.d} ولسه البضاعة ما رجعتش المخزن.</div>`).join('')}<div style="color:var(--redInk);margin-top:4px;font-size:13px">اضغط للتفاصيل.</div></div>`;
 }catch(e){}
 try{
 const sur=(srR.data||[]).filter(r=>days.indexOf(cairoDay(new Date(r.created_at)))>=0);
 if(sur.length){const nm={};products.forEach(p=>{nm[p.id]=p.name;});const tn={};trucks.forEach(t=>{tn[t.id]=t.name;});
 const tot=sur.reduce((s,r)=>s+ +r.surplus,0);
 sAlert=`<div id="sal" style="background:var(--accBg);border:1px solid var(--acc);border-radius:14px;padding:13px 14px;margin-bottom:10px;text-align:right;cursor:pointer"><b style="color:#8a4b00;font-size:17px">⬆️ زيادة في استلام مرتجع</b>${sur.slice(0,6).map(r=>`<div style="color:#8a4b00;margin-top:4px">${esc(nm[r.product_id]||'')} · ${esc(tn[r.truck_id]||'')}: زيادة ${fmt(r.surplus)} (اتسلم ${qtyS(r.qty)})</div>`).join('')}<div style="color:#8a4b00;margin-top:4px;font-size:13px">إجمالي الزيادة ${fmt(tot)} في آخر 7 أيام — راجع مصدرها. اضغط للتفاصيل.</div></div>`;}
 }catch(e){}
 const ds=dsR.data;
 const agg={};days.forEach(d=>agg[d]={total:0,invs:0,credit:0,pc:0,pw:0,pi:0});
 (ds||[]).forEach(r=>{const a=agg[r.day];if(!a)return;a.total+=+r.total||0;a.invs+=+r.invoices||0;a.credit+=+r.credit_total||0;a.pc+=+(r.paid_cash||0);a.pw+=+(r.paid_wallet||0);a.pi+=+(r.paid_instapay||0);});
 const T=agg[today]||{total:0,invs:0,credit:0,pc:0,pw:0,pi:0}, Y=agg[days[1]]||{total:0};
 let __pk={cash:0,wallet:0,instapay:0};
 try{const {data:__tp}=await sb.from('pest_payments').select('amount,method,created_at,invoice_id').eq('canceled',false).gte('created_at',new Date(today+'T00:00:00+02:00').toISOString());
  (__tp||[]).forEach(p=>{if(p.invoice_id)return;const k=(p.method==='wallet')?'wallet':((p.method==='instapay')?'instapay':'cash');__pk[k]+=+p.amount||0;});}catch(e){}
 const __pc=(T.pc||0)+__pk.cash, __pw=(T.pw||0)+__pk.wallet, __pi=(T.pi||0)+__pk.instapay;
 const coll=__pc+__pw+__pi;
 const {data:__cb}=await sb.from('pest_v_customer_balance').select('balance');
 const debt=(__cb||[]).reduce((t,c)=>t+ +c.balance,0);
 const mx=Math.max(...days.map(d=>agg[d].total),1);
 const bars=[...days].reverse().map(d=>{const v=agg[d].total;const h=Math.max(5,Math.round(v/mx*96));return `<div class="bcol"><div class="bv">${v?fmt(Math.round(v)):''}</div><i style="height:${h}px"${d===today?' class="on"':''}></i><span>${d.slice(8,10)}</span></div>`;}).join('');
 const anySale=days.some(d=>agg[d].total>0);
 const dlt=(Y.total>0)?Math.round(((T.total-Y.total)/Y.total)*100):null;
 const dtxt=(dlt===null)?'مفيش مبيعات امبارح':(dlt>=0?`<span class="up">▲ ${dlt}%</span> عن امبارح`:`<span class="down">▼ ${Math.abs(dlt)}%</span> عن امبارح`);
 const __wdn=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',weekday:'short'}).format(new Date());
 const __WD={Sun:'الأحد',Mon:'الاتنين',Tue:'الثلاثاء',Wed:'الأربعاء',Thu:'الخميس',Fri:'الجمعة',Sat:'السبت'};
 const weekTotal=days.reduce((t,d)=>t+(agg[d]?agg[d].total:0),0);
 shell('المالك',`
 <div class="hdate"><span class="dot"></span>${__WD[__wdn]||''} ${fmtDate(new Date())}</div>
 <div class="kpis2">
 <div class="kpi hero"><div class="kh"><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg> مبيعات النهاردة <span class="up">${dlt===null?'جديد':(dlt>=0?'▲ '+dlt+'%':'▼ '+Math.abs(dlt)+'%')}</span></div><div class="kv">${money(T.total)}</div><div class="ks">${T.invs} فاتورة</div></div>
 <div class="kpi"><div class="kh"><svg viewBox="0 0 24 24"><rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9v6M18 9v6"/></svg> المحصل النهاردة</div><div class="kv">${money(coll)}</div><div class="ks">كاش ${fmt(__pc)} · محفظة ${fmt(__pw)}</div></div>
 </div>
 <div class="kstrip"><span>مديونية العملاء <b>${money(debt)}</b></span><span>آجل النهاردة <b>${money(T.credit)}</b></span></div>
 <div class="quick3">
  <button data-q="sale"><i>🧾</i>بيع جديد</button>
  <button data-q="cash"><i>💰</i>تحصيل</button>
  <button data-q="ord"><i>📋</i>الأوردرات</button>
 </div>
 <div class="sec"><b>آخر الحركات</b><a id="alllog">كل السجل ←</a></div>
 <div id="recent"></div>
 <div class="home-cols${(gAlert||sAlert)?'':' solo'}" id="hcols">
 <div class="card"><div class="ctop"><h2>مبيعات آخر 7 أيام</h2><span class="ctot">${money(weekTotal)}</span></div><div class="chart${anySale?'':' is-empty'}">${anySale?bars:'<div class="chart-empty">مفيش مبيعات في آخر 7 أيام</div>'}</div></div>
 <div class="home-alerts" id="halerts">${gAlert}${sAlert}</div>
 </div>
 <button class="drwtab" id="drwtab"><span>☰</span>الأقسام</button>
 <div class="drwmask" id="drwmask"></div>
 <aside class="drwpanel" id="drwpanel">
  <div class="drwh"><b>الأقسام</b><button class="drwx" id="drwx">×</button></div>
  <div class="drwlist" id="hm"></div>
 </aside>`);
 {const g=document.getElementById('gal');if(g)g.onclick=()=>ownerClosings(ownerHome);}
 {const s=document.getElementById('sal');if(s)s.onclick=()=>expectedReturns(ownerHome);}
 {const rc=document.getElementById('recent');
  if(rc){const list=(H&&H.recent)||[];
   rc.innerHTML=list.length?list.map(r=>{const d=r.details||{};const meta=AUD_TBL[d.tbl]||['•','حركة'];const op=AUD_OP[(d.op||'').toLowerCase()]||['',''];
    const ent=audEnt(d.tbl,d.op==='delete'?d.before:d.after);
    return `<div class="rrow"><span class="ric">${meta[0]}</span><div class="rc2"><b>${esc(op[1]+' · '+meta[1])}</b>${ent?`<div class="rs">${esc(ent)}</div>`:''}<div class="rw">${esc(r.actor_name||'')} · ${fmtDT(r.created_at)}</div></div></div>`;}).join(''):'<div class="card"><p class="small">مفيش حركات لسه — أي عملية في النظام هتظهر هنا.</p></div>';
  }
  const al=document.getElementById('alllog'); if(al)al.onclick=()=>ownerAudit(ownerHome);
  document.querySelectorAll('.quick3 button').forEach(b=>b.onclick=()=>{const k=b.dataset.q;if(k==='sale')saleNew();else if(k==='cash')collectToday(ownerHome);else ordersPage(ownerHome);});}
 document.getElementById('out').onclick=async e=>{e.preventDefault();await sb.auth.signOut();location.reload();};
 const hm=document.getElementById('hm');
 const sect=t=>{const d=document.createElement('div');d.className='grp';d.textContent=t;hm.appendChild(d);};
 const gbtn=(ic,label,sub,items,big)=>hm.appendChild(homeBtn(ic,label,sub,()=>groupPage(label,sub,items,ownerHome),big));
 sect('تشغيل');
 hm.appendChild(homeBtn('📋','الأوردرات','طلبات العملاء وتحويلها لفواتير',()=>ordersPage(ownerHome),true));
 hm.appendChild(homeBtn('👥','العملاء','قايمة العملاء وإضافة عميل جديد',()=>customersPage(ownerHome),true));
 gbtn('🚚','العربيات','الحركة والتقفيل والمرتجعات والطلبات',[
  {ic:'💵',label:'بيع مباشر من المخزن',fn:()=>saleNew(null,{direct:true})},
  {ic:'🧾',label:'بيع من عربية',fn:()=>sellPickTruck(ownerHome)},
  {ic:'🚚',label:'حركة العربيات',fn:()=>trucksDash(ownerHome)},
  {ic:'🧾',label:'تقفيل العربيات',fn:()=>ownerClosings(ownerHome)},
  {ic:'↩️',label:'المرتجع المتوقع',fn:()=>expectedReturns(ownerHome)},
  {ic:'📝',label:'طلبات العملاء',fn:()=>ordersPage(ownerHome)},
  {ic:'🧭',label:'عملاء المناديب',fn:()=>ownerRoster(ownerHome)},
  {ic:'📈',label:'أداء المناديب',fn:()=>repPerf(ownerHome)}],true);
 gbtn('📦','المخزن','الأرصدة والنواقص والصلاحية',[
  {ic:'📊',label:'الأرصدة',fn:()=>storeStocks(ownerHome)},
  {ic:'📉',label:'نواقص المخزن',fn:()=>lowStock(ownerHome)},
  {ic:'⏳',label:'صلاحية قريبة',fn:()=>expirySoon(ownerHome)},
  {ic:'💰',label:'أسعار الأصناف',fn:()=>pricesPage(ownerHome)},
  {ic:'🆕',label:'صنف جديد',fn:()=>openNewProduct({from:'owner',onSaved:()=>{}})},
  {ic:'📥',label:'استيراد أصناف من ملف',fn:()=>importProducts(ownerHome)}]);
 sect('فلوس');
 hm.appendChild(homeBtn('💰','المديونية','مديونية العملاء وكشف الحساب',()=>ownerCredit(ownerHome),true));
 gbtn('💰','الفلوس والتحصيل','التحصيل والمديونية وكشف الحساب',[
  {ic:'💰',label:'تحصيل النهاردة',fn:()=>collectToday(ownerHome)},
  {ic:'🏦',label:'خزينة اليوم',fn:()=>cashBox(ownerHome)},
  {ic:'💰',label:'المديونية',fn:()=>ownerCredit(ownerHome)},
  {ic:'📥',label:'رفع أرصدة افتتاحية',fn:()=>openingBalances(ownerHome)},
  {ic:'📒',label:'كشف حساب عميل',fn:()=>customerPick(ownerHome)},
  {ic:'⏰',label:'عملاء متأخرين',fn:()=>overdueCustomers(ownerHome)},
  {ic:'🧾',label:'المصروفات',fn:()=>expensesPage(ownerHome)}],true);
 gbtn('🏷️','الأسعار','أسعار الأصناف وأسعار العملاء',[
  {ic:'💰',label:'أسعار الأصناف',fn:()=>pricesPage(ownerHome)},
  {ic:'💲',label:'أسعار العملاء',fn:()=>custPrices(ownerHome)},
  {ic:'🔄',label:'تحديث الأسعار',fn:()=>priceUpdate(ownerHome)}]);
 hm.appendChild(homeBtn('🏭','الموردين','فواتير المشتريات والدفعات وكشف الحساب',()=>suppliersPage(ownerHome),true));
 sect('إدارة');
 gbtn('📊','التقارير','ملخص اليوم والتقارير والفواتير',[
  {ic:'📊',label:'التحليلات',fn:()=>analyticsPage(ownerHome)},
  {ic:'📈',label:'التقارير بالرسم',fn:()=>reportsPage(ownerHome)},
  {ic:'📊',label:'ملخص اليوم',fn:()=>eodSummary(ownerHome)},
  {ic:'🗓️',label:'تقرير يوم تاني',fn:()=>ownerReport(ownerHome)},
  {ic:'💹',label:'أرباح الأصناف',fn:()=>profitReport(ownerHome)},
  {ic:'📁',label:'الفواتير',fn:()=>invoicesByDay(ownerHome)}]);
 hm.appendChild(homeBtn('📊','التحليلات','مبيعات صنف · أفضل عميل · أعلى صنف · النمو أسبوع بأسبوع',()=>analyticsPage(ownerHome),true));
 gbtn('👥','الفريق','المهام والمرتبات والملاحظات',[
  {ic:'📋',label:'مهام للفريق',fn:()=>tasksPage(ownerHome)},
  {ic:'👥',label:'الموظفين والمرتبات',fn:()=>payrollHome(ownerHome)},
  {ic:'📨',label:'الملاحظات',fn:()=>notesPage(ownerHome),badge:nNotes}]);
 hm.appendChild(homeBtn('📜','السجل','كل الحركات: مين عمل إيه وامتى',()=>ownerAudit(ownerHome),true));
 gbtn('⚙️','الإعدادات','المظهر والنسخة الاحتياطية',[
  {ic:'📥',label:'استيراد أسعار وبضاعة',fn:()=>bulkImport(ownerHome)},
  {ic:'🏢',label:'إعدادات الشركة',fn:()=>companySettings(ownerHome)},
  {ic:'🔐',label:'صلاحيات المستخدمين',fn:()=>permsScreen(ownerHome)},
  {ic:'🔑',label:'كلمة السر',fn:()=>passwordScreen(ownerHome)},
  {ic:'🎨',label:'المظهر',fn:()=>themeScreen(ownerHome)},
  {ic:'🖨️',label:'معاينة الفاتورة',fn:()=>receiptPreview(ownerHome)},
  {ic:'💾',label:'نسخة احتياطية',fn:()=>backupAll(ownerHome)},
  {ic:'🗄️',label:'نسخة JSON كاملة',fn:()=>backupJson(ownerHome)},
  {ic:'📋',label:'سجل التغييرات',fn:()=>ownerAudit(ownerHome)}]);
 {const p=document.getElementById('drwpanel'),mk=document.getElementById('drwmask');
  const op=()=>{p.classList.add('open');mk.classList.add('open');};
  const cl=()=>{p.classList.remove('open');mk.classList.remove('open');};
  document.getElementById('drwtab').onclick=op;
  document.getElementById('drwx').onclick=cl;
  mk.onclick=cl;
  let sy=0;
  p.addEventListener('touchstart',e=>{sy=e.touches[0].clientX;},{passive:true});
  p.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sy;if(dx>60)cl();},{passive:true});
 }
const nb=+((document.getElementById('bellb')||{}).textContent||0);
 addTabs([
 {ic:'🏠',label:'الرئيسية',on:1,fn:ownerHome},
 {ic:'📊',label:'ملخص اليوم',fn:()=>eodSummary(ownerHome)},
 {ic:'📜',label:'السجل',fn:()=>ownerAudit(ownerHome)},
 {ic:'🔔',label:'الإشعارات',badge:nb,fn:()=>notifsPage(ownerHome)},
 {ic:'📋',label:'المهام',fn:()=>tasksPage(ownerHome)},
 {ic:'🚪',label:'خروج',fn:signOutNow},
 ]);
}

async function ownerToday(back){
 navEnter('ownerToday',()=>ownerToday(back));
 const {data:invs}=await sb.from('pest_invoices').select('*, pest_customers(name), pest_trucks(name)').order('created_at',{ascending:false}).limit(100);
 const today=cairoDay(new Date());
 const list=(invs||[]).filter(i=>cairoDay(new Date(i.created_at))===today);
 shell('المالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>فواتير النهاردة (${list.length})</h2>
 ${list.length?`<table><tr><th>رقم</th><th>العميل</th><th>العربية</th><th>القيمة</th><th>المدفوع</th><th>الباقي</th></tr>`+list.map(i=>{const pd=i.payment_type==='cash'?+i.total:+(i.paid_amount||0),rm=+i.total-pd;return `<tr><td>${i.invoice_no}</td><td>${esc(i.pest_customers.name)}</td><td>${esc(i.pest_trucks.name)}</td><td><b>${fmt(i.total)}</b></td><td>${fmt(pd)}<div class="cph">${PAY[i.pay_method]||'كاش'}</div></td><td>${rm>0.001?`<b style="color:#c00">${fmt(rm)}</b>`:'✔'}</td></tr>`}).join('')+`</table>`:'<p class="small">مفيش فواتير النهاردة.</p>'}
 </div>`);
 document.getElementById('bk').onclick=navBack;
}

async function ownerRoster(back){
 navEnter('ownerRoster',()=>ownerRoster(back));
 const [{data:cs,error:ce},{data:tk}]=await Promise.all([sb.from('pest_customers').select('id,name,phone,area,rep_truck_id').order('name'),sb.from('pest_trucks').select('id,name').eq('active',true).order('name')]);
 const list=cs||[],tks=tk||[];
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const un=list.filter(c=>!c.rep_truck_id).length;
 shell('المالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>عملاء كل مندوب</h2>
 <p class="small" style="margin-bottom:8px">كل مندوب بيشوف عملاءه هنا بس، ورصيدهم بس. اختار لكل عميل العربية اللي بتخدمه. العميل اللي مالوش عربية مفيش مندوب هيشوفه.</p>
 ${ce?'<div class="msg err">'+esc(ce.message)+'</div>':''}
 <div class="stats" style="margin-bottom:12px"><div class="stat"><div class="v">${list.length}</div><div class="l">عميل</div></div><div class="stat"><div class="v">${un}</div><div class="l">من غير عربية</div></div></div>
 <input id="rs-q" placeholder="🔍 ابحث عن عميل..." style="margin-bottom:8px">
 <div id="rs-m"></div><div id="rs-l"></div></div>`);
 document.getElementById('bk').onclick=()=>back?navBack():ownerHome();
 const draw=()=>{const q=norm(document.getElementById('rs-q').value.trim());
  const rows=list.filter(c=>!q||norm(c.name).includes(q)||(c.phone||'').includes(q));
  document.getElementById('rs-l').innerHTML=rows.map(c=>`<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><div style="min-width:0"><b>${esc(c.name)}</b><div class="cph">${esc(c.phone||'')}</div></div><select data-id="${c.id}" style="max-width:46%"><option value="">من غير عربية</option>${tks.map(t=>`<option value="${t.id}"${t.id===c.rep_truck_id?' selected':''}>${esc(t.name)}</option>`).join('')}</select></div>`).join('')||'<p class="small">مفيش عملاء.</p>';
  document.querySelectorAll('#rs-l select').forEach(sel=>{sel.onchange=async()=>{
   const v=sel.value||null;
   const {error}=await sb.from('pest_customers').update({rep_truck_id:v}).eq('id',sel.dataset.id);
   const c=list.find(x=>x.id===sel.dataset.id);
   if(error){document.getElementById('rs-m').innerHTML='<div class="msg err">ما اتحفظش: '+esc(error.message)+'</div>';sel.value=c.rep_truck_id||'';return;}
   c.rep_truck_id=v;document.getElementById('rs-m').innerHTML='<div class="msg ok">اتحفظ ✔ '+esc(c.name)+'</div>';
  };});
 };
 document.getElementById('rs-q').oninput=draw;draw();
}
async function customersPage(back){ if(!(can('customers.view')||can('sale.create'))){permDeny();return;}
 navEnter('customersPage',()=>customersPage(back));
 const {data:CS}=await sb.rpc('pest_customers_screen');
 const cs=CS&&CS.cs, bals=CS&&CS.bals;
 const BAL={};(bals||[]).forEach(b=>{BAL[b.customer_id]=+b.balance||0;});
 let list=(cs||[]).slice();
 shell('العملاء',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
 <button class="big go" id="cust-add" style="margin-bottom:12px">+ عميل جديد</button>
 <input id="cust-q" placeholder="🔍 ابحث بالاسم أو الموبايل..." style="margin-bottom:10px">
 <div id="cust-l"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const draw=()=>{
  const t=norm(document.getElementById('cust-q').value.trim());
  const rows=list.filter(c=>!t||norm(c.name).includes(t)||String(c.phone||'').includes(t));
  const due=rows.reduce((a,c)=>a+(BAL[c.id]||0),0);
  document.getElementById('cust-l').innerHTML=
   `<p class="small" style="margin-bottom:8px">${rows.length} عميل${due>0.001?' · إجمالي المديونية '+fmt(due)+' ج.م':''}</p>`+
   (rows.length?`<div class="slist">`+rows.map(c=>{const bal=BAL[c.id]||0;return `<div class="crow" style="cursor:default"><div style="min-width:0"><b>${esc(c.name)}</b><div class="cph">${esc(c.phone||'بدون موبايل')}${c.area?' · '+esc(c.area):''}</div></div><div style="text-align:left;white-space:nowrap">${bal>0.001?`<b style="color:#c00">${fmt(bal)}</b><div class="cph">عليه</div>`:'<span class="cph">مسدد</span>'}</div></div>`;}).join('')+`</div>`:'<p class="small" style="text-align:center;padding:14px">مفيش عملاء بالحروف دي.</p>');
 };
 document.getElementById('cust-q').oninput=draw;
 document.getElementById('cust-add').onclick=()=>openNewCustomer({from:'customers',onSaved:(c,wasDup)=>{
  if(!wasDup)list.push(c);
  list.sort((a,b)=>String(a.name).localeCompare(String(b.name),'ar'));
  draw();
  const m=document.createElement('div');
  m.innerHTML=`<div class="msg ${wasDup?'warn':'ok'}" style="margin-bottom:8px">${wasDup?'العميل ده موجود بالفعل وتم اختياره':'اتضاف العميل ✔'}</div>`;
  document.getElementById('cust-l').prepend(m);
  setTimeout(()=>{if(m.parentNode)m.remove();},4000);
 }});
 draw();
}

async function openingBalances(back){
 if(profile.role!=='owner'){permDeny('الشاشة دي للمالك بس.');return;}
 navEnter('openingBalances',()=>openingBalances(back));
 let custs=[];
 try{const {data}=await sb.from('pest_customers').select('id,name,phone');custs=data||[];}catch(e){}
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();
 const byName={};(custs||[]).forEach(c=>{byName[norm(c.name)]=c;});
 shell('رفع أرصدة',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>رفع أرصدة افتتاحية</h2>
 <p class="small" style="line-height:1.7">الصق صفوف «اسم العميل» و«المبلغ» — كل سطر: الاسم ثم فاصلة (أو تاب) ثم المبلغ. أو اختار ملف CSV.</p>
 <textarea id="ob-txt" rows="7" style="width:100%;font-family:inherit;font-size:15px;padding:10px;border:1.5px solid var(--line);border-radius:12px" placeholder="احمد مجدى, 279292"></textarea>
 <input type="file" id="ob-file" accept=".csv,.txt" style="margin-top:8px;width:100%">
 <button class="big go" id="ob-go" style="margin-top:10px">راجع الأسماء</button>
 <div id="ob-msg"></div></div>
 <div id="ob-prev"></div>
 <div class="card" id="ob-batches"><h2>الدفعات المرفوعة</h2><div id="ob-blist"><p class="small">بيتحمّل…</p></div></div>`);
 document.getElementById('bk').onclick=navBack;

 const msg=m=>{document.getElementById('ob-msg').innerHTML=m;};
 document.getElementById('ob-file').onchange=e=>{
  const f=e.target.files&&e.target.files[0]; if(!f)return;
  const rd=new FileReader();
  rd.onload=()=>{document.getElementById('ob-txt').value=String(rd.result||'');};
  rd.readAsText(f,'utf-8');
 };
 let PREV=[];
 const parse=()=>{
  const txt=document.getElementById('ob-txt').value||'';
  const out=[];
  txt.split(/\r?\n/).forEach(line=>{
   const l=line.trim(); if(!l)return;
   const m=l.match(/^(.*?)[\t,;|]\s*(-?[\d,٠-٩]+)\s*$/);
   let nm,amt;
   if(m){nm=m[1];amt=m[2];}
   else{const m2=l.match(/^(.*\S)\s+(-?[\d,٠-٩]+)$/);if(!m2)return;nm=m2[1];amt=m2[2];}
   const digits=a=>String(a).replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/,/g,'');
   const v=+digits(amt); if(isNaN(v))return;
   const name=String(nm).replace(/^["']|["']$/g,'').trim();
   if(!name)return;
   out.push({name:name,amount:v});
  });
  return out;
 };
 document.getElementById('ob-go').onclick=()=>{
  const rows=parse();
  if(!rows.length){msg('<div class="msg err">مفيش صفوف مفهومة. كل سطر لازم يكون: الاسم, المبلغ</div>');return;}
  const seen={};
  rows.forEach(r=>{
   const k=norm(r.name);
   if(byName[k]){r.status='match';r.customer_id=byName[k].id;}
   else{
    const cand=(custs||[]).find(c=>norm(c.name).includes(k)||k.includes(norm(c.name)));
    if(cand){r.status='like';r.candidate=cand;}
    else r.status='new';
   }
   if(seen[k]){r.status='dup';}
   seen[k]=1;
  });
  PREV=rows;
  const nMatch=rows.filter(r=>r.status==='match').length, nNew=rows.filter(r=>r.status==='new').length,
        nLike=rows.filter(r=>r.status==='like').length, nDup=rows.filter(r=>r.status==='dup').length;
  const tot=rows.reduce((t,r)=>t+(+r.amount||0),0);
  const lbl={match:'موجود',new:'جديد',like:'متشابه',dup:'مكرر'};
  const col={match:'#0a7a4a',new:'#0b5cad',like:'#b26a00',dup:'#c00'};
  document.getElementById('ob-prev').innerHTML=`<div class="card"><h2>معاينة (${rows.length} صف)</h2>
   <div class="stats" style="margin-bottom:10px">
    <div class="stat"><div class="v">${fmt(rows.length)}</div><div class="l">صفوف</div></div>
    <div class="stat"><div class="v">${money(tot)}</div><div class="l">الإجمالي</div></div>
   </div>
   <p class="small">موجود ${fmt(nMatch)} · جديد ${fmt(nNew)} · متشابه ${fmt(nLike)} · مكرر ${fmt(nDup)}</p>
   <div style="max-height:340px;overflow:auto;margin-top:8px">
   ${rows.map((r,i)=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid var(--line)"><span style="font-weight:700">${esc(r.name)}</span><span class="cph" style="font-size:12px;color:${col[r.status]}">${lbl[r.status]}${r.candidate?' · '+esc(r.candidate.name):''} · ${fmt(r.amount)}</span></div>`).join('')}
   </div>
   ${nDup?'<div class="msg err" style="margin-top:10px">فيه أسماء مكررة في اللي لصقته — اتأكد إنها مش صف واحد اتعاد.</div>':''}
   ${nLike?'<div class="msg err" style="margin-top:8px">فيه أسماء «متشابهة» مش مطابقة بالحرف — هتتسجل كعملاء جدد. لو المقصود عميل موجود، عدّل الاسم في اللصق.</div>':''}
   <button class="big go" id="ob-save" style="margin-top:12px">أكد وارفع ${fmt(rows.length)} عميل بإجمالي ${money(tot)}</button>
   <div id="ob-smsg" style="margin-top:8px"></div></div>`;
  document.getElementById('ob-save').onclick=async()=>{
   if(!confirm('هيتم تسجيل '+rows.length+' رصيد افتتاحي بإجمالي '+money(tot)+'.\n\nمتأكد؟'))return;
   const btn=document.getElementById('ob-save'); btn.disabled=true; btn.textContent='بيتحفظ…';
   const batch=(crypto&&crypto.randomUUID)?crypto.randomUUID():('b-'+Date.now());
   const sm=document.getElementById('ob-smsg');
   let ok=0,fail=0,totOk=0;
   for(const r of rows){
    try{
     let cid=r.customer_id;
     if(!cid){
      const {data:nc,error:e1}=await sb.from('pest_customers').insert({name:r.name,phone:'',created_by:me.id}).select('id').single();
      if(e1)throw e1; cid=nc.id;
     }
     const {error:e2}=await sb.from('pest_customer_openings').insert({customer_id:cid,amount:r.amount,note:'رصيد افتتاحي 17-12-2026',batch_id:batch,created_by:me.id,created_at:'2026-12-17T12:00:00+02:00'});
     if(e2)throw e2;
     ok++; totOk+=+r.amount||0;
    }catch(e){fail++;}
   }
   try{await auditLog('opening_balance_import',null,{batch:batch,customers:ok,failed:fail,total:totOk,source:'screen'});}catch(e){}
   sm.innerHTML='<div class="msg ok">اترفع '+fmt(ok)+' رصيد بإجمالي '+money(totOk)+(fail?' · فشل '+fmt(fail):'')+'.</div>';
   btn.disabled=false; btn.textContent='تم';
   loadBatches();
  };
 };
 const loadBatches=async()=>{
  const host=document.getElementById('ob-blist'); if(!host)return;
  let rows=[];
  try{const {data}=await sb.from('pest_customer_openings').select('batch_id,amount,created_at,customer_id').order('created_at',{ascending:false});rows=data||[];}catch(e){}
  const agg={};
  rows.forEach(r=>{const k=r.batch_id||'بدون دفعة';const x=agg[k]=agg[k]||{n:0,t:0,d:r.created_at};x.n++;x.t+=+r.amount||0;if(!x.d||String(r.created_at)<String(x.d))x.d=r.created_at;});
  const list=Object.keys(agg);
  const totAll=rows.reduce((t,r)=>t+(+r.amount||0),0);
  host.innerHTML=`<p class="small" style="margin-bottom:8px">${fmt(rows.length)} رصيد · إجمالي ${money(totAll)}</p>`+
   (list.length?list.map(k=>`<div class="prw"><div class="pn">دفعة ${esc(String(k).slice(0,8))} <span class="cph">${fmt(agg[k].n)} عميل</span></div><div class="cph">${money(agg[k].t)} · ${agg[k].d?esc(fmtDate(agg[k].d)):''}</div><button class="back" data-del="${esc(k)}" style="margin-top:6px">إلغاء الدفعة</button></div>`).join(''):'<p class="small">مفيش أرصدة مرفوعة.</p>');
  host.querySelectorAll('[data-del]').forEach(b=>b.onclick=async()=>{
   const k=b.dataset.del;
   if(!confirm('هيتم مسح '+agg[k].n+' رصيد افتتاحي بإجمالي '+money(agg[k].t)+'.\n\nالعميل نفسه مش هيتمسح. متأكد؟'))return;
   b.disabled=true;
   const {error}=await sb.from('pest_customer_openings').delete().eq('batch_id',k);
   if(error){alert('ما اتمسحتش: '+error.message);b.disabled=false;return;}
   try{await auditLog('opening_balance_undo',null,{batch:k,customers:agg[k].n,total:agg[k].t});}catch(e){}
   loadBatches();
  });
 };
 loadBatches();
}

async function ownerCredit(back){ if(!can('customers.view')){permDeny();return;}
 navEnter('ownerCredit',()=>ownerCredit(back));

 const {data:cbAll}=await sb.from('pest_v_customer_balance').select('*').order('balance',{ascending:false});
 const cb=(cbAll||[]).filter(c=>+c.balance>0);
 const creds=(cbAll||[]).filter(c=>+c.balance<0);
 const credSum=creds.reduce((t,c)=>t+ +c.balance,0);
 const tot=(cbAll||[]).reduce((t,c)=>t+ +c.balance,0);
 shell('المالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>مديونية العملاء</h2>
 <div class="stats" style="margin-bottom:12px">
 <div class="stat"><div class="v">${money(tot)}</div><div class="l">إجمالي المديونية</div></div>
 <div class="stat"><div class="v">${(cb||[]).length}</div><div class="l">عميل عليه فلوس</div></div>
 </div>
 ${creds.length?`<p class="small" style="margin:-6px 0 10px">فيه ${fmt(creds.length)} عميل رصيده دائن (ليه عندنا) بإجمالي ${money(Math.abs(credSum))} — متشالين من الإجمالي فوق.</p>`:''}
 <input id="dc-q" placeholder="🔍 ابحث عن عميل بالاسم..." style="margin-bottom:8px">
 <button type="button" class="back" id="dc-all" style="width:100%;margin:0 0 10px">اعرض الكل</button>
 <div id="dc-l"></div>
 </div>`);
 const norm=s=>String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
 const q=document.getElementById('dc-q');
 let ALL=false;
 const draw=()=>{
 const t=norm(q.value.trim());
 const src=ALL?(cbAll||[]):(cb||[]);
 const list=src.filter(c=>!t||norm(c.name).includes(t)||norm(String(c.phone||'')).includes(t));
 const el=document.getElementById('dc-l');
 const tag=c=>{const b=+c.balance||0;return b>0.001?['عليه','#c00']:(b<-0.001?['ليه عندنا','#0a7a4a']:['مسدد','#667']);};
 el.innerHTML=list.length?list.map(c=>{const b=+c.balance||0;const tg=tag(c);
  return `<button class="crow" data-i="${src.indexOf(c)}">
 <span>${esc(c.name)}<div class="cph">${c.phone?'📞 '+esc(c.phone):'بدون موبايل'}${c.area?' · 📍 '+esc(c.area):''}</div></span>
 <span style="text-align:left;white-space:nowrap"><span class="camt" style="color:${tg[1]}">${money(b)}</span><div class="cph" style="color:${tg[1]};font-weight:800">${tg[0]}</div></span></button>`;}).join(''):'<p class="small" style="text-align:center;padding:12px">مفيش عملاء بالحروف دي</p>';
 el.querySelectorAll('.crow').forEach(b=>b.onclick=()=>custDetail(src[+b.dataset.i],back));
 const btn=document.getElementById('dc-all');
 if(btn){btn.textContent=ALL?'اعرض اللي عليهم فلوس بس':('اعرض الكل ('+fmt((cbAll||[]).length)+')');btn.style.background=ALL?'var(--gl)':'';}
 };
 q.oninput=draw; draw();
 const ab=document.getElementById('dc-all');
 if(ab)ab.onclick=()=>{ALL=!ALL;draw();};
 document.getElementById('bk').onclick=navBack;
}

async function custDetail(c,back){
 navEnter('custDetail',()=>custDetail(c, back));
 const [{data:invs},{data:pys},{data:cns},{data:ops}] =await Promise.all([
 sb.from('pest_invoices').select('*,pest_trucks(name)').eq('customer_id',c.customer_id).order('created_at',{ascending:true}),
 sb.from('pest_payments').select('*').eq('customer_id',c.customer_id).eq('canceled',false).order('created_at',{ascending:true}),
 (async()=>{try{return await sb.from('pest_credit_notes').select('*').eq('customer_id',c.customer_id).order('created_at',{ascending:true});}catch(e){return {data:[]};}})(),
 (async()=>{try{return await sb.from('pest_customer_openings').select('amount,created_at,note').eq('customer_id',c.customer_id).order('created_at',{ascending:true});}catch(e){return {data:[]};}})()]);
 const ev=[];
 (invs||[]).filter(i=>i.delivered&&!i.canceled).forEach(i=>ev.push({ts:i.created_at,kind:'inv',ref:i,in:(i.payment_type==='credit'?+i.total:0),out:0,cash:(i.payment_type!=='credit')}));
 (pys||[]).forEach(p=>ev.push({ts:p.created_at,kind:'pay',ref:p,in:0,out:+p.amount}));
 (cns||[]).forEach(n=>ev.push({ts:n.created_at,kind:'cn',ref:n,in:0,out:+n.total}));
 (ops||[]).forEach(o=>ev.push({ts:o.created_at,kind:'open',ref:o,in:+o.amount||0,out:0}));
 ev.sort((a,b)=>new Date(a.ts)-new Date(b.ts));
 let run=0; const lines=ev.map(e=>{run+=e.in-e.out;return {ts:e.ts,kind:e.kind,ref:e.ref,in:e.in,out:e.out,run:run,cash:!!e.cash};});
 const lastBal=lines.length?lines[lines.length-1].run:0;
 const openSum=(ops||[]).reduce((s,o)=>s+(+o.amount||0),0);
 const totalCredit=lines.reduce((s,e)=>s+((e.kind==='inv'||e.kind==='open')?e.in:0),0);
 const totalPaid=lines.reduce((s,e)=>s+((e.kind==='pay'||e.kind==='cn')?e.out:0),0);
 const payPct=totalCredit>0?Math.min(100,Math.round(totalPaid/totalCredit*100)):0;
 const trs=lines.map(e=>{
 if(e.kind==='inv')return `<tr><td>فاتورة #${e.ref.invoice_no}<div class="cph">${PAY[e.ref.pay_method]||'كاش'}${e.cash?' · مدفوعة كاش':' + آجل'}</div></td><td class="small">${cairoDay(new Date(e.ts))}</td><td>${e.cash?'<span class="small">مدفوعة</span>':'<b>'+fmt(e.in)+'</b>'}</td><td style="color:var(--red)"><b>${fmt(e.run)}</b></td></tr>`;
 if(e.kind==='open')return `<tr><td>رصيد افتتاحي<div class="cph">${esc(e.ref.note||'')}</div></td><td class="small">${cairoDay(new Date(e.ts))}</td><td><b>${fmt(e.in)}</b></td><td style="color:var(--red)"><b>${fmt(e.run)}</b></td></tr>`;
 if(e.kind==='pay')return `<tr><td>تحصيل ✔<div class="cph">${PAY[e.ref.method]||'كاش'}</div>${profile.role==='owner'?'<button class="back cp-del" data-dpay="'+esc(e.ref.id)+'" style="font-size:12px;padding:4px 10px;margin-top:6px">حذف الدفعة</button>':''}</td><td class="small">${cairoDay(new Date(e.ts))}</td><td style="color:var(--gd)"><b>− ${fmt(e.out)}</b></td><td style="color:var(--red)"><b>${fmt(e.run)}</b></td></tr>`;
 return `<tr><td>إشعار دائن #${e.ref.credit_no||''}<div class="cph">${esc(e.ref.reason||'')}</div></td><td class="small">${cairoDay(new Date(e.ts))}</td><td style="color:var(--gd)"><b>− ${fmt(e.out)}</b></td><td style="color:var(--red)"><b>${fmt(e.run)}</b></td></tr>`;
 }).join('');
 shell('بطاقة عميل',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>${esc(c.name)}</h2>
 <p class="small" style="margin-bottom:12px">${c.phone?'📞 '+esc(c.phone):'بدون موبايل'}${c.area?' · 📍 '+esc(c.area):''}</p>
 <div class="stats" style="margin-bottom:12px">
 <div class="stat"><div class="v" style="color:var(--red)">${money(lastBal)}</div><div class="l">المتبقي عليه دلوقتي</div></div>
 <div class="stat"><div class="v">${ev.filter(e=>e.kind==='inv').length}</div><div class="l">فاتورة متسلمة</div></div>
 </div>
 <div class="payprog">
  <div class="pbar"><i style="width:${payPct}%"></i></div>
  <div class="cph" style="margin-top:7px">اتحصّل ${money(totalPaid)} من ${money(totalCredit)} — ${payPct}%${lastBal>0.001?' · الباقي '+money(lastBal):' · الحساب مظبوط'}</div>
 </div>
 <button class="big go" id="cpay" style="width:100%;margin-bottom:10px">💰 تسجيل دفعة</button>
 <div id="cpaybox"></div>
 <button class="big go" id="cstmt">🧾 كشف حساب ملف</button>
 <button class="big" id="cinv" style="width:100%;margin-bottom:10px">📁 فواتير العميل</button>
 </div>
 <div class="card"><h2>حد الائتمان</h2>
 <p class="small" style="margin-bottom:8px">لو الفاتورة الآجلة هتخلي اللي عليه أكتر من الحد، البيع بيتوقف. سيب الخانة فاضية يعني مفيش حد.</p>
 <input id="lim-v" type="number" min="0" step="50" inputmode="decimal" placeholder="مثال: 5000">
 <div id="lim-m"></div>
 <button class="big" id="lim-s">احفظ الحد</button>
 </div>
 <div class="card"><h2>كشف الحساب (الأقدم أولاً)</h2>
 ${lines.length?`<table><tr><th>الحركة</th><th>التاريخ</th><th>عليه</th><th>الرصيد</th></tr>`+trs+`</table>`:'<p class="small">مفيش حركة لسه.</p>'}
 </div>`);
 document.getElementById('bk').onclick=()=>ownerCredit(back);
 try{document.getElementById('cinv').onclick=()=>invoicesList({customerId:c.customer_id,customerName:c.name,back:()=>custDetail(c,back)});}catch(e){}
 document.querySelectorAll('[data-dpay]').forEach(__b=>__b.onclick=async()=>{
  const pid=__b.dataset.dpay;
  if(!confirm('هتحذف الدفعة دي نهائي؟\nهتتشال من حساب العميل ومن السجل، ومش هينفع ترجعها.'))return;
  const reason=(prompt('سبب حذف الدفعة:')||'').trim();
  if(!reason){alert('لازم تكتب سبب الحذف.');return;}
  const {error}=await sb.from('pest_payments').delete().eq('id',pid);
  if(error){alert('ما اتحذفتش: '+error.message);return;}
  try{await auditLog('payment_delete',null,{payment:pid,customer:c.customer_id,customer_name:c.name||'',reason:reason,by:(profile.display_name||'')});}catch(e){}
  custDetail(c,back);
 });
 (async()=>{try{const r=await sb.from('pest_customers').select('credit_limit').eq('id',c.customer_id).maybeSingle();if(r.data&&r.data.credit_limit!=null)document.getElementById('lim-v').value=r.data.credit_limit;}catch(e){}})();
 document.getElementById('lim-s').onclick=async()=>{
 const v=document.getElementById('lim-v').value;
 const val=v===''?null:+v;
 const {error}=await sb.from('pest_customers').update({credit_limit:val}).eq('id',c.customer_id);
 document.getElementById('lim-m').innerHTML=error?'<div class="msg err">ما اتحفظش: '+esc(error.message)+'</div>':'<div class="msg ok">اتحفظ ✔ '+(val==null?'مفيش حد ائتمان':'الحد '+money(val))+'</div>';
 };
 document.getElementById('cpay').onclick=()=>{
  const box=document.getElementById('cpaybox');
  box.innerHTML='<div class="paybox"><label>المبلغ</label><input id="cp-a" type="number" min="0" step="0.5" inputmode="decimal" placeholder="المبلغ" value="'+(lastBal>0.001?Math.round(lastBal*100)/100:'')+'">'
   +'<label>الطريقة</label><div class="pays" id="cp-pays"><button class="sel" data-v="cash">💵 كاش</button><button data-v="wallet">📱 محفظة</button><button data-v="instapay">🏦 انستاباي</button></div><div id="cp-m"></div><button class="big go" id="cp-s" style="width:100%">سجل الدفعة</button></div>';
  box.querySelectorAll('#cp-pays button').forEach(x=>x.onclick=()=>{box.querySelectorAll('#cp-pays button').forEach(y=>y.classList.remove('sel'));x.classList.add('sel');});
  document.getElementById('cp-s').onclick=async()=>{
   const amt=+document.getElementById('cp-a').value||0;
   const m=document.getElementById('cp-m');
   if(amt<=0){m.innerHTML='<div class="msg err">اكتب المبلغ.</div>';return;}
   let __ex=0;
   if(amt>lastBal+0.001){
    __ex=Math.round((amt-lastBal)*100)/100;
    if(!confirm('المبلغ '+money(amt)+' أكبر من اللي عليه ('+money(lastBal)+').\nهيتسجل زيادة '+money(__ex)+' على حسابه، ويبقى ليه عندنا '+money(__ex)+'.\n\nمتأكد؟')){m.innerHTML='<div class="msg err">الدفعة ما اتسجلتش — عدّل المبلغ.</div>';return;}
   }
   const btn=document.getElementById('cp-s'); btn.disabled=true; btn.textContent='بيسجل…';
   const {error}=await sb.from('pest_payments').insert({customer_id:c.customer_id,amount:amt,method:box.querySelector('#cp-pays .sel').dataset.v,created_by:me.id,note:__ex>0?'دفعة مقدمة':null});
   if(!error&&__ex>0){try{await auditLog('advance_payment',null,{customer:c.customer_id,customer_name:c.name||'',amount:__ex,balance:lastBal,by:(profile.display_name||'')});}catch(e){}}
   if(error){btn.disabled=false;btn.textContent='سجل الدفعة';m.innerHTML='<div class="msg err">ما اتسجلش: '+esc(error.message)+'</div>';return;}
   try{const to=(await roleUids('owner')).concat(await roleUids('storekeeper'));await notify(to,'payment','دفعة من عميل 💰','من '+c.name+' · '+money(amt)+' · '+(PAY[box.querySelector('#cp-pays .sel').dataset.v]||'كاش')+' · '+(profile.display_name||''),null,null);}catch(e2){}
   custDetail(c,back);
  };
 };
 document.getElementById('cstmt').onclick=async()=>{
 const body=lines.map(e=>{
 const dd=cairoDay(new Date(e.ts));
 if(e.kind==='inv')return `<tr><td>فاتورة #${e.ref.invoice_no}${e.cash?' (كاش)':''}</td><td>${dd}</td><td>${e.cash?'مدفوعة':fmt(e.in)}</td><td>${fmt(e.run)}</td></tr>`;
 if(e.kind==='open')return `<tr><td>رصيد افتتاحي ${esc(e.ref.note||'')}</td><td>${dd}</td><td>${fmt(e.in)}</td><td>${fmt(e.run)}</td></tr>`;
 if(e.kind==='pay')return `<tr><td>${esc(payLine(e.ref))}</td><td>${dd}</td><td>− ${fmt(e.out)}</td><td>${fmt(e.run)}</td></tr>`;
 return `<tr><td>إشعار دائن ${e.ref.credit_no||''}</td><td>${dd}</td><td>− ${fmt(e.out)}</td><td>${fmt(e.run)}</td></tr>`;
 }).join('');
 document.getElementById('print-root').innerHTML=`
 <div class="ph2"><div><div class="cname">${COMPANY}</div><div class="csub">كشف حساب عميل</div></div><div class="invno">${fmtDT(new Date().toISOString())}</div></div>
 <p style="font-size:13px;margin-top:6px">العميل: <b>${esc(c.name)}</b>${c.phone?' · '+esc(c.phone):''}${c.area?' · '+esc(c.area):''}</p>
 <table style="margin-top:10px;width:100%;table-layout:fixed;font-size:11.5px">
 <colgroup><col style="width:44%"><col style="width:20%"><col style="width:18%"><col style="width:18%"></colgroup>
 <tr><th style="text-align:right">الحركة</th><th style="text-align:right">التاريخ</th><th style="text-align:right">عليه</th><th style="text-align:right">الرصيد</th></tr>${body}</table>
 <div class="tot"><span>الرصيد المتبقي</span><span>${money(lastBal)}</span></div>
 <div class="foot">كشف حساب حتى ${fmtDT(new Date().toISOString())} — ${COMPANY}</div>`;
 sharePrintRoot('كشف-حساب.pdf','كشف حساب');
 };
}

async function ownerReport(back){
 navEnter('ownerReport',()=>ownerReport(back));
 shell('المالك',`<button class="back" id="bk">→ رجوع</button>
 <div class="card"><h2>تقرير يوم</h2>
 <label>اليوم</label>${dateField('r-d',cairoDay(new Date()),null,false)}
 <button class="big go" id="r-g" style="margin-top:12px">عرض</button>
 <div id="r-o" style="margin-top:12px"></div>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 document.getElementById('r-g').onclick=async()=>{
 const d=document.getElementById('r-d').value;
 const {data:ds}=await sb.from('pest_v_daily_sales').select('*').eq('day',d);
 const {data:invs}=await sb.from('pest_invoices').select('*, pest_customers(name), pest_trucks(name)').order('created_at',{ascending:false}).limit(300);
 const list=(invs||[]).filter(i=>cairoDay(new Date(i.created_at))===d);
 document.getElementById('r-o').innerHTML=(ds&&ds.length?`<table><tr><th>العربية</th><th>فواتير</th><th>المحصل</th><th>الباقي آجل</th><th>الإجمالي</th></tr>`+ds.map(r=>`<tr><td>${esc(r.truck_name)}</td><td>${r.invoices}</td><td>${fmt(r.cash_total)}</td><td>${fmt(r.credit_total)}</td><td><b>${fmt(r.total)}</b></td></tr>`).join('')+`</table>`:'<p class="small">مفيش مبيعات في اليوم ده.</p>')
 +(list.length?`<h2 style="margin-top:14px">الفواتير</h2><table><tr><th>رقم</th><th>العميل</th><th>العربية</th><th>القيمة</th></tr>`+list.map(i=>`<tr><td>${i.invoice_no}</td><td>${esc(i.pest_customers.name)}</td><td>${esc(i.pest_trucks.name)}</td><td>${fmt(i.total)}</td></tr>`).join('')+`</table>`:'');
 };
}

/* ---------------- BOOT ---------------- */
async function boot(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session){loginPick();return;}
 const {data:p}=await sb.from('pest_profiles').select('*').eq('user_id',session.user.id).single();
 if(!p){await sb.auth.signOut();loginPick();return;}
 me=session.user; profile=p;
 await loadMyPerms();
 await reloadRefs();
 if(p.role==='sales')saleNew(salesHome);
 else if(p.role==='storekeeper')storeHome();
 else ownerHome();
}
boot();
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload();}});window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').then(r=>r.update()).catch(()=>{});});}

/* ---- منع ظهور رموز الإيموجي كنصوص (بتطلع مربعات على أجهزة كتير) ---- */
(function(){
 const EMO=/[\u{1F000}-\u{1FAFF}\u{2300}-\u{23FF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{2122}\u{2139}]/gu;
 const ATTRS=['placeholder','title','alt','aria-label'];
 const clean=function(v){return v.replace(EMO,'').replace(/[ \t]{2,}/g,' ').replace(/^[ \t]+|[ \t]+$/g,'');};
 function walk(n){
  if(!n) return;
  if(n.nodeType===3){const v=n.nodeValue; if(v&&v.search(EMO)>-1)n.nodeValue=clean(v); return;}
  if(n.nodeType!==1) return;
  const tn=(n.tagName||'').toLowerCase(); if(tn==='svg'||tn==='script'||tn==='style') return;
  for(let i=0;i<ATTRS.length;i++){const a=ATTRS[i],x=n.getAttribute&&n.getAttribute(a); if(x&&x.search(EMO)>-1)n.setAttribute(a,clean(x));}
  for(let c=n.firstChild;c;c=c.nextSibling) walk(c);
 }
 let busy=false,queued=false;
 function sweep(t){ if(busy){queued=true;return;} busy=true; try{walk(t||document.body);}catch(e){} busy=false; if(queued){queued=false;setTimeout(function(){sweep(document.body);},0);} }
 window.__noemoji=function(){sweep(document.body);};
 const mo=new MutationObserver(function(ms){ if(busy)return; for(let i=0;i<ms.length;i++){const m=ms[i];
   if(m.type==='childList'){for(let j=0;j<m.addedNodes.length;j++){const n=m.addedNodes[j]; if(n.nodeType===1||n.nodeType===3)sweep(n.nodeType===1?n:(n.parentNode||document.body));}}
   else if(m.type==='characterData'){sweep(m.target.parentNode||document.body);}
   else {sweep(m.target);} } });
 function start(){ if(!document.body){setTimeout(start,40);return;} sweep(document.body); mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS}); }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();

/* ============ import products from a file (xlsx / csv) ============ */
function bi2InflateRaw(u8){
 const ds=new DecompressionStream('deflate-raw');
 const stream=new Blob([u8]).stream().pipeThrough(ds);
 return new Response(stream).arrayBuffer().then(b=>new Uint8Array(b));
}
async function bi2Unzip(buf){
 const dv=new DataView(buf.buffer,buf.byteOffset,buf.byteLength);
 let eocd=-1;
 const stop=Math.max(0,buf.length-66000);
 for(let i=buf.length-22;i>=stop;i--){ if(dv.getUint32(i,true)===0x06054b50){eocd=i;break;} }
 if(eocd<0)throw new Error('الملف مش إكسيل صالح.');
 const count=dv.getUint16(eocd+10,true);
 let off=dv.getUint32(eocd+16,true);
 const out={};
 for(let i=0;i<count;i++){
  if(dv.getUint32(off,true)!==0x02014b50)break;
  const method=dv.getUint16(off+10,true);
  const compSize=dv.getUint32(off+20,true);
  const nameLen=dv.getUint16(off+28,true);
  const extraLen=dv.getUint16(off+30,true);
  const cmtLen=dv.getUint16(off+32,true);
  const lho=dv.getUint32(off+42,true);
  const name=new TextDecoder().decode(buf.subarray(off+46,off+46+nameLen));
  const lnameLen=dv.getUint16(lho+26,true), lextraLen=dv.getUint16(lho+28,true);
  const dataStart=lho+30+lnameLen+lextraLen;
  const raw=buf.subarray(dataStart,dataStart+compSize);
  try{ out[name]= method===0? raw : await bi2InflateRaw(raw); }catch(e){}
  off+=46+nameLen+extraLen+cmtLen;
 }
 return out;
}
function bi2ColIdx(ref){
 const m=String(ref||'').match(/^([A-Z]+)/); if(!m)return 0;
 let n=0; for(const ch of m[1]) n=n*26+(ch.charCodeAt(0)-64);
 return n-1;
}
async function bi2ReadXlsx(file){
 const buf=new Uint8Array(await file.arrayBuffer());
 const z=await bi2Unzip(buf);
 const dec=new TextDecoder();
 const sharedName=Object.keys(z).find(k=>k==='xl/sharedStrings.xml');
 let shared=[];
 if(sharedName){
  const doc=new DOMParser().parseFromString(dec.decode(z[sharedName]),'application/xml');
  shared=Array.from(doc.getElementsByTagName('si')).map(si=>Array.from(si.getElementsByTagName('t')).map(t=>t.textContent).join(''));
 }
 const sheetName=Object.keys(z).filter(k=>/^xl\/worksheets\/sheet\d+\.xml$/.test(k)).sort()[0];
 if(!sheetName)throw new Error('مفيش شيت في الملف.');
 const doc=new DOMParser().parseFromString(dec.decode(z[sheetName]),'application/xml');
 const rows=[];
 Array.from(doc.getElementsByTagName('row')).forEach(r=>{
  const cells=[];
  Array.from(r.getElementsByTagName('c')).forEach(c=>{
   const idx=bi2ColIdx(c.getAttribute('r'));
   const t=c.getAttribute('t');
   let v='';
   if(t==='s'){const vv=c.getElementsByTagName('v')[0];v=vv?(shared[+vv.textContent]||''):'';}
   else if(t==='inlineStr'){v=Array.from(c.getElementsByTagName('t')).map(x=>x.textContent).join('');}
   else {const vv=c.getElementsByTagName('v')[0];v=vv?vv.textContent:'';}
   cells[idx]=v;
  });
  rows.push(cells);
 });
 return rows;
}
function bi2ParseCsv(text){
 const t=String(text||'').replace(/\r/g,'');
 const lines=t.split('\n').filter(l=>l.trim()!=='');
 if(!lines.length)return [];
 const delim=(lines[0].match(/\t/g)||[]).length>0?'\t':((lines[0].match(/;/g)||[]).length>(lines[0].match(/,/g)||[]).length?';':',');
 return lines.map(l=>l.split(delim).map(c=>c.trim().replace(/^"|"$/g,'')));
}
function bi2Norm(s){return String(s||'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'').replace(/\s+/g,' ').trim().toLowerCase();}
function bi2Num(v){const s=String(v==null?'':v).replace(/[^\d.\-]/g,'');const n=parseFloat(s);return isNaN(n)?null:n;}

function imCardFromText(t){
 const n=bi2Norm(t);
 if(!n)return null;
 if(n.includes('مخصب')||n.includes('سماد')||n.includes('اسمده')||n.includes('fertil'))return 'fertilizer';
 if(n.includes('مبيد')||n.includes('pestic'))return 'pesticide';
 return null;
}

function bi2GuessMap(rows){
 const keys={
  name:['اسم الصنف','اسم المنتج','الصنف','اسم','المنتج','product','name','item'],
  unit:['الوحدة','وحدة','unit'],
  buy:['سعر الشراء','شراء','التكلفة','buy','cost','purchase'],
  sell:['سعر البيع','سعر البيع (ج.م)','بيع','sell','price'],
  qty:['الكمية','الرصيد','الاجمالي بالعبوة','الكمية بالعبوة','qty','quantity','stock'],
  card:['الكارت','كارت','القسم','التصنيف','النوع','card','category','group','section']
 };
 const map={name:-1,unit:-1,buy:-1,sell:-1,qty:-1,card:-1};
 let headerRow=-1;
 for(let i=0;i<Math.min(rows.length,12);i++){
  const r=rows[i]||[];
  const cells=r.map(c=>bi2Norm(c));
  let hits=0;
  for(const k in keys){
   const idx=cells.findIndex(c=>c&&keys[k].some(w=>c.includes(bi2Norm(w))));
   if(idx>-1&&map[k]===-1){map[k]=idx;hits++;}
  }
  if(map.name>-1&&hits>=2){headerRow=i;break;}
 }
 if(headerRow<0){ // positional fallback
  map.name=0;map.unit=1;map.buy=2;map.sell=3;map.qty=4;
  return {map,headerRow:-1};
 }
 return {map,headerRow};
}

async function importProducts(back){
 navEnter('importProducts',()=>importProducts(back));
 if(!can('products.manage')){permDeny('الشاشة دي للمالك ومشرف المخزن.');return;}
 shell('استيراد أصناف',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <h2>📥 استيراد أصناف من ملف</h2>
  <p class="small">ارفع ملف إكسيل (xlsx) أو CSV فيه أصنافك. هتشوف معاينة الأول: كام صف اتقرا، كام هيتضاف، كام موجود بالفعل، وكام ناقص فيه اسم — وتقدر تستبعد أي صف قبل الحفظ. مفيش حاجة بتتحفظ غير لما تدوس تأكيد.</p>
  <label style="margin-top:10px">الكارت لكل الصفوف</label>
  <div class="tabs" id="im-card" style="margin-bottom:10px"><button type="button" class="tab sel" data-c="pesticide">مبيدات</button><button type="button" class="tab" data-c="fertilizer">مخصبات</button></div>
  <p class="small" style="margin-top:-4px">لو الملف فيه عمود كارت/قسم، النظام بياخد كارت كل صف من الملف، والاختيار ده يبقى للصفوف اللي ملهاش كارت.</p>
  <input id="im-file" type="file" accept=".xlsx,.csv,.txt,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv">
  <div id="im-msg"></div>
 </div>
 <div id="im-map"></div>
 <div id="im-prev"></div>`);
 document.getElementById('bk').onclick=navBack;
 let IM_CARD='pesticide';
 document.querySelectorAll('#im-card .tab').forEach(b=>b.onclick=()=>{IM_CARD=b.dataset.c;document.querySelectorAll('#im-card .tab').forEach(x=>x.classList.toggle('sel',x===b));window.__IM_CARD=IM_CARD;if(window.__IM)imPreview();});
 window.__IM_CARD='pesticide';
 document.getElementById('im-file').onchange=async e=>{
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const msg=document.getElementById('im-msg');
  msg.innerHTML='<div class="msg ok">بيقرا الملف…</div>';
  document.getElementById('im-prev').innerHTML='';document.getElementById('im-map').innerHTML='';
  try{
   let rows=[];
   const nm=f.name.toLowerCase();
   if(nm.endsWith('.xlsx')) rows=await bi2ReadXlsx(f);
   else if(nm.endsWith('.csv')||nm.endsWith('.txt')) rows=bi2ParseCsv(await f.text());
   else if(nm.endsWith('.xls')){msg.innerHTML='<div class="msg err">ملفات xls القديمة مش مدعومة — افتحها في إكسيل واحفظها xlsx أو CSV.</div>';return;}
   else if(nm.endsWith('.pdf')){msg.innerHTML='<div class="msg err">ملفات PDF محتاجة قراءة نص متقدمة. حوّل الشيت لـ xlsx أو CSV دلوقتي.</div>';return;}
   else {msg.innerHTML='<div class="msg err">نوع الملف مش مفهوم. استخدم xlsx أو csv.</div>';return;}
   rows=rows.filter(r=>r&&r.some(c=>String(c||'').trim()!==''));
   if(!rows.length){msg.innerHTML='<div class="msg err">الملف فاضي أو مفيش صفوف مفهومة.</div>';return;}
   window.__IM={file:f.name,rows};
   msg.innerHTML=`<div class="msg ok">اتقرأ ${rows.length} صف من «${esc(f.name)}».</div>`;
   imRenderMap();
  }catch(err){msg.innerHTML='<div class="msg err">مش قادر أقرا الملف: '+esc(err.message||String(err))+'</div>';}
 };
}

function imRenderMap(){
 const st=window.__IM;if(!st)return;
 const {rows}=st;
 const {map,headerRow}=bi2GuessMap(rows);
 st.map=map;st.headerRow=headerRow;
 const opt=(sel,label)=>({v:sel,label});
 const colOpts=(cur)=>{
  const max=Math.max(...rows.slice(0,20).map(r=>r.length),0);
  let h=['<option value="-1">— مش موجود —</option>'];
  for(let i=0;i<max;i++){
   const head=headerRow>=0?(rows[headerRow][i]||''):('عمود '+(i+1));
   h.push(`<option value="${i}" ${cur===i?'selected':''}>${esc(String(head).slice(0,28)||('عمود '+(i+1)))}</option>`);
  }
  return h.join('');
 };
 document.getElementById('im-map').innerHTML=`<div class="card">
  <h2>خريطة الأعمدة</h2>
  <p class="small">${headerRow>=0?('صف العناوين اتلقى في السطر '+(headerRow+1)+'.'):'مفيش صف عناوين واضح — ظبط الأعمدة بإيدك.'}</p>
  <div class="imcols">
   <div><label>اسم الصنف</label><select id="im-c-name">${colOpts(map.name)}</select></div>
   <div><label>الوحدة</label><select id="im-c-unit">${colOpts(map.unit)}</select></div>
   <div><label>سعر الشراء</label><select id="im-c-buy">${colOpts(map.buy)}</select></div>
   <div><label>سعر البيع</label><select id="im-c-sell">${colOpts(map.sell)}</select></div>
   <div><label>الكمية</label><select id="im-c-qty">${colOpts(map.qty)}</select></div>
   <div><label>الكارت / القسم</label><select id="im-c-card">${colOpts(map.card)}</select></div>
  </div>
  <button class="big go" id="im-go" style="width:100%;justify-content:center;margin-top:10px">اعمل المعاينة</button>
 </div>`;
 document.getElementById('im-go').onclick=()=>{
  st.map={name:+document.getElementById('im-c-name').value,unit:+document.getElementById('im-c-unit').value,buy:+document.getElementById('im-c-buy').value,sell:+document.getElementById('im-c-sell').value,qty:+document.getElementById('im-c-qty').value,card:+document.getElementById('im-c-card').value};
  imPreview();
 };
 imPreview();
}

async function imPreview(){
 const st=window.__IM;if(!st)return;
 const {rows,map}=st;
 const host=document.getElementById('im-prev');
 host.innerHTML='<div class="card"><p class="small">بيحسب…</p></div>';
 const {data:prods}=await sb.from('pest_products').select('id,name,unit,price,card');
 const byN={};(prods||[]).forEach(p=>{byN[bi2Norm(p.name)]=p;});
 const seen={};
 const start=map.name>=0?(st.headerRow>=0?st.headerRow+1:0):0;
 const items=[];
 for(let i=start;i<rows.length;i++){
  const r=rows[i]||[];
  const name=String(r[map.name]||'').trim();
  if(!name)continue;
  const unit=map.unit>=0?String(r[map.unit]||'').trim():'';
  const buy=map.buy>=0?bi2Num(r[map.buy]):null;
  const sell=map.sell>=0?bi2Num(r[map.sell]):null;
  const qty=map.qty>=0?bi2Num(r[map.qty]):null;
  const cardRaw=map.card>=0?String(r[map.card]||'').trim():'';
  const cardRow=imCardFromText(cardRaw);
  const card=cardRow||window.__IM_CARD||'pesticide';
  const key=bi2Norm(name);
  const ex=byN[key];
  let state='new';
  if(ex)state='dup';
  if(seen[key]&&!ex)state='repeat';
  seen[key]=1;
  items.push({row:i+1,name,unit,buy,sell,qty,card,cardRow,cardRaw,state,pid:ex?ex.id:null,pname:ex?ex.name:null,skip:false,upd:false});
 }
 st.items=items;
 const nNew=items.filter(x=>x.state==='new').length;
 const nDup=items.filter(x=>x.state==='dup').length;
 const nRep=items.filter(x=>x.state==='repeat').length;
 const stLabel=s=>s==='new'?'<span class="imb new">جديد</span>':(s==='dup'?'<span class="imb dup">موجود بالفعل</span>':'<span class="imb rep">مكرر في الملف</span>');
 const nPes=items.filter(x=>x.card==='pesticide').length,nFer=items.filter(x=>x.card==='fertilizer').length;
 const cardSel=(x,ix)=>`<select class="imcard" data-i="${ix}"><option value="pesticide" ${x.card==='pesticide'?'selected':''}>مبيدات</option><option value="fertilizer" ${x.card==='fertilizer'?'selected':''}>مخصبات</option></select>`;
 host.innerHTML=`<div class="card">
  <h2>معاينة قبل الحفظ</h2>
  <div class="stats stats4" style="margin-bottom:10px">
   <div class="stat"><div class="v">${items.length}</div><div class="l">صفوف فيها اسم</div></div>
   <div class="stat"><div class="v">${nNew}</div><div class="l">هيتضاف جديد</div></div>
   <div class="stat"><div class="v">${nDup}</div><div class="l">موجود بالفعل</div></div>
   <div class="stat"><div class="v">${nRep}</div><div class="l">مكرر في الملف</div></div>
  </div>
  <div class="stats" style="margin-bottom:10px">
   <div class="stat"><div class="v">${nPes}</div><div class="l">صفوف على كارت مبيدات</div></div>
   <div class="stat"><div class="v">${nFer}</div><div class="l">صفوف على كارت مخصبات</div></div>
  </div>
  <p class="small">علّم «تحديث» لو عايز يعدّل سعر/وحدة صنف موجود بالفعل. اللي مش متعلّم هيتخطى.</p>
  <div class="imlist">${items.map((x,ix)=>`<div class="imrow ${x.skip?'off':''}" data-i="${ix}">
   <div class="imtop"><label class="imchk"><input type="checkbox" class="imskip" data-i="${ix}" ${x.skip?'checked':''}></label><b>${esc(x.name)}</b>${stLabel(x.state)}</div>
   <div class="cph">${x.unit?esc(x.unit)+' · ':''}شراء ${x.buy==null?'—':fmt(x.buy)} · بيع ${x.sell==null?'—':fmt(x.sell)} · كمية ${x.qty==null?'—':fmt(x.qty)} · سطر ${x.row}</div>
   <div class="imcardrow"><span class="cph">الكارت:</span>${cardSel(x,ix)}${x.cardRaw&&!x.cardRow?` <span class="cph">(«${esc(x.cardRaw)}» مش مفهوم — استخدم الاختيار العام)</span>`:''}</div>
   ${x.state==='dup'?`<label class="imupd"><input type="checkbox" class="imupdbox" data-i="${ix}" ${x.upd?'checked':''}> حدّث بيانات الصنف الموجود</label>`:''}
  </div>`).join('')}</div>
  <div id="im-res"></div>
  <button class="big go" id="im-save" style="width:100%;justify-content:center;margin-top:10px">أكد الحفظ</button>
 </div>`;
 host.querySelectorAll('.imskip').forEach(c=>c.onchange=()=>{const i=+c.dataset.i;items[i].skip=c.checked;host.querySelector('.imrow[data-i="'+i+'"]').classList.toggle('off',c.checked);});
 host.querySelectorAll('.imupdbox').forEach(c=>c.onchange=()=>{items[+c.dataset.i].upd=c.checked;});
 host.querySelectorAll('.imcard').forEach(sel=>sel.onchange=()=>{items[+sel.dataset.i].card=sel.value;});
 document.getElementById('im-save').onclick=()=>imSave();
}

async function imSave(){
 const st=window.__IM;if(!st)return;
 const btn=document.getElementById('im-save'),res=document.getElementById('im-res');
 btn.disabled=true;btn.textContent='بيحفظ…';
 const items=st.items||[];
 const todo=items.filter(x=>!x.skip&&(x.state==='new'||(x.state==='dup'&&x.upd)));
 const rep={added:0,updated:0,skipped:items.filter(x=>x.skip||(x.state!=='new'&&!x.upd)).length,failed:[],byCard:{pesticide:0,fertilizer:0}};
 const CH=25;
 for(let i=0;i<todo.length;i+=CH){
  const chunk=todo.slice(i,i+CH);
  const news=chunk.filter(x=>x.state==='new');
  if(news.length){
   const payload=news.map(x=>({name:x.name,unit:x.unit||'عبوة',price:x.sell==null?0:+x.sell,active:true,card:(x.card||window.__IM_CARD||'pesticide'),price_manual:x.sell!=null}));
   const {data,error}=await sb.from('pest_products').insert(payload).select('id,name');
   if(error){news.forEach(x=>rep.failed.push({name:x.name,why:error.message}));}
   else{
    rep.added+=data.length;
    news.forEach(x=>{const k=x.card||'pesticide';if(rep.byCard[k]!=null)rep.byCard[k]++;});
    const idByName={};data.forEach(d=>{idByName[bi2Norm(d.name)]=d.id;});
    const costs=[];news.forEach(x=>{const id=idByName[bi2Norm(x.name)];if(id&&x.buy!=null)costs.push({product_id:id,buy_price:+x.buy,updated_at:new Date().toISOString()});});
    if(costs.length){try{await sb.from('pest_product_costs').upsert(costs,{onConflict:'product_id'});}catch(e){}}
   }
  }
  const ups=chunk.filter(x=>x.state==='dup'&&x.upd);
  for(const x of ups){
   try{
    const patch={};
    if(x.unit)patch.unit=x.unit;
    if(x.card)patch.card=x.card;
    if(x.sell!=null){patch.price=+x.sell;patch.price_manual=true;patch.price_changed_at=new Date().toISOString();}
    if(Object.keys(patch).length){const {error}=await sb.from('pest_products').update(patch).eq('id',x.pid);if(error)throw new Error(error.message);}
    if(x.buy!=null){const {error}=await sb.from('pest_product_costs').upsert({product_id:x.pid,buy_price:+x.buy,updated_at:new Date().toISOString()},{onConflict:'product_id'});if(error)throw new Error(error.message);}
    rep.updated++;
   }catch(e){rep.failed.push({name:x.name,why:e.message||'خطأ'});}
  }
  btn.textContent='بيحفظ… ('+Math.min(i+CH,todo.length)+'/'+todo.length+')';
 }
 try{await sb.from('pest_audit_log').insert({action:'products_import',actor:me.id,actor_name:(profile&&profile.display_name)||'',details:{file:st.file,added:rep.added,updated:rep.updated,skipped:rep.skipped,failed:rep.failed.length,pesticide:rep.byCard.pesticide,fertilizer:rep.byCard.fertilizer}});}catch(e){}
 await reloadRefs();
 btn.disabled=false;btn.textContent='أكد الحفظ';
 res.innerHTML=`<div class="msg ok" style="margin-top:10px;line-height:1.9">
  <b>خلص الحفظ.</b><br>
  اتضاف: <b>${rep.added}</b> · اتعدل: <b>${rep.updated}</b> · اتخطى: <b>${rep.skipped}</b> · فشل: <b>${rep.failed.length}</b><br>
  على كارت مبيدات: <b>${rep.byCard.pesticide}</b> · على كارت مخصبات: <b>${rep.byCard.fertilizer}</b>
  ${rep.failed.length?`<div style="margin-top:6px">${rep.failed.slice(0,20).map(f=>'• '+esc(f.name)+' — '+esc(f.why)).join('<br>')}</div>`:''}
 </div>`;
}

/* ---------------- v221: شاشة الفواتير المستقلة ---------------- */
(function(){
const INV_PAGE=30;
let __custCache=null,__custAt=0;
function normT(s){return String(s||'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652\u0640]/g,'').replace(/\s+/g,' ').trim().toLowerCase();}
async function invCustList(){
 if(__custCache&&Date.now()-__custAt<300000)return __custCache;
 try{const {data}=await sb.from('pest_customers').select('id,name');__custCache=data||[];__custAt=Date.now();}catch(e){__custCache=__custCache||[];}
 return __custCache;
}
function invDayRange(kind,day){
 const t=new Date(); const d0=cairoDay(t);
 if(kind==='day'&&day)return {from:day,to:day};
 if(kind==='week'){const back=(t.getDay()+1)%7;const s=new Date(t.getTime()-back*864e5);return {from:cairoDay(s),to:d0};}
 if(kind==='month'){const s=new Date(t.getFullYear(),t.getMonth(),1);return {from:cairoDay(s),to:d0};}
 if(kind==='today')return {from:d0,to:d0};
 return null;
}
async function invFull(id){
 const {data:inv}=await sb.from('pest_invoices').select('*, pest_customers(name,phone,area), pest_trucks(name)').eq('id',id).single();
 const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').eq('invoice_id',id);
 return {inv:inv,its:its||[]};
}
async function invoicesList(opts){
 opts=opts||{};
 if(!can('invoices.view')){permDeny();return;}
 navEnter('invoicesList',()=>invoicesList(opts));
 const st={q:'',kind:opts.customerId?'all':'all',day:'',cust:opts.customerId||null,off:0,busy:false,done:false,last:0};
 const back=opts.back||null;
 const title=opts.customerName?('فواتير '+opts.customerName):'الفواتير';
 shell(title,`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <input id="inv-q" type="search" autocomplete="off" placeholder="ابحث باسم العميل أو رقم الفاتورة..." style="width:100%;padding:11px 12px;border-radius:12px;border:1.5px solid var(--line);font-family:inherit;font-size:15px;margin-bottom:10px">
  <div id="inv-f" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
   <button class="ivf on" data-k="all" style="padding:8px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">الكل</button>
   <button class="ivf" data-k="today" style="padding:8px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">النهاردة</button>
   <button class="ivf" data-k="week" style="padding:8px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">الأسبوع</button>
   <button class="ivf" data-k="month" style="padding:8px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">الشهر</button>
   <button id="inv-dbtn" style="padding:8px 12px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">📅 تاريخ</button>
   <input id="inv-d" type="date" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">
  </div>
  ${profile.role==='owner'?'<button id="inv-zip" style="width:100%;padding:11px;border-radius:12px;border:1.5px solid var(--g);background:var(--gl);color:var(--gd);font-family:inherit;font-size:14px;font-weight:800;margin-bottom:10px">🗄️ حفظ الكل (أرشيف ZIP)</button>':''}
  <div id="inv-c" class="cph" style="margin-bottom:6px"></div>
  <div id="inv-l"></div>
  <div id="inv-more" style="margin-top:10px"></div>
 </div>`);
 const $=id=>document.getElementById(id);
 const paintFilters=()=>{document.querySelectorAll('.ivf').forEach(b=>{const on=b.dataset.k===st.kind;b.classList.toggle('on',on);b.style.background=on?'var(--g)':'var(--card)';b.style.color=on?'#fff':'inherit';b.style.fontWeight=on?'800':'400';});};
 paintFilters();

 async function load(more){
  if(st.busy)return; st.busy=true;
  const L=$('inv-l'), MB=$('inv-more'), C=$('inv-c');
  if(!more){st.off=0;st.done=false;if(L)L.innerHTML='<p class="small" style="text-align:center;padding:14px">بيحمّل…</p>';}
  let qy=sb.from('pest_invoices').select('id,invoice_no,customer_id,total,paid_amount,payment_type,pay_method,created_at,truck_id,delivered,canceled,pest_customers(name,phone),pest_trucks(name)').order('created_at',{ascending:false});
  if(profile.role==='sales'&&profile.truck_id)qy=qy.eq('truck_id',profile.truck_id);
  if(st.cust)qy=qy.eq('customer_id',st.cust);
  const rg=invDayRange(st.kind,st.day);
  if(rg)qy=qy.gte('created_at',rg.from+'T00:00:00+02:00').lte('created_at',rg.to+'T23:59:59+02:00');
  const q=st.q.trim();
  if(q){
   const parts=[];
   if(/^[0-9]+$/.test(q))parts.push('invoice_no.eq.'+Number(q));
   const ids=(await invCustList()).filter(c=>normT(c.name).indexOf(normT(q))>=0).map(c=>c.id).slice(0,80);
   if(ids.length)parts.push('customer_id.in.('+ids.join(',')+')');
   if(!parts.length){st.busy=false;if(L)L.innerHTML='<p class="small" style="text-align:center;padding:16px">مفيش نتائج للبحث ده.</p>';if(MB)MB.innerHTML='';if(C)C.textContent='';return;}
   qy=qy.or(parts.join(','));
  }
  const {data,error}=await qy.range(st.off,st.off+INV_PAGE-1);
  st.busy=false;
  if(error){if(L)L.innerHTML='<div class="msg err">الفواتير ما نزلتش: '+esc(error.message)+'</div>';return;}
  const rows=data||[];
  st.off+=rows.length;
  st.done=rows.length<INV_PAGE;
  if(!more&&C)C.textContent=rows.length?(rows.length+' فاتورة'+(st.done?'':' · في المزيد تحت')):'';
  const html=rows.map(i=>{
   const pd=i.payment_type==='cash'?+i.total:+(i.paid_amount||0);
   const rm=+i.total-pd;
   const nm=esc((i.pest_customers&&i.pest_customers.name)||'');
   return `<div class="card" style="padding:10px;margin:8px 0;border:1.5px solid ${i.canceled?'var(--redInk)':'var(--line)'}">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
     <div><b style="font-size:15px">فاتورة #${i.invoice_no}</b>${i.canceled?' <span style="background:var(--redInk);color:#fff;border-radius:8px;padding:2px 7px;font-size:11.5px;font-weight:800">ملغية</span>':(i.delivered?'':' <span style="background:var(--accBg);color:var(--accInk);border-radius:8px;padding:2px 7px;font-size:11.5px;font-weight:800">مستنية تسليم</span>')}
      <div class="small" style="margin-top:3px">${nm}</div>
      <div class="cph">${cairoDay(new Date(i.created_at))}${profile.role!=='sales'?' · '+esc((i.pest_trucks&&i.pest_trucks.name)||''):''}</div>
     </div>
     <div style="text-align:left;white-space:nowrap"><b style="font-size:15px">${money(i.total)}</b>
      <div class="cph">مدفوع ${fmt(pd)}</div>
      <div class="cph" style="color:${rm>0.001?'var(--redInk)':'var(--gd)'};font-weight:700">${rm>0.001?('باقي '+fmt(rm)):'خالص ✔'}</div>
     </div>
    </div>
    <div style="display:flex;gap:6px;margin-top:9px">
     <button class="ivpdf" data-id="${i.id}" style="flex:1;padding:10px;border-radius:11px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px;font-weight:700">${PDF_SVG} PDF</button>
     <button class="ivpng" data-id="${i.id}" style="flex:1;padding:10px;border-radius:11px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px;font-weight:700">🖼️ صورة</button>
     <button class="ivopn" data-id="${i.id}" style="flex:1.2;padding:10px;border-radius:11px;border:0;background:var(--g);color:#fff;font-family:inherit;font-size:13.5px;font-weight:800">فتح</button>
    </div>
   </div>`;}).join('');
  if(!more&&L)L.innerHTML=html||'<p class="small" style="text-align:center;padding:16px">مفيش فواتير في الفلتر ده.</p>';
  else if(L&&html)L.insertAdjacentHTML('beforeend',html);
  if(MB)MB.innerHTML=st.done?'':'<button id="inv-mb" style="width:100%;padding:12px;border-radius:12px;border:1.5px dashed var(--line);background:var(--card);font-family:inherit;font-size:14px;font-weight:700">شوف اللي قبل كده</button>';
  if(MB&&!st.done){const mb=$('inv-mb');if(mb)mb.onclick=()=>load(true);}
  document.querySelectorAll('.ivpdf').forEach(b=>{if(b.__w)return;b.__w=1;b.onclick=async()=>{b.disabled=true;const o=await invFull(b.dataset.id);b.disabled=false;if(!o.inv){alert('الفاتورة ما نزلتش.');return;}shareInvoice(o.inv,o.its);};});
  document.querySelectorAll('.ivpng').forEach(b=>{if(b.__w)return;b.__w=1;b.onclick=async()=>{b.disabled=true;const o=await invFull(b.dataset.id);b.disabled=false;if(!o.inv){alert('الفاتورة ما نزلتش.');return;}shareInvoiceImg(o.inv,o.its);};});
  document.querySelectorAll('.ivopn').forEach(b=>{if(b.__w)return;b.__w=1;b.onclick=()=>invoiceDetail(b.dataset.id,()=>invoicesList(opts));});
 }
 $('bk').onclick=()=>{if(back)back();else if(opts.customerId&&window.custDetailBack)opts.customerId=opts.customerId;navBack();};
 let __t=null;
 $('inv-q').oninput=e=>{st.q=e.target.value;clearTimeout(__t);__t=setTimeout(()=>load(false),350);};
 document.querySelectorAll('.ivf').forEach(b=>b.onclick=()=>{st.kind=b.dataset.k;st.day='';$('inv-d').value='';$('inv-dbtn').textContent='📅 تاريخ';$('inv-dbtn').style.background='var(--card)';$('inv-dbtn').style.color='inherit';paintFilters();load(false);});
 const __zb=$('inv-zip'); if(__zb)__zb.onclick=()=>window.archiveAll&&window.archiveAll();
 $('inv-dbtn').onclick=()=>{const d=$('inv-d');if(d.showPicker){try{d.showPicker();return;}catch(e){}}d.click();};
 $('inv-d').onchange=e=>{if(e.target.value){st.kind='day';st.day=e.target.value;const lb=new Intl.DateTimeFormat('ar-EG',{timeZone:'Africa/Cairo',day:'numeric',month:'long',year:'numeric',numberingSystem:'latn'}).format(new Date(e.target.value+'T12:00:00Z'));$('inv-dbtn').textContent='📅 '+lb;$('inv-dbtn').style.background='var(--g)';$('inv-dbtn').style.color='#fff';paintFilters();load(false);}};
 load(false);
}
window.invoicesList=invoicesList;
const _dt=defaultTabs;
defaultTabs=function(){
 const t=_dt();
 const i=t.findIndex(x=>String(x.label||'').trim()==='خروج');
 const tab={ic:'🧾',label:'الفواتير',fn:()=>invoicesList({})};
 if(!t.some(x=>String(x.label||'').trim()==='الفواتير')){ if(i<0)t.push(tab); else t.splice(i,0,tab); }
 return t;
};
})();

/* ---------------- v224: حفظ الكل (أرشيف ZIP) ---------------- */
(function(){
let AZ={run:false,cancel:false};
function crc32(u8){
 if(!crc32.t){const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}crc32.t=t;}
 const t=crc32.t;let c=0xFFFFFFFF;
 for(let i=0;i<u8.length;i++)c=t[(c^u8[i])&0xFF]^(c>>>8);
 return (c^0xFFFFFFFF)>>>0;
}
function zipStore(files){
 const enc=new TextEncoder(),chunks=[],central=[];let offset=0;const DOSDATE=((2026-1980)<<9)|(1<<5)|1;
 files.forEach(f=>{
  const nb=enc.encode(f.name),crc=crc32(f.data),len=f.data.length;
  const lh=new DataView(new ArrayBuffer(30));
  lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);
  lh.setUint16(10,0,true);lh.setUint16(12,DOSDATE,true);lh.setUint32(14,crc,true);
  lh.setUint32(18,len,true);lh.setUint32(22,len,true);lh.setUint16(26,nb.length,true);lh.setUint16(28,0,true);
  chunks.push(new Uint8Array(lh.buffer),nb,f.data);
  const cd=new DataView(new ArrayBuffer(46));
  cd.setUint32(0,0x02014b50,true);cd.setUint16(4,20,true);cd.setUint16(6,20,true);cd.setUint16(8,0x0800,true);
  cd.setUint16(10,0,true);cd.setUint16(12,0,true);cd.setUint16(14,DOSDATE,true);cd.setUint32(16,crc,true);
  cd.setUint32(20,len,true);cd.setUint32(24,len,true);cd.setUint16(28,nb.length,true);cd.setUint16(30,0,true);
  cd.setUint16(32,0,true);cd.setUint16(34,0,true);cd.setUint16(36,0,true);cd.setUint32(38,0,true);cd.setUint32(42,offset,true);
  central.push(new Uint8Array(cd.buffer),nb);
  offset+=30+nb.length+len;
 });
 let cs=0;central.forEach(c=>cs+=c.length);
 const end=new DataView(new ArrayBuffer(22));
 end.setUint32(0,0x06054b50,true);end.setUint16(4,0,true);end.setUint16(6,0,true);
 end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);
 end.setUint32(12,cs,true);end.setUint32(16,offset,true);end.setUint16(20,0,true);
 return new Blob([...chunks,...central,new Uint8Array(end.buffer)],{type:'application/zip'});
}
function azName(s){return String(s||'').replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim()||'عميل';}
function azBar(html){invBar(html);}

function archivePick(){
 if(!profile||profile.role!=='owner'){alert('حفظ الكل للمالك بس.');return;}
 navEnter('archivePick',archivePick);
 const t=new Date();
 const m0=cairoDay(new Date(t.getFullYear(),t.getMonth(),1));
 const today=cairoDay(t);
 shell('حفظ الكل',`<button class="back" id="bk">→ رجوع</button>
 <div class="card">
  <h2>🗄️ حفظ كل الفواتير في ملف واحد</h2>
  <p class="small" style="margin-bottom:12px">هيتعمل ملف ZIP فيه فولدر لكل عميل، وجواه فواتيره PDF، وملف إجمالي العملاء. الفواتير الملغية بتتحفظ في فولدر «ملغية» جوه فولدر العميل.</p>
  <div id="az-r" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
   <button class="azf on" data-k="month" style="padding:9px 13px;border-radius:99px;border:1.5px solid var(--line);background:var(--g);color:#fff;font-weight:800;font-family:inherit;font-size:13.5px">الشهر ده</button>
   <button class="azf" data-k="3m" style="padding:9px 13px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">آخر ٣ شهور</button>
   <button class="azf" data-k="all" style="padding:9px 13px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">الكل</button>
   <button class="azf" data-k="range" style="padding:9px 13px;border-radius:99px;border:1.5px solid var(--line);background:var(--card);font-family:inherit;font-size:13.5px">تاريخ من–إلى</button>
  </div>
  <div id="az-rg" style="display:none;gap:8px;margin-bottom:12px">
   <label class="small" style="display:block;margin-bottom:4px">من</label>
   <input id="az-from" type="date" value="${m0}" style="width:100%;margin-bottom:8px">
   <label class="small" style="display:block;margin-bottom:4px">إلى</label>
   <input id="az-to" type="date" value="${today}" style="width:100%">
  </div>
  <div id="az-msg"></div>
  <button class="big go" id="az-go" style="width:100%;justify-content:center">ابدأ التجهيز</button>
 </div>`);
 document.getElementById('bk').onclick=navBack;
 let kind='month';
 document.querySelectorAll('.azf').forEach(b=>b.onclick=()=>{
  kind=b.dataset.k;
  document.querySelectorAll('.azf').forEach(x=>{const on=x.dataset.k===kind;x.style.background=on?'var(--g)':'var(--card)';x.style.color=on?'#fff':'inherit';x.style.fontWeight=on?'800':'400';});
  document.getElementById('az-rg').style.display=kind==='range'?'block':'none';
 });
 document.getElementById('az-go').onclick=()=>{
  let from=null,to=null;
  if(kind==='month'){from=m0;to=today;}
  else if(kind==='3m'){from=cairoDay(new Date(t.getFullYear(),t.getMonth()-3,t.getDate()));to=today;}
  else if(kind==='all'){from=null;to=null;}
  else{from=document.getElementById('az-from').value||null;to=document.getElementById('az-to').value||null;
   if(!from||!to){document.getElementById('az-msg').innerHTML='<div class="msg err">اختار التاريخين.</div>';return;}}
  runArchive(from,to);
 };
}

async function runArchive(from,to){
 if(AZ.run)return;
 AZ={run:true,cancel:false};
 const prog=(txt,extra)=>{azBar('<div style="font-size:15px;font-weight:800">'+txt+'</div>'+(extra||'')+'<div style="display:flex;gap:8px;margin-top:9px"><button id="az-cancel" style="flex:1;background:#7a2f28;border:0;color:#fff;border-radius:10px;padding:12px;font-size:14.5px;font-weight:800;font-family:inherit">إلغاء</button></div>');
  const c=document.getElementById('az-cancel'); if(c)c.onclick=()=>{AZ.cancel=true;c.disabled=true;c.textContent='بيوقف…';};};
 try{
  prog('⏳ بجيب الفواتير…');
  let all=[],off=0;
  while(true){
   let qy=sb.from('pest_invoices').select('*,pest_customers(name),pest_trucks(name)').order('created_at',{ascending:true}).range(off,off+999);
   if(from)qy=qy.gte('created_at',from+'T00:00:00+02:00');
   if(to)qy=qy.lte('created_at',to+'T23:59:59+02:00');
   const {data,error}=await qy;
   if(error)throw new Error(error.message);
   const rows=data||[];all=all.concat(rows);off+=rows.length;
   if(rows.length<1000)break;
   if(AZ.cancel)throw new Error('cancel');
  }
  if(!all.length){invBar(null);alert('مفيش فواتير في المدة دي.');AZ.run=false;return;}
  const ids=all.map(i=>i.id),itemsBy={};
  for(let i=0;i<ids.length;i+=40){
   const part=ids.slice(i,i+40);
   const {data:its}=await sb.from('pest_invoice_items').select('*, pest_products(name,unit,pack_qty,card)').in('invoice_id',part);
   (its||[]).forEach(it=>{(itemsBy[it.invoice_id]=itemsBy[it.invoice_id]||[]).push(it);});
   if(AZ.cancel)throw new Error('cancel');
  }
  const byCust={};
  all.forEach(i=>{
   const nm=(i.pest_customers&&i.pest_customers.name)||'بدون اسم';
   const k=azName(nm);
   const c=byCust[k]||(byCust[k]={name:nm,live:[],cancelled:[]});
   (i.canceled?c.cancelled:c.live).push(i);
  });
  const folders=Object.keys(byCust).sort((a,b)=>a.localeCompare(b,'ar'));
  const total=all.length;let done=0;
  const files=[];const csv=[['العميل','عدد الفواتير','الإجمالي','المدفوع','الباقي']];
  for(const k of folders){
   const c=byCust[k];
   const push=async(inv,prefix)=>{
    if(AZ.cancel)throw new Error('cancel');
    renderPrint(inv,itemsBy[inv.id]||[]);
    const fname=azName(c.name)+' - '+cairoDay(new Date(inv.created_at))+' - '+inv.invoice_no+'.pdf';
    const file=await captureRootToPdf(fname,'فاتورة '+COMPANY+' رقم '+inv.invoice_no);
    files.push({name:prefix+fname,data:new Uint8Array(await file.arrayBuffer())});
    done++;
    prog('جاري تجهيز '+done+' من '+total, '<div class="small" style="margin-top:6px;opacity:.85">'+esc(c.name)+'</div>');
    await new Promise(r=>setTimeout(r,0));
   };
   const dir=k+'/';
   for(const inv of c.live)await push(inv,dir);
   for(const inv of c.cancelled)await push(inv,dir+'ملغية/');
   let tot=0,paid=0;
   c.live.forEach(inv=>{const pd=inv.payment_type==='cash'?+inv.total:+(inv.paid_amount||0);tot+=+inv.total||0;paid+=pd;});
   if(c.live.length)csv.push([c.name,String(c.live.length),String(Math.round(tot*100)/100),String(Math.round(paid*100)/100),String(Math.round((tot-paid)*100)/100)]);
  }
  if(AZ.cancel)throw new Error('cancel');
  prog('⏳ بضغط الملف…');
  const csvTxt='\uFEFF'+csv.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
  files.push({name:'إجمالي العملاء.csv',data:new TextEncoder().encode(csvTxt)});
  const blob=zipStore(files);
  const zipName='أرشيف الفواتير - '+cairoDay(new Date())+'.zip';
  const f=new File([blob],zipName,{type:'application/zip'});
  const u=URL.createObjectURL(f);
  invBar('✅ الأرشيف جاهز<div style="font-size:13px;opacity:.9;margin-top:4px">'+folders.length+' عميل · '+total+' فاتورة · '+zipName+'</div>'
   +'<div style="display:flex;gap:8px;margin-top:9px">'
   +'<a href="'+u+'" download="'+zipName+'" style="flex:1.5;background:var(--g);color:#fff;border-radius:10px;padding:13px;font-size:15px;font-weight:800;text-decoration:none;font-family:inherit">⬇️ تحميل الأرشيف</a>'
   +(navigator.canShare&&navigator.canShare({files:[f]})?'<button id="az-sh" style="flex:1;background:var(--accInk);border:0;color:#fff;border-radius:10px;padding:13px;font-size:14.5px;font-weight:700;font-family:inherit">📤 ابعت</button>':'')
   +'<button id="az-x" style="background:#0B4A44;border:0;color:#fff;border-radius:10px;padding:12px 14px;font-size:15px;font-family:inherit">✖</button></div>');
  const xs=document.getElementById('az-x');if(xs)xs.onclick=()=>invBar(null);
  const sh=document.getElementById('az-sh');if(sh)sh.onclick=async()=>{try{await navigator.share({files:[f],title:zipName});invBar(null);}catch(e){}};
  window.__lastArchive={zipName:zipName,files:files.map(x=>x.name),blobUrl:u};
 }catch(e){
  if(e&&e.message==='cancel'){invBar(null);alert('اتلغى، مفيش ملف اتحفظ.');}
  else{invBar(null);alert('حصلت مشكلة: '+(e&&e.message?e.message:e));}
 }
 AZ.run=false;
}
window.archiveAll=archivePick;
window.__zipStore=zipStore;
})();
