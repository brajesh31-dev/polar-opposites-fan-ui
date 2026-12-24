'use strict';
(()=>{const M=globalThis.PolarModel,q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],text=(s,v)=>{q(s).textContent=String(v)},el=(tag,value='',cls='')=>{const e=document.createElement(tag);e.textContent=value;if(cls)e.className=cls;return e},button=(name,fn)=>{const b=el('button',name);b.type='button';b.addEventListener('click',fn);return b};
function draw(){const a=q('#ink').value,b=q('#paper').value;q('#sample').style.color=a;q('#sample').style.background=b;text('#summary',M.ratio(a,b).toFixed(2)+':1 CONTRAST');text('#detail',a+' on '+b+' · digital sample only')}all('input').forEach(x=>x.oninput=draw);q('#swap').onclick=()=>{const a=q('#ink').value;q('#ink').value=q('#paper').value;q('#paper').value=a;draw()};draw();
})();
