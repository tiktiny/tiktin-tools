/* משרד טיקטין – כותרת קבועה וגודל טופס אחידים לכל האפליקציות.
   שימוש, מיד אחרי <body>: <script src="../tiktin-tools/ui.js" data-no="1.3" data-title="שם האפליקציה"></script> */
(function(){
  var me=document.currentScript,base=me.src.replace(/ui\.js.*$/,''),R=document.documentElement,K='tiktin_ui_size',MIN=.6,MAX=2;
  R.classList.add('tk');
  var bar=document.createElement('div');bar.id='tkBar';bar.setAttribute('role','banner');bar.setAttribute('data-html2canvas-ignore','');
  var B=bar.attachShadow({mode:'open'});
  B.innerHTML='<style>.b{direction:rtl;display:flex;align-items:center;gap:12px;padding:6px 16px;background:#fff;border-bottom:3px solid #b8232f;font-family:"Segoe UI",Arial,sans-serif;color:#1e2226;box-sizing:border-box}.b *{box-sizing:border-box}.l{height:42px;width:auto;flex:none;display:block}.n{flex:none;background:#b8232f;color:#fff;font-weight:700;font-size:20px;line-height:1;padding:7px 10px;border-radius:8px;direction:ltr}.t{flex:1;min-width:0;font-size:21px;font-weight:700;line-height:1.2;margin:0}.v{flex:none;font-size:13px;color:#5f656d;white-space:nowrap}.z{flex:none;display:flex;align-items:center;gap:4px}.z span{font-size:13px;color:#5f656d;margin-inline-end:2px;white-space:nowrap}.z button{height:32px;min-width:32px;padding:0 9px;border:1px solid #b8232f;border-radius:7px;background:#b8232f;color:#fff;font:600 13px "Segoe UI",Arial,sans-serif;cursor:pointer;white-space:nowrap}.z input{width:62px;height:32px;border:1px solid #b9c0c8;border-radius:7px;background:#fff;text-align:center;font:700 14px "Segoe UI",Arial,sans-serif;color:#1e2226;padding:0}@media(max-width:900px){.b{flex-wrap:wrap;gap:5px 9px;padding:6px 10px}.l{height:30px}.n{font-size:15px;padding:5px 7px}.t{font-size:15.5px}.z{display:none}.v{font-size:11.5px}}</style><div class="b"><img class="l" alt="טיקטין תכנון חשמל"><span class="n"></span><div class="t" role="heading" aria-level="1"></div><span class="v"></span>'+
    '<div class="z" role="group" aria-label="גודל הטופס"><span>גודל טופס</span><button type="button" data-z="-" title="הקטנת הטופס">−</button><input inputmode="numeric" aria-label="גודל הטופס באחוזים" title="אפשר להקליד אחוז"><button type="button" data-z="+" title="הגדלת הטופס">+</button><button type="button" data-z="fit" title="גודל אוטומטי לפי רוחב המסך">התאמה למסך</button></div></div>';
  B.querySelector('.l').src=base+'tiktin-logo.png';B.querySelector('.n').textContent=me.dataset.no;B.querySelector('.t').textContent=me.dataset.title;
  me.after(bar);
  var inp=B.querySelector('input'),saved=null;
  try{saved=parseFloat(localStorage.getItem(K))||null}catch(e){}
  var cl=function(v){return Math.min(MAX,Math.max(MIN,Math.round(v*100)/100))};
  // 100% = מסך מחשב נייד (1366); מסך רחב יותר מגדיל לבד
  var auto=function(){var w=R.clientWidth;return w<=900?1:Math.min(1.6,Math.max(.8,Math.round(w/1366*20)/20))};
  function px(){var b=bar.offsetHeight,z=z0(),s=document.querySelector('.tk-stick');R.style.setProperty('--tkt',(b/z)+'px')}
  function z0(){return R.clientWidth<=900?1:(saved||auto())}
  function apply(){var z=z0();R.style.setProperty('--tkz',z);inp.value=Math.round(z*100)+'%';px()}
  function set(v){saved=v?cl(v):null;try{v?localStorage.setItem(K,saved):localStorage.removeItem(K)}catch(e){}apply()}
  B.addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b)return;var a=b.dataset.z;set(a==='fit'?null:z0()+(a==='+'?.1:-.1))});
  inp.addEventListener('change',function(){var v=parseFloat(inp.value);set(v?v/100:null)});
  inp.addEventListener('keydown',function(e){if(e.key==='Enter')inp.blur()});inp.addEventListener('focus',function(){inp.select()});
  apply();addEventListener('resize',apply);
  // גלגלת מעל שדה מספר גוללת את הדף ולא משנה את המספר
  addEventListener('wheel',function(){var a=document.activeElement;if(a&&a.type==='number')a.blur()},{passive:true});
  function ver(){var out=B.querySelector('.v'),n=[].slice.call(document.querySelectorAll('header .ver,#ver,header .version-line,header .app-version'));
    for(var i=0;i<n.length;i++){var t=n[i].textContent,v=/(?:V|גרסה)\s*V?\s*(\d+(?:\.\d+)*)/.exec(t),d=/(\d{1,2})[.\/](\d{1,2})[.\/](\d{4})/.exec(t);
      if(v&&d){out.textContent='גרסה V'+v[1]+' · '+d[1]+'.'+d[2]+'.'+d[3];return}}}
  function ready(){
    [].forEach.call(document.body.children,function(e){if(e===bar||/^(SCRIPT|STYLE|LINK|svg)$/i.test(e.tagName))return;var p=getComputedStyle(e).position;if(p!=='fixed'&&p!=='absolute')e.classList.add('tkz')});
    // כותרת ישנה שיש בה רק לוגו, שם, גרסה וגודל – מוסתרת; אם יש בה כפתורים – היא סרגל הכפתורים
    var h=document.querySelector('header'),keep=h&&h.querySelector('.hdr-btns,.tools .btn,form,.brand .btn:not(.zoombox *)');
    if(h&&!keep)h.classList.add('tk-off');
    var strip=document.querySelector('.strip'),s=strip||(keep?h:[].filter.call(document.querySelectorAll('.tktop,.toolbar,.bar'),function(e){return !e.closest('header,.modal,[hidden]')})[0]);if(s)s.classList.add('tk-stick');
    ver();apply();var v=document.getElementById('ver');if(v)new MutationObserver(ver).observe(v,{childList:true,characterData:true,subtree:true});
    if(window.ResizeObserver)new ResizeObserver(px).observe(bar);
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ready):ready();
})();
