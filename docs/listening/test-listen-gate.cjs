const assert=require('node:assert/strict');
const Gate=require('../../js/listening/listen-gate.js');
const g=new Gate(3);
function pass(start=0,rate=1){g.resume(0,start,rate);for(let i=1;i<=10;i++)g.sample(i,start+i*1000/rate);assert.equal(g.end(10,10,start+10000/rate),true);}
assert.equal(g.unlocked,false);
g.resume(0,0);g.sample(3,3000);g.seek();g.resume(9,3001);assert.equal(g.end(10,10,4001),false);assert.equal(g.completed,0);
g.resume(0,5000);g.sample(4,9000);g.pause(4,9000);g.resume(4.08,15000);g.sample(7,18000);assert.equal(g.end(10,10,21000),true);assert.equal(g.completed,1);assert.equal(g.unlocked,false);
assert.equal(g.end(10,10,21000),false);assert.equal(g.completed,1);
pass(22000,1.5);assert.equal(g.completed,2);assert.equal(g.unlocked,false);
pass(30000,0.75);assert.equal(g.completed,3);assert.equal(g.unlocked,true);
g.reset();assert.equal(g.completed,0);assert.equal(g.unlocked,false);
g.resume(0,0);g.sample(2,2000);g.seek();g.resume(0.1,2001);assert.equal(g.end(10,10,12000),false);
g.seek();pass(13000);assert.equal(g.completed,1);
g.reset();g.resume(0,0);g.sample(9,1000);assert.equal(g.end(10,10,2000),false);
g.submit();assert.equal(g.unlocked,true);g.resume(0,3000);assert.equal(g.end(10,10,13000),false);assert.equal(g.completed,0);
console.log('PASS: 3 lượt đầy đủ, pause/resume, speed, tua tới cuối, tua lùi, nhảy thời gian, duplicate ended, reset, submit.');
