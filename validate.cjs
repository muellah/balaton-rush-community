'use strict';
// Trusted copy runs in the maintainer checkout. Never execute a contributor's validator.
const fs = require('node:fs'), assert = require('node:assert/strict');
const keys = (v, required, extra=[]) => {
  assert.ok(v && typeof v === 'object' && !Array.isArray(v), 'Object expected');
  for(const k of required) assert.ok(Object.hasOwn(v,k), 'Missing '+k);
  for(const k of Object.keys(v)) assert.ok([...required,...extra].includes(k), 'Unexpected key '+k);
};
function number(v,min,max,int=false) {
  assert.ok(Number.isFinite(v) && v>=min && v<=max && (!int || Number.isInteger(v)), 'Number outside schema');
}
function text(s,n) {
  assert.ok(typeof s==='string' && s.trim() && s.length<=n && !/[\x00-\x1f<>|]/.test(s),'Invalid text');
}
function validate(data) {
  assert.equal(data?.v,1);
  if (!Object.hasOwn(data,'houses')) {
    keys(data,['v','place','change','source'],['id','lat','lon','date']);
    text(data.place,120); text(data.change,1600); text(data.source,350);
    if('id' in data) assert.ok(typeof data.id==='string' && /^[a-z0-9_-]{1,80}$/i.test(data.id),'Invalid id');
    if('lat' in data || 'lon' in data) {number(data.lat,46.5,47.2); number(data.lon,17,18.5)}
    if('date' in data) text(data.date,30);
    return 'review';
  }
  keys(data,['v','houses']);
  assert.ok(Array.isArray(data.houses) && data.houses.length && data.houses.length<=50,'Expected 1–50 houses');
  const seen=[];
  for(const row of data.houses) {
    assert.ok(Array.isArray(row) && [5,6].includes(row.length),'Unexpected row');
    const [x,z,height,kind,o,ref]=row;
    number(x,-99999,99999);number(z,-99999,999999);number(height,2,80);
    assert.ok([0,1,2,3,5,6,7,8,9,10,12,13,14].includes(kind),'Unknown wall');
    assert.ok(!seen.some(([a,b])=>Math.hypot(x-a,z-b)<0.8),'Duplicate house');seen.push([x,z]);
    keys(o,['r','n','u','a','c','t'],['d']);
    assert.ok(['g','h','m','f','c'].includes(o.r),'Unknown roof');
    number(o.n,1,25,true);number(o.u,0.1,30);number(o.a,0,180);number(o.c,0,16777215,true);number(o.t,0,10,true);
    if('d' in o && typeof o.d!=='boolean') number(o.d,0,1,true);
    if(row.length===6){keys(ref,[],['source','date','photo']);if('source' in ref && ref.source!=='')text(ref.source,350);if('date' in ref && ref.date!=='')text(ref.date,30);if('photo' in ref){text(ref.photo,160);assert.ok(!/[\\/]/.test(ref.photo),'Remove photo path')}}
  }
  return 'houses';
}
function read(file) {
  const stat=fs.lstatSync(file);
  assert.ok(file.endsWith('.json') && stat.isFile() && stat.size<=65536,'Use a regular JSON file up to 64 KiB');
  const data=JSON.parse(fs.readFileSync(file,'utf8'));
  return {type:validate(data),data};
}
module.exports={read,validate};
if(require.main===module) {
  const files=process.argv.slice(2);
  assert.ok(files.length,'node validate.cjs corrections/name.json');
  for(const file of files) console.log(file,read(file).type);
}
