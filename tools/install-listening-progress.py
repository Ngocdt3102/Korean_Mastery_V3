"""Add progress assets to the existing index without replacing it."""
from pathlib import Path
import re, shutil, sys
root=Path(__file__).resolve().parent.parent
p=root/'index.html'
needed=['listening.html','css/listening-progress.css','js/listening/listen-catalog.js','js/listening/listen-engine.js','js/listening/listen-progress.js']
if not p.is_file() or any(not (root/f).is_file() for f in needed):
    sys.exit('Missing project files. Extract update into project root first.')
raw=p.read_bytes(); bom=raw.startswith(b'\xef\xbb\xbf'); text=raw.decode('utf-8-sig'); updated=text
for id in ('home','progress-view'):
    if not re.search(r'\bid\s*=\s*["\']'+id+r'["\']',text,re.I):sys.exit(f'Missing #{id}. No changes made.')
nav=re.search(r'<nav\b(?=[^>]*\bclass\s*=\s*["\'][^"\']*\bmainnav\b[^"\']*["\'])[^>]*>[\s\S]*?</nav\s*>',updated,re.I)
if not nav:sys.exit('Missing nav.mainnav. No changes made.')
old=nav.group()
if not re.search(r'href\s*=\s*["\'](?:\./)?listening\.html(?:[?#][^"\']*)?["\']',old,re.I):
    m=re.search(r'<a\b[^>]*\bhref\s*=\s*["\']#progress-view["\'][^>]*>',old,re.I);i=m.start() if m else old.lower().rfind('</nav')
    updated=updated[:nav.start()]+old[:i]+'<a href="./listening.html">Luyện nghe</a>'+old[i:]+updated[nav.end():]
assets=[('css/listening-progress.css','<link rel="stylesheet" href="./css/listening-progress.css?v=1.1">','head'),('js/listening/listen-catalog.js','<script src="./js/listening/listen-catalog.js?v=1.0"></script>','body'),('js/listening/listen-engine.js','<script src="./js/listening/listen-engine.js?v=1.1"></script>','body'),('js/listening/listen-progress.js','<script src="./js/listening/listen-progress.js?v=1.1"></script>','body')]
for path,tag,where in assets:
    if re.search(r'(?:src|href)\s*=\s*["\'](?:\./)?'+re.escape(path)+r'(?:\?[^"\']*)?["\']',updated,re.I):continue
    close=re.search(r'</'+where+r'\s*>',updated,re.I)
    if not close:sys.exit(f'Missing closing {where}. No changes made.')
    i=close.start();updated=updated[:i]+'\n'+tag+'\n'+updated[i:]
if updated==text:print('Listening progress already installed. No changes made.');sys.exit(0)
backup=root/'index.before-listening-progress.html.bak';i=1
while backup.exists():backup=root/f'index.before-listening-progress.{i}.html.bak';i+=1
shutil.copy2(p,backup);tmp=root/'index.listening-progress.tmp';tmp.write_bytes((b'\xef\xbb\xbf' if bom else b'')+updated.encode('utf-8'));tmp.replace(p)
print('OK: Listening progress installed in index.html. Backup:',backup)
