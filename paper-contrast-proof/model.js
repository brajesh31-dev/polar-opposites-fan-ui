'use strict';
(()=>{function luminance(hex){if(!/^#[0-9a-f]{6}$/i.test(hex))throw RangeError('Use encoded RGB');const c=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}function ratio(a,b){let x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
const api={luminance,ratio};if(typeof module==='object'&&module.exports)module.exports=api;else globalThis.PolarModel=api;})();
