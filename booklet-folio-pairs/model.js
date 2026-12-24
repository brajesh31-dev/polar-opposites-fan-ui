'use strict';
(()=>{function pairs(n){if(!Number.isInteger(n)||n<4||n>32||n%4)throw RangeError('Choose a model multiple of four');return Array.from({length:n/4},(_,i)=>({front:[n-i*2,i*2+1],back:[i*2+2,n-i*2-1]}))}
const api={pairs};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.PolarModel=api;})();
