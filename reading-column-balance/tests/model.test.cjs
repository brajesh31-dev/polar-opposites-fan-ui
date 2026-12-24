'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('../model.js');
test("Reading Column Balance model invariants",()=>{assert.deepEqual(M.split(10,3),[[1,2,3,4],[5,6,7],[8,9,10]]);for(let n=0;n<=24;n++)for(let c=1;c<=4;c++){let p=M.split(n,c);assert.equal(p.flat().length,n);assert.equal(new Set(p.flat()).size,n);assert.ok(Math.max(...p.map(x=>x.length))-Math.min(...p.map(x=>x.length))<=1)}assert.throws(()=>M.split(3,0),RangeError);});
