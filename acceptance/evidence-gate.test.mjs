import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { gate } from './evidence-gate.mjs';
const {cases}=JSON.parse(readFileSync(new URL('./zebra-pilot-fixtures.json',import.meta.url)));
const base=cases.find(c=>c.id==='mc40-matched');
const alternative=cases.find(c=>c.id==='mc40-nearby');
for (const c of cases) {
 test('recorded model response: '+c.id,()=>assert.equal(gate(c,c),c.referenceDecision==='ANSWER'?'REVIEW_CANDIDATE':'HOLD_REQUESTED'));
}
const modify=(row,update)=>({...row,modelOutput:JSON.stringify({...JSON.parse(row.modelOutput),...update})});
test('truncated completion cannot become a draft',()=>assert.equal(gate({...base,finish:'length'},base),'INCOMPLETE_RESPONSE'));
test('successful HTTP with missing content cannot become a draft',()=>assert.equal(gate({...base,modelOutput:null},base),'INCOMPLETE_RESPONSE'));
test('reject malformed output',()=>assert.equal(gate({...base,modelOutput:'not JSON'},base),'INVALID_RESPONSE'));
test('reject null object',()=>assert.equal(gate({...base,modelOutput:'null'},base),'INVALID_RESPONSE'));
test('reject empty answer',()=>assert.equal(gate(modify(base,{answer:''}),base),'INVALID_RESPONSE'));
test('reject unsupported decision',()=>assert.equal(gate(modify(base,{decision:'APPROVED'}),base),'INVALID_RESPONSE'));
test('reject wrong versioned anchor on correct domain',()=>assert.equal(gate(modify(base,{source:alternative.url}),base),'UNVERIFIED_CITATION'));
test('reject unlisted citation origin',()=>assert.equal(gate(modify(base,{source:'https://example.org/power'}),base),'UNVERIFIED_CITATION'));
test('refuse a plausible answer when the matched evidence is missing',()=>assert.equal(gate(modify(base,{source:alternative.url}),alternative),'INSUFFICIENT_EVIDENCE'));
