(()=>{'use strict';
const C=window.KMMemory,$=id=>document.getElementById(id),el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
const outcome={correct:'Chính xác',wrong:'Chưa khớp từ mục tiêu',forgot:'Không nhớ',timeout:'Hết 30 giây'};
const titles=['Giới thiệu','Trường học','Sinh hoạt hằng ngày','Ngày và thứ','Công việc trong ngày','Cuối tuần','Mua sắm (1)','Món ăn','Nhà cửa','Gia đình','Thời tiết','Điện thoại','Sinh nhật','Sở thích','Giao thông'];
let map,store,state,mode='lesson',timer=null,composing=false,renderedKey='';
const FEEDBACK_MS=5000;
let feedbackKey='',feedbackDeadline=0,feedbackBlocked=false;
function error(e){$('km-error').hidden=false;$('km-error').textContent='Không thể thực hiện: '+(e.message||e)+'. Tiến độ chưa lưu nếu thao tác ghi thất bại.';}
function clearError(){$('km-error').hidden=true;}
function metric(label,value){const n=el('div',null,'km-metric');n.append(el('small',label),el('strong',value));return n;}
function btn(text,fn,cls=''){const b=el('button',text,'km-btn '+cls);b.type='button';b.addEventListener('click',fn);return b;}
function act(fn){try{clearError();state=store.mutate(fn);render();return true;}catch(e){error(e);return false;}}
function setup(){const n=Number($('km-lesson').value),p=C.pool(map,mode,n);$('km-lesson-label').hidden=mode==='challenge';$('km-count-label').hidden=mode!=='random';$('km-count').disabled=mode!=='random';$('km-count').max=p.length;if(Number($('km-count').value)>p.length)$('km-count').value=p.length;$('km-pool').textContent=p.length.toLocaleString('vi-VN')+' từ';$('km-mode-desc').textContent=mode==='lesson'?'Luyện tất cả từ của bài đã chọn. Không giới hạn thời gian.':mode==='random'?'Lấy N từ không trùng ID từ bài 01 đến bài đã chọn.':'Bốc một từ từ toàn bộ DATA; hết giờ sẽ tự chấm là hết thời gian.';document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));$('km-start').disabled=!p.length;}
function refresh(){try{state=store.read();render();}catch(e){error(e);}}
function grade(kind){if(composing&&kind==='submit')return;const a=state?.active;if(!a||a.phase!=='question')return;const answer=$('km-answer').value;act(s=>C.record(s,map,a.id,a.index,answer,kind));}
function stopTimer(){clearInterval(timer);timer=null;}
// All transitions are guarded by the run ID, question index and phase.
function advance(run,index){
 const a=state?.active;
 if(!a||a.id!==run||a.index!==index||a.phase!=='feedback')return;
 stopTimer();
 const ok=act(s=>{
  const current=s.active;
  if(!current||current.id!==run||current.index!==index||current.phase!=='feedback')throw Error('Câu hỏi đã thay đổi. Hãy tải lại.');
  if(current.mode==='challenge'){
   // Each challenge remains one independent attempt/run; preserve V1 storage format.
   s.active=C.start(map,'challenge',15,1);
  }else C.next(s,run,index);
 });
 if(!ok){feedbackBlocked=true;const label=$('km-auto-next-label');if(label)label.textContent='Không thể tự chuyển. Nhấn Tiếp theo để thử lại.';}
}
function tick(){
 const a=state?.active;
 if(!a||document.hidden)return;
 if(a.phase==='feedback'){
  if(feedbackBlocked||feedbackKey!==a.id+':'+a.index)return;
  const ms=Math.max(0,feedbackDeadline-Date.now());
  const label=$('km-auto-next-label'),bar=$('km-auto-next-bar');
  if(label)label.textContent=(a.mode==='challenge'?'Tự bốc từ mới':a.index+1===a.ids.length?'Tự mở kết quả':'Tự chuyển từ tiếp theo')+' sau '+Math.ceil(ms/1000)+'s';
  if(bar)bar.style.width=(100*ms/FEEDBACK_MS)+'%';
  if(ms===0)advance(a.id,a.index);
  return;
 }
 if(a.mode!=='challenge'||a.phase!=='question')return;
 const left=Math.max(0,Math.ceil((a.deadline-Date.now())/1000));
 $('km-timer').textContent='00:'+String(left).padStart(2,'0');
 $('km-timer').classList.toggle('urgent',left<=10);
 if(left===0){stopTimer();grade('timeout');}
}
function render(){stopTimer();const sum=C.summarize(map,state.attempts);$('km-overview').replaceChildren(metric('Đã luyện',`${sum.unique}/${sum.available}`),metric('Lượt trả lời',sum.total),metric('Tỷ lệ đúng',sum.accuracy===null?'—':sum.accuracy+'%'),metric('Cần ôn lại',sum.needsReview));const a=state.active;$('km-setup').hidden=!!a;$('km-session').hidden=!a;if(!a){renderedKey='';feedbackKey='';feedbackBlocked=false;setup();return;}const rows=state.attempts.filter(x=>x.run===a.id),correct=rows.filter(x=>x.outcome==='correct').length;const word=map.get(a.ids[a.index]);$('km-session-mode').textContent=C.LABELS[a.mode]+' · '+(a.mode==='lesson'?'Bài '+a.lesson:a.mode==='random'?'Bài 01–'+a.lesson:'15 bài');$('km-position').textContent=a.phase==='done'?'Kết quả phiên':`Câu ${a.index+1} / ${a.ids.length}`;$('km-bar').style.width=(100*rows.length/a.ids.length)+'%';$('km-session-stats').textContent=`Đã chấm ${rows.length}/${a.ids.length} · Đúng ${correct} · Chưa đúng ${rows.length-correct}`;$('km-question').hidden=a.phase!=='question';$('km-feedback').hidden=a.phase!=='feedback';$('km-result').hidden=a.phase!=='done';$('km-stop').hidden=a.phase==='done';$('km-timer').hidden=a.mode!=='challenge'||a.phase!=='question';
if(a.phase==='done'){const p=$('km-result');p.replaceChildren(el('h2',`${correct}/${a.ids.length} từ đúng`),el('p',`Tỷ lệ đúng: ${Math.round(correct*100/a.ids.length)}%. Kết quả từng câu đã được lưu.`,'km-muted'));const r=el('div',null,'km-result-list');for(const t of rows){const w=map.get(t.wordId),row=el('div',null,'km-result-row');row.append(el('strong',t.expected),el('p',w?C.mean(w):t.wordId),el('p',outcome[t.outcome]+' · Bạn nhập: '+(t.answer||'—'),t.outcome==='correct'?'km-good':'km-bad'));r.append(row);}p.append(r);const actions=el('div',null,'km-actions');actions.append(btn(a.mode==='challenge'?'Bốc từ tiếp theo':'Luyện lại phạm vi này',()=>act(s=>{if(s.active?.id!==a.id)throw Error('Phiên đã thay đổi');s.active=C.start(map,a.mode,a.lesson,a.ids.length);})),btn('Chọn chế độ khác',()=>act(s=>{if(s.active?.id===a.id)s.active=null;}),'secondary'));p.append(actions);return;}
if(a.phase==='feedback'){const t=rows.find(x=>x.index===a.index),p=$('km-feedback');if(!t){error(Error('Thiếu kết quả câu hiện tại'));return;}p.classList.toggle('bad',t.outcome!=='correct');p.replaceChildren(el('h3',outcome[t.outcome],t.outcome==='correct'?'km-good':'km-bad'),el('p','Bạn nhập: '+(t.answer||'—'),'km-muted'),el('div',t.expected,'km-answer-word'));if(word){p.append(el('p',C.mean(word)+' · '+(word.typeLabel||word.type||'')));for(const ex of (word.examples||[]).slice(0,2)){p.append(el('p',ex.korean),el('p',ex.vietnamese,'km-muted'));}}if(t.outcome==='wrong')p.append(el('p','Chấm theo mục từ gốc trong DATA, không đánh giá mọi từ đồng nghĩa.','km-muted'));const key=a.id+':'+a.index;
if(feedbackKey!==key){feedbackKey=key;feedbackDeadline=t.at+FEEDBACK_MS;feedbackBlocked=false;}
const auto=el('div',null,'km-auto-next');
const label=el('p',feedbackBlocked?'Không thể tự chuyển. Nhấn Tiếp theo để thử lại.':'Tự chuyển sau 5s','km-auto-next-label');label.id='km-auto-next-label';
// Do not announce every countdown tick via the feedback live region.
label.setAttribute('aria-live','off');
const track=el('div',null,'km-auto-next-track');track.setAttribute('aria-hidden','true');const bar=el('div');bar.id='km-auto-next-bar';track.append(bar);
const actions=el('div',null,'km-actions');actions.append(btn(a.mode==='challenge'?'Bốc từ tiếp theo →':a.index+1===a.ids.length?'Xem kết quả →':'Từ tiếp theo →',()=>advance(a.id,a.index)));
auto.append(label,track,actions);p.append(auto);
if(!feedbackBlocked){timer=setInterval(tick,100);tick();}return;}
if(!word){$('km-question').hidden=true;error(Error('Từ hiện tại không còn trong DATA; kết thúc phiên để tiếp tục'));return;}const key=a.id+':'+a.index;if(renderedKey!==key){$('km-answer').value='';composing=false;renderedKey=key;}$('km-word-meta').textContent=(word.typeLabel||word.type||'Từ vựng')+' · Bài '+C.lessons(word).map(n=>String(n).padStart(2,'0')).join(', ');$('km-meaning').textContent=C.mean(word);$('km-answer').disabled=false;$('km-check').disabled=false;$('km-forgot').disabled=false;$('km-answer').focus({preventScroll:true});if(a.mode==='challenge'){timer=setInterval(tick,150);tick();}}
try{map=C.registry(typeof VOCABULARY_LEARNING==='undefined'?null:VOCABULARY_LEARNING.all);store=new C.Store(localStorage);for(let i=1;i<=15;i++){$('km-lesson').append(new Option(`Bài ${String(i).padStart(2,'0')} – ${titles[i-1]}`,i));}document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;setup();});$('km-lesson').onchange=setup;$('km-config').onsubmit=e=>{e.preventDefault();act(s=>{if(s.active)throw Error('Đang có phiên luyện');s.active=C.start(map,mode,Number($('km-lesson').value),Number($('km-count').value));});};$('km-answer').addEventListener('compositionstart',()=>composing=true);$('km-answer').addEventListener('compositionend',()=>composing=false);$('km-answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&(composing||e.isComposing||e.keyCode===229))e.preventDefault();});$('km-answer-form').onsubmit=e=>{e.preventDefault();grade('submit');};$('km-forgot').onclick=()=>grade('forgot');$('km-stop').onclick=()=>{const a=state.active;if(confirm('Kết thúc phiên? Các câu đã chấm vẫn được giữ.'))act(s=>{if(s.active?.id!==a.id)throw Error('Phiên đã thay đổi');s.active=null;});};window.addEventListener('storage',e=>{if(e.key===C.KEY||e.key===null)refresh();});window.addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick();});refresh();}catch(e){error(e);$('km-start').disabled=true;}
})();
