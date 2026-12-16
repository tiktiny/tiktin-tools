/* משרד טיקטין – ייצוא PDF משותף (עברית תקינה, בלי חיתוך, בלי לשבור שורת טבלה בין עמודים).
   await tkPdf(node,{width:1000,landscape:false,margin:8,filename:'x.pdf'}) */
(function(){
  var C='https://cdnjs.cloudflare.com/ajax/libs/';
  function lib(ok,src){return ok()?Promise.resolve():new Promise(function(y,n){var s=document.createElement('script');s.src=src;s.onload=y;s.onerror=function(){n(new Error('lib'))};document.head.appendChild(s)})}
  window.tkPdf=async function(node,o){
    await lib(function(){return window.html2canvas},C+'html2canvas/1.4.1/html2canvas.min.js');
    await lib(function(){return window.jspdf},C+'jspdf/2.5.1/jspdf.umd.min.js');
    var W=o.width,m=o.margin||8,pw=o.landscape?297:210,ph=o.landscape?210:297,H=Math.floor(W*(ph-2*m)/(pw-2*m));
    var host=document.createElement('div');host.dir='rtl';host.style.cssText='position:fixed;left:-20000px;top:0;width:'+W+'px;background:#fff;z-index:-1';
    host.appendChild(node);document.body.appendChild(host);
    try{
      await Promise.all([].map.call(host.querySelectorAll('img'),function(i){return i.decode().catch(function(){})}));
      // סימני רשימה כטקסט – מנוע הציור מצייר אותם בצד הלא נכון בעברית
      host.querySelectorAll('ul>li,ol>li').forEach(function(l){var o=l.parentNode.tagName==='OL';l.style.listStyle='none';l.style.position='relative';var s=document.createElement('span');s.textContent=o?([].indexOf.call(l.parentNode.children,l)+1)+'.':'•';s.style.cssText='position:absolute;right:-1.2em;top:0';l.insertBefore(s,l.firstChild)});
      // תא בלי עברית (כבל, מפסק) נכתב משמאל לימין ובשורה אחת, אחרת 3×NA2XY מתהפך
      host.querySelectorAll('td').forEach(function(t){var x=t.textContent;if(/[A-Za-z]/.test(x)&&!/[א-ת]/.test(x)&&x.length<40){var al=getComputedStyle(t).textAlign;t.dir='ltr';t.style.textAlign=al==='start'?'right':al;t.style.setProperty('white-space','nowrap','important')}});
      // טבלה רחבה מהדף: מרחיבים את הדף (הכול קטן מעט) במקום לחתוך
      var hb=host.getBoundingClientRect(),over=0;host.querySelectorAll('table,img,svg').forEach(function(e){over=Math.max(over,hb.left-e.getBoundingClientRect().left)});
      if(over>1){W=Math.ceil(W+over+12);host.style.width=W+'px';H=Math.floor(W*(ph-2*m)/(pw-2*m))}
      var T=host.getBoundingClientRect().top,total=Math.ceil(host.getBoundingClientRect().height),keep=[];
      var box=function(e){var r=e.getBoundingClientRect();return [r.top-T,r.bottom-T]};
      host.querySelectorAll('tr,li,p,img,svg,.big,.schw,h1,h2,h3,h4').forEach(function(e){var b=box(e);
        if(/^H\d$/.test(e.tagName)||e.closest('thead')){ // כותרת נשארת עם השורה הראשונה שאחריה
          var n=e.closest('thead')?e.closest('table').querySelector('tbody tr'):e.nextElementSibling;
          if(n){var f=n.querySelector&&n.querySelector('tbody tr')||n,q=box(f);if(q[1]-b[0]<H*.5)b=[b[0],q[1]]}}
        if(b[1]-b[0]<H)keep.push(b)});
      var cuts=[0],y=0;
      while(total-y>H+1){var end=y+H,ch=true;while(ch){ch=false;keep.forEach(function(b){if(b[0]<end-.5&&b[1]>end+.5&&b[0]>y+1){end=b[0];ch=true}})}end=Math.floor(end);cuts.push(end);y=end}
      cuts.push(total);
      var pdf=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:o.landscape?'landscape':'portrait'}),k=(pw-2*m)/W;
      for(var i=0;i<cuts.length-1;i++){var h=cuts[i+1]-cuts[i];if(h<2)continue;
        var c=await window.html2canvas(host,{scale:2,backgroundColor:'#ffffff',logging:false,useCORS:true,y:cuts[i],height:h,width:W,windowWidth:innerWidth});
        if(i)pdf.addPage();pdf.addImage(c.toDataURL('image/jpeg',.95),'JPEG',m,m,W*k,h*k)}
      pdf.save(o.filename);
    }finally{host.remove()}
  };
})();
