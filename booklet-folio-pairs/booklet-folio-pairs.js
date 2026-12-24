'use strict';
(()=>{const M=globalThis.PolarModel,q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],text=(s,v)=>{q(s).textContent=String(v)},el=(tag,value='',cls='')=>{const e=document.createElement(tag);e.textContent=value;if(cls)e.className=cls;return e},button=(name,fn)=>{const b=el('button',name);b.type='button';b.addEventListener('click',fn);return b};
function draw(){const n=Number(q('#pages').value),a=M.pairs(n);q('#sheets').replaceChildren(...a.map((p,i)=>{const card=el('article','','sheet-card');card.append(el('h3','Sheet '+(i+1)),el('p','FRONT '+p.front.join(' | ')),el('p','BACK '+p.back.join(' | ')));return card}));text('#summary',a.length+' SHEETS · '+n+' PAGES')}q('#pages').onchange=draw;draw();
})();
