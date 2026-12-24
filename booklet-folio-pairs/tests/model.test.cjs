'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('../model.js');
test("Booklet Folio Pairs model invariants",()=>{assert.deepEqual(M.pairs(8),[{front:[8,1],back:[2,7]},{front:[6,3],back:[4,5]}]);for(let n=4;n<=32;n+=4){let p=M.pairs(n).flatMap(x=>[...x.front,...x.back]);assert.equal(p.length,n);assert.equal(new Set(p).size,n);assert.equal(Math.min(...p),1);assert.equal(Math.max(...p),n)}assert.throws(()=>M.pairs(5),RangeError);});
