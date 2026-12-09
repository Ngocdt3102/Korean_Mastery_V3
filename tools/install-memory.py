from pathlib import Path
import re, shutil, sys
root=Path(__file__).resolve().parent.parent
p=root/'index.html'
assets=[('css/memory.css','<link rel="stylesheet" href="./css/memory.css?v=1.0">','head'),('js/memory/memory-core.js','<script src="./js/memory/memory-core.js?v=1.0"></script>','body'),('js/memory/memory-dashboard.js','<script src="./js/memory/memory-dashboard.js?v=1.0"></script>','body')]
if not p.is_file() or any(not (root/f).is_file() for f in ['memory.html','js/memory/memory-ui.js',*(a[0] for a in assets)]):sys.exit('BLOCKED: Extract ZIP to project root first.')
raw=p.read_bytes(); old=raw.decode('utf-8-sig'); new=old; nl='\r\n' if '\r\n' in old else '\n'
for id in ['home','progress-view']:
 if not re.search(r'\bid\s*=\s*["\']'+id+r'["\']',new,re.I):sys.exit('BLOCKED: missing #'+id+'; index not changed.')
if not re.search(r'<script\b[^>]*\bsrc\s*=\s*["\'][^"\']*data/learning/vocabulary-learning\.js(?:\?[^"\']*)?["\']',new,re.I):sys.exit('BLOCKED: missing Vocabulary Registry script; index not changed.')
nav=re.search(r'<nav\b(?=[^>]*\bclass\s*=\s*["\'][^"\']*\bmainnav\b[^"\']*["\'])[^>]*>[\s\S]*?</nav\s*>',new,re.I)
if not nav:sys.exit('BLOCKED: missing nav.mainnav; index not changed.')
s=nav.group()
if not re.search(r'href\s*=\s*["\'](?:\./)?memory\.html(?:[?#][^"\']*)?["\']',s,re.I):
 m=re.search(r'<a\b[^>]*\bhref\s*=\s*["\']#progress-view["\'][^>]*>',s,re.I); i=m.start() if m else s.lower().rfind('</nav');new=new[:nav.start()]+s[:i]+'<a href="./memory.html">Luyện viết</a>'+s[i:]+new[nav.end():]
for f,tag,where in assets:
 if re.search(r'(?:src|href)\s*=\s*["\'](?:\./)?'+re.escape(f)+r'(?:\?[^"\']*)?["\']',new,re.I):continue
 m=re.search(r'</'+where+r'\s*>',new,re.I)
 if not m:sys.exit('BLOCKED: missing closing '+where+'; index not changed.')
 i=m.start();new=new[:i]+nl+tag+nl+new[i:]
if old==new:print('PASS: Memory Lab already installed.');sys.exit(0)
b=root/'index.before-memory.html.bak';i=1
while b.exists():b=root/f'index.before-memory.{i}.html.bak';i+=1
shutil.copy2(p,b);tmp=root/'index.memory.tmp';tmp.write_bytes((b'\xef\xbb\xbf' if raw.startswith(b'\xef\xbb\xbf') else b'')+new.encode('utf-8'));tmp.replace(p);print('PASS: Installed Memory Lab. Backup:',b)
