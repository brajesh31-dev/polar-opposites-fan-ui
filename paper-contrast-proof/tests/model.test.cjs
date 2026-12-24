'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('../model.js');
test("Paper Contrast Proof model invariants",()=>{assert.equal(M.ratio('#000000','#ffffff'),21);assert.equal(M.ratio('#ffffff','#000000'),21);assert.equal(M.ratio('#123456','#123456'),1);assert.equal(M.ratio('#1b7a75','#f5e8cc'),M.ratio('#f5e8cc','#1b7a75'));assert.throws(()=>M.ratio('bad','#ffffff'),RangeError);});
