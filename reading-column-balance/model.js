'use strict';
(()=>{function split(n,c){if(!Number.isInteger(n)||n<0||n>24||!Number.isInteger(c)||c<1||c>4)throw RangeError('Use model counts');let i=1;return Array.from({length:c},(_,j)=>Array.from({length:Math.floor(n/c)+(j<n%c?1:0)},()=>i++))}
const api={split};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.PolarModel=api;})();
