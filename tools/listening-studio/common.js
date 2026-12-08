'use strict';
const $=s=>document.querySelector(s), pad=(n,w=2)=>String(n).padStart(w,'0');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PATHS={audio:'assets/audio/listening/beginner-01',images:'assets/images/listening',data:'data/listening'};
const imageDir=l=>`${PATHS.images}/lesson-${pad(l)}`;
const audioDir=d=>`${PATHS.audio}/cd-${pad(d)}`;
const audioName=n=>`${pad(n,3)}.mp3`;
const imageName=(p,e,q,opt='')=>`${p}-${e}-${pad(q)}${opt?'-'+opt:''}.webp`;
const isInt=(v,min=1,max=9999)=>String(v).trim()!==''&&Number.isInteger(Number(v))&&Number(v)>=min&&Number(v)<=max;
function message(s,kind=''){const el=$('#status');el.textContent=s;el.className='status '+kind;}
let root=null;
async function db(){return new Promise((res,rej)=>{const r=indexedDB.open('km-listening-studio',1);r.onupgradeneeded=()=>r.result.createObjectStore('settings');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});}
async function savedHandle(value){const d=await db();return new Promise((res,rej)=>{const t=d.transaction('settings',value===undefined?'readonly':'readwrite');const s=t.objectStore('settings');const r=value===undefined?s.get('root'):s.put(value,'root');t.oncomplete=()=>{d.close();res(r.result)};t.onerror=()=>{d.close();rej(t.error)};});}
async function connect(reuse=false){try{if(reuse){const h=await savedHandle();if(!h)throw Error('Chưa có thư mục đã lưu. Hãy chọn thư mục dự án.');if(await h.queryPermission({mode:'readwrite'})!=='granted'&&await h.requestPermission({mode:'readwrite'})!=='granted')throw Error('Chưa được cấp quyền ghi. Hãy chọn lại thư mục.');root=h;}else{if(!window.showDirectoryPicker)throw Error('Cần Chrome/Edge máy tính qua localhost hoặc HTTPS.');root=await showDirectoryPicker({mode:'readwrite',id:'km-listening-root'});try{await savedHandle(root)}catch{}}$('#rootName').textContent=root.name;message('Đã kết nối thư mục '+root.name);if(window.onRoot)await window.onRoot();}catch(e){if(e.name!=='AbortError')message(e.message,'bad')}}
async function dir(path,create=false){if(!root)throw Error('Hãy kết nối thư mục gốc trước.');let h=root;for(const part of path.split('/').filter(Boolean)){if(part==='.'||part==='..'||/[\\:]/.test(part))throw Error('Đường dẫn không hợp lệ');h=await h.getDirectoryHandle(part,{create});}return h;}
async function files(path,pattern){try{const d=await dir(path);let list=[];for await(const [name,h] of d.entries()){if(h.kind==='file'&&pattern.test(name))list.push({name,h,path:path+'/'+name})}return list.sort((a,b)=>a.name.localeCompare(b.name,undefined,{numeric:true}));}catch(e){if(e.name==='NotFoundError')return [];throw e}}
async function exists(d,name){try{await d.getFileHandle(name);return true}catch(e){if(e.name==='NotFoundError')return false;throw e}}
async function write(d,name,blob,overwrite=false){if(!overwrite&&await exists(d,name))throw Error('File đã tồn tại: '+name);const h=await d.getFileHandle(name,{create:true});const w=await h.createWritable();try{await w.write(blob);await w.close()}catch(e){try{await w.abort()}catch{}throw e}}
function download(name,text){const u=URL.createObjectURL(new Blob([text],{type:name.endsWith('.json')?'application/json;charset=utf-8':'text/javascript;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function rootBar(){return `<div class="panel row"><div class="grow"><b>Thư mục gốc dự án</b> · <span id="rootName" class="path">Chưa kết nối</span><div class="muted">Chọn Korean_Mastery_V3, không chọn thư mục tools.</div></div><button id="connect" class="primary">Chọn thư mục</button><button id="reuse">Dùng lại thư mục</button></div><div id="status" class="status" role="status" aria-live="polite"></div>`}
function bindRoot(){ $('#connect').onclick=()=>connect();$('#reuse').onclick=()=>connect(true);if(!window.showDirectoryPicker)message('Trình duyệt chưa hỗ trợ chọn thư mục. Mở bằng Chrome/Edge trên localhost.','warn'); }
