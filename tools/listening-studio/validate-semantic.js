/* Run only AFTER structural validation against listening.schema.json. No dependencies. */
(function(root){
'use strict';
const pad=(n,w=2)=>String(n).padStart(w,'0');
const audioPath=a=>{if(!a||![1,2].includes(a.disc)||!Number.isInteger(a.number)||a.number<1||a.number>(a.disc===1?84:69))throw Error("CD/Track SC1 không hợp lệ");return `assets/audio/listening/beginner-01/${pad(a.number+(a.disc===2?84:0),3)}.mp3`;};
const imagePath=(lessonId,file)=>`assets/images/listening/lesson-${pad(lessonId)}/${file}`;
const normalized=(value,profile)=>{
 if(typeof value!=='string')return null;
 const s=value.normalize('NFC').trim();if(!s)return null;
 switch(profile){
 case 'text':return s.replace(/\s+/gu,' ');
 case 'integer':return /^\d+$/.test(s)?s.replace(/^0+(?=\d)/,''):null;
 case 'phone':return /^[0-9 ()-]+$/.test(s)&&/\d/.test(s)?s.replace(/[ ()-]/g,''):null;
 case 'time':{const m=/^(\d{1,2}):(\d{2})$/.exec(s);return m&&+m[1]<24&&+m[2]<60?`${pad(+m[1])}:${m[2]}`:null;}
 default:return null;
 }
};
function validate(lesson){
 const errors=[],warnings=[],assets=new Set(),ready=lesson.status==='ready',L=pad(lesson.lessonId),allIds=new Set();
 const err=(at,msg)=>errors.push({at,message:msg}), warn=(at,msg)=>warnings.push({at,message:msg});
 const required=(v,at)=>{if(typeof v!=='string'||!v.trim())(ready?err:warn)(at,'Thiếu nội dung');};
 const unique=(id,set,at)=>{if(set.has(id))err(at,'Trùng ID: '+id);set.add(id);};
 const range=(p,at)=>{if(p&&p.start>p.end)err(at,'Khoảng trang bị đảo');};
 function content(items,at){for(const c of items){if(c.type==='text')required(c.text,at);else if(c.type==='image'){required(c.file,at+'.file');required(c.alt,at+'.alt');if(c.file)assets.add(imagePath(lesson.lessonId,c.file));}else if(c.type==='group')content(c.items,at);}}
 required(lesson.title.korean,'lesson.title.korean');required(lesson.title.vietnamese,'lesson.title.vietnamese');
 const sectionOrders=new Set();
 for(const s of lesson.sections){unique(s.id,allIds,s.id);unique(s.order,sectionOrders,s.id);if(s.id!==`LS-${L}-${pad(s.order)}`)err(s.id,'ID mục không khớp bài/mục');required(s.title.korean,s.id+'.title.korean');required(s.title.vietnamese,s.id+'.title.vietnamese');const exerciseOrders=new Set();
 for(const e of s.exercises){const at=e.id;unique(at,allIds,at);unique(e.order,exerciseOrders,at);if(at!==`LE-${L}-${pad(s.order)}-${pad(e.order)}`)err(at,'ID bài tập không khớp bài/mục/BT');required(e.instruction,at+'.instruction');range(e.source.exercisePages,at);range(e.source.answerPages,at);if(ready&&!e.source.answerPages)err(at,'Thiếu phạm vi đáp án');try{assets.add(audioPath(e.audio));}catch(error){err(at,error.message);}
 const responses=new Map(),uses=new Map();
 for(const r of e.responses){unique(r.id,allIds,at);if(!r.id.startsWith(at+'-R'))err(r.id,'ID response ngoài exercise');responses.set(r.id,r);const a=r.answer,c=a.correct;
 if(ready&&a.status!=='verified')err(r.id,'Đáp án chưa xác minh');
 if(a.status==='verified'&&c===null)err(r.id,'Đáp án verified không được null');
 if(a.status==='verified'&&!a.evidence.page)err(r.id,'Thiếu trang xác minh');
 if(a.evidence.page!==null&&(!Number.isInteger(a.evidence.page)||a.evidence.page<1))err(r.id,'Trang đáp án phải là số nguyên dương');
 if(a.evidence.page&&e.source.answerPages){const p=e.source.answerPages,n=a.evidence.page;if((n<p.start||n>p.end)&&(n<p.start+1||n>p.end+1))warn(r.id,'Trang đáp án ngoài khoảng tham khảo (số in hoặc PDF +1); cần đối chiếu nguồn');}
 if(r.kind==='single-choice'||r.kind==='multiple-choice'){const ids=new Set();for(const o of r.options){unique(o.id,ids,r.id);content(o.content,r.id+'.option.'+o.id);}if(c!==null){for(const id of Array.isArray(c)?c:[c])if(!ids.has(id))err(r.id,'Đáp án không thuộc options: '+id);}}
 if(r.kind==='text-input'){for(const v of [c,...a.accepted].filter(x=>x!==null))if(normalized(v,r.normalization)===null)err(r.id,'Đáp án không hợp định dạng '+r.normalization);}
 if(r.kind==='matching'){
  const nodes=new Map(),colIds=new Set(),edgeRules=new Map();for(const [i,col] of r.columns.entries()){unique(col.id,colIds,r.id);for(const n of col.items){if(nodes.has(n.id))err(r.id,'Trùng node: '+n.id);nodes.set(n.id,{index:i,column:col.id});content(n.content,r.id+'.node.'+n.id);}}
  const expected=new Set(r.columns.slice(0,-1).map((col,i)=>col.id+'>'+r.columns[i+1].id));for(const lim of r.limits){const k=lim.fromColumn+'>'+lim.toColumn;if(!expected.has(k)||edgeRules.has(k))err(r.id,'Giới hạn cột không hợp lệ/trùng: '+k);edgeRules.set(k,lim);}for(const k of expected)if(!edgeRules.has(k))err(r.id,'Thiếu giới hạn cặp cột: '+k);
  if(c!==null){const edges=new Set(),out=new Map(),inc=new Map();for(const edge of c){const f=nodes.get(edge.from),t=nodes.get(edge.to),k=edge.from+'>'+edge.to;unique(k,edges,r.id);if(!f||!t||t.index!==f.index+1){err(r.id,'Cạnh phải nối node tồn tại ở hai cột kề');continue;}const ruleKey=f.column+'>'+t.column,rule=edgeRules.get(ruleKey);if(!rule)continue;const ok=ruleKey+'|'+edge.from,ik=ruleKey+'|'+edge.to;out.set(ok,(out.get(ok)||0)+1);inc.set(ik,(inc.get(ik)||0)+1);if(rule.maxOutgoing!==null&&out.get(ok)>rule.maxOutgoing)err(r.id,'Vượt giới hạn nối đi');if(rule.maxIncoming!==null&&inc.get(ik)>rule.maxIncoming)err(r.id,'Vượt giới hạn nối đến');}}
 }
 }
 function use(id,at,inline=false){const r=responses.get(id);if(!r){err(at,'Response không tồn tại: '+id);return;}uses.set(id,(uses.get(id)||0)+1);if(inline&&r.kind==='matching')err(at,'Matching không thể nằm trong một ô inline/table');}
 function walk(bs){for(const b of bs){unique(b.id,allIds,at);if(!b.id.startsWith(at+'-B'))err(b.id,'ID block ngoài exercise');switch(b.type){case 'group':walk(b.children);break;case 'content':case 'example':content(b.content,b.id);break;case 'question':content(b.prompt,b.id);use(b.responseId,b.id);break;case 'inline':for(const line of b.lines)for(const p of line.parts){if(p.type==='response')use(p.responseId,b.id,true);else required(p.text,b.id);}break;case 'table':{const n=b.rows[0].length;for(const row of b.rows){if(row.length!==n)err(b.id,'Bảng không đều cột');for(const cell of row){if(cell.responseId)use(cell.responseId,b.id,true);else content(cell.content,b.id);}}break;}}}}
 walk(e.blocks);for(const id of responses.keys())if(uses.get(id)!==1)err(id,'Response phải xuất hiện đúng 1 lần, hiện có '+(uses.get(id)||0));
 if(e.transcript){const t=e.transcript;range(t.sourcePages,at+'.transcript');if(t.status==='verified'&&!t.sourcePages)err(at,'Transcript verified cần trang nguồn');const ids=new Set();let prev=-1;for(const seg of t.segments){unique(seg.id,ids,at+'.transcript');if(t.status==='verified'&&(!seg.korean||!seg.korean.trim()))err(at,'Transcript verified thiếu tiếng Hàn');if((seg.start===null)!==(seg.end===null))err(at,'Cần đủ start/end hoặc cả hai null');if(seg.start!==null&&seg.end!==null){if(seg.end<=seg.start||seg.start<prev)err(at,'Mốc thời gian sai thứ tự');prev=seg.start;}}}
 }}
 return {valid:errors.length===0,errors,warnings,assets:[...assets].sort()};
}
const api={validate,audioPath,imagePath,normalized};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.ListeningSchemaV2=api;
})(globalThis);
