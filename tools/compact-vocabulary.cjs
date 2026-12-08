/* Korean Mastery V3 — compact vocabulary data; run only on trusted local data files. */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const pad=n=>String(n).padStart(2,'0');
const clone=x=>JSON.parse(JSON.stringify(x));
const has=x=>x!=null&&x!==''&&(!Array.isArray(x)||x.length>0)&& (typeof x!=='object'||Array.isArray(x)||Object.keys(x).length>0);
const core=['id','lesson','lessons','order','word','type','typeLabel','meaning'];
const optional=['alternateTypes','grammarRefs','practiceRefs','possibleRelatedEntryIds','relatedWords','images','audio'];
const removed=['level','summary','pronunciation','sources','sourceRows','metadata','tags','pronunciationRules','senses','sentencePatterns','conjugations','collocations','synonyms','antonyms','comparisons','derivatives','notes','commonMistakes','keyTakeaways','memoryTips','searchKeywords','etymology','grammarProperties','description','koreanType','homonymNote'];
const known=new Set([...core,...optional,...removed,'examples']);
function load(file,n){
  const code=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
  const val=vm.runInNewContext(code+'\n;VOCABULARY_LESSON_'+pad(n), Object.create(null), {timeout:2000,filename:file,contextCodeGeneration:{strings:false,wasm:false}});
  assert(Array.isArray(val),`${file}: expected array`);
  return clone(val);
}
function compact(x){
  const unknown=Object.keys(x).filter(k=>!known.has(k));
  assert(!unknown.length,`${x.id||x.word}: unknown fields ${unknown.join(", ")} — stopped to prevent data loss`);
  const y={};
  for(const k of core){
    if(k==='lessons' && !has(x[k])) {y[k]=[x.lesson];continue;}
    assert(has(x[k]),`${x.id||x.word}: missing ${k}`);y[k]=x[k];
  }
  assert(Array.isArray(x.meaning)&&x.meaning.every(v=>typeof v==='string'&&v.trim()),`${x.id}: invalid meaning`);
  assert(Array.isArray(x.examples)&&x.examples.length,`${x.id}: no examples`);
  y.examples=x.examples.map(e=>{
    assert(typeof e.korean==='string'&&e.korean.trim()&&typeof e.vietnamese==='string'&&e.vietnamese.trim(),`${x.id}: incomplete example`);
    return {...(has(e.id)?{id:e.id}:{}),korean:e.korean,vietnamese:e.vietnamese};
  });
  for(const k of optional)if(has(x[k])) y[k]=x[k];
  return y;
}
function validate(before,after){
  assert.equal(before.length,after.length);
  const ids=new Set();
  for(let i=0;i<before.length;i++){
    const a=before[i],b=after[i];
    assert(!ids.has(b.id),`Duplicate ID: ${b.id}`);ids.add(b.id);
    for(const k of [...core,...optional])if(has(a[k]))assert.deepEqual(b[k],a[k],`${a.id}: ${k} changed`);
    assert.deepEqual(b.examples,a.examples.map(e=>({...has(e.id)?{id:e.id}:{},korean:e.korean,vietnamese:e.vietnamese})));
    assert.deepEqual(compact(b),b,`${a.id}: conversion is not idempotent`);
  }
}
function serialize(a,n){
  return `// Korean Mastery V3 | Compact Vocabulary | Bài ${pad(n)}\n// Giữ nguyên nội dung gốc; chưa xác minh lại từ điển.\nconst VOCABULARY_LESSON_${pad(n)} = ${JSON.stringify(a,null,2)};\n`;
}
function main(){
  const args=process.argv.slice(2),apply=args.includes('--apply'),rest=args.filter(x=>x!=='--apply');
  if(rest.length>1||rest.some(x=>x.startsWith('--')))throw Error('Usage: node tools/compact-vocabulary.cjs [project-root] [--apply]');
  const root=path.resolve(rest[0]||process.cwd()),dir=path.join(root,'data','learning','vocabulary');
  const jobs=Array.from({length:15},(_,i)=>{
    const n=i+1,file=path.join(dir,`lesson-${pad(n)}.js`),before=load(file,n),after=before.map(compact);validate(before,after);
    const output=serialize(after,n);return {n,file,before,after,output,oldBytes:fs.statSync(file).size,newBytes:Buffer.byteLength(output)};
  });
  const all=jobs.flatMap(j=>j.after);assert.equal(new Set(all.map(x=>x.id)).size,all.length,'Duplicate IDs across lessons');
  for(const j of jobs)console.log(`Lesson ${pad(j.n)}: ${j.after.length} words | ${j.oldBytes} -> ${j.newBytes} bytes`);
  const sum=k=>jobs.reduce((n,j)=>n+j[k],0);
  console.log(`TOTAL: ${all.length} words, ${all.reduce((n,x)=>n+x.examples.length,0)} examples; ${sum('oldBytes')} -> ${sum('newBytes')} bytes`);
  if(!apply){console.log('DRY RUN — no files modified. Add --apply to convert.');return;}
  const backup=path.join(root,'backups','vocabulary-before-compact-'+new Date().toISOString().replace(/[:.]/g,'-'));
  fs.mkdirSync(backup,{recursive:true});
  for(const j of jobs)fs.copyFileSync(j.file,path.join(backup,path.basename(j.file)),fs.constants.COPYFILE_EXCL);
  try{
    for(const j of jobs){const tmp=j.file+'.compact.tmp';fs.writeFileSync(tmp,j.output,{flag:'wx'});try{validate(j.before,load(tmp,j.n));fs.renameSync(tmp,j.file);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}}
  }catch(e){for(const j of jobs)fs.copyFileSync(path.join(backup,path.basename(j.file)),j.file);throw e;}
  console.log('SUCCESS. Original files backed up at: '+backup);
}
module.exports={load,compact,validate,serialize};
if(require.main===module){try{main();}catch(e){console.error('ERROR: '+e.message);process.exitCode=1;}}
