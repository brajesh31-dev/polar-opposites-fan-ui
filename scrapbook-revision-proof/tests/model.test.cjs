'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),M=require('../model.js');
test("Scrapbook Revision Proof model invariants",()=>{let a=M.diff('Paper club reading day','Paper club cheerful craft day');assert.equal(a.filter(x=>x.kind==='kept').length,3);assert.equal(a.filter(x=>x.kind==='added').length,2);assert.equal(a.filter(x=>x.kind==='removed').length,1);assert.deepEqual(M.diff('',''),[]);assert.deepEqual(M.diff('book book','book'),[{kind:'kept',word:'book'},{kind:'removed',word:'book'}]);});
