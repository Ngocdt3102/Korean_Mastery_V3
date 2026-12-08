/* Check the generated templates. Node.js, no dependencies. Run from any directory. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const V=require('./validate-semantic.js');
const base=path.resolve(__dirname,'../..'),templates=path.join(base,'tools/listening-studio/templates');
const read=n=>JSON.parse(fs.readFileSync(path.join(templates,n),'utf8'));
const manifest=read('manifest.json'),images=read('image-manifest.json'),ids=new Set(),tracks=new Set(),responseIds=new Set(),actualAssets=new Set(),report=[];
let responseCount=0;
for(const expected of manifest.lessons){
 const n=String(expected.lessonId).padStart(2,'0'),l=read(`lesson-${n}.json`),source=fs.readFileSync(path.join(base,`data/listening/drafts/lesson-${n}.js`),'utf8');
 const parsed=JSON.parse(vm.runInNewContext(source+`\nJSON.stringify(LISTENING_LESSON_${n});`,Object.create(null),{timeout:2000}));
 assert.deepEqual(parsed,l,`JS/JSON differ: ${n}`);assert.equal(l.status,'draft');assert.equal(l.lessonId,expected.lessonId);assert.equal(l.sections.length,3);
 const result=V.validate(l);assert(result.valid,JSON.stringify(result.errors));assert(result.warnings.length>0);assert(!V.validate({...l,status:'ready'}).valid);
 const exercises=l.sections.flatMap(s=>s.exercises);assert.equal(exercises.length,expected.exerciseCount);let count=0;
 for(const e of exercises){
  assert(!ids.has(e.id));ids.add(e.id);const track=V.audioPath(e.audio);assert(!tracks.has(track));tracks.add(track);
  const m=manifest.exercises.find(x=>x.exerciseId===e.id);assert(m);assert.equal(m.audioPath,track);assert.equal(m.page,e.source.exercisePages.start);assert.equal(m.responseCount,e.responses.length);
  for(const r of e.responses){assert(!responseIds.has(r.id));responseIds.add(r.id);assert.equal(r.answer.correct,null);assert.equal(r.answer.status,'unverified');assert.equal(r.answer.evidence.page,null);count++;}
 }
 assert.equal(count,expected.responseCount);responseCount+=count;
 const ia=result.assets.filter(a=>a.endsWith('.webp'));assert.equal(ia.length,expected.imageCount);for(const a of result.assets)actualAssets.add(a);
 report.push({lessonId:l.lessonId,exerciseCount:exercises.length,responseCount:count,imageCount:ia.length,semanticErrors:result.errors.length,draftWarnings:result.warnings.length,jsJsonEqual:true,readyRejected:true});
 console.log(`PASS lesson-${n}: ${exercises.length} exercises; ${count} responses; ${ia.length} images; ${result.warnings.length} expected draft warnings`);
}
assert.equal(ids.size,104);assert.equal(tracks.size,104);assert.equal(responseCount,manifest.responseCount);assert.equal(images.length,manifest.imageCount);assert.equal(new Set(images.map(i=>i.relativePath)).size,images.length);
assert.deepEqual([...actualAssets].sort(),[...tracks,...images.map(i=>i.relativePath)].sort());
// Optional project root for real file presence check (does not verify audio/image content).
if(process.argv[2]){const project=path.resolve(process.argv[2]),missing=[...actualAssets].filter(a=>!fs.existsSync(path.join(project,a)));console.log('Missing asset files:',missing.length);for(const a of missing)console.log(a);if(missing.length)process.exitCode=1;}
fs.writeFileSync(path.join(__dirname,'VALIDATION_REPORT.json'),JSON.stringify({status:'draft',semanticPassed:true,lessonCount:report.length,exerciseCount:ids.size,responseCount,imageCount:images.length,uniqueAudio:tracks.size,draftWarnings:report.reduce((a,b)=>a+b.draftWarnings,0),lessons:report},null,2)+'\n');
console.log(`PASS total ${ids.size} exercises, ${responseCount} responses, ${images.length} planned images, ${tracks.size} unique audio paths`);
