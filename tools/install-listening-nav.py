"""Idempotently add Listening to the actual project's main navigation. No other JS/CSS edits."""
from pathlib import Path
import re, shutil, sys
root=Path(__file__).resolve().parent.parent
p=root/'index.html'
if not p.is_file() or not (root/'listening.html').is_file():
    sys.exit('Missing index.html or listening.html. Extract ZIP into project root first.')
raw=p.read_bytes(); bom=raw.startswith(b'\xef\xbb\xbf'); text=raw.decode('utf-8-sig')
# Match the existing Study Desk navigation (class attribute, any attribute order).
nav=re.search(r'<nav\b(?=[^>]*\bclass\s*=\s*["\'][^"\']*\bmainnav\b[^"\']*["\'])[^>]*>[\s\S]*?</nav\s*>',text,re.I)
if not nav:
    sys.exit('Cannot find nav.mainnav. No changes made. Add <a href="./listening.html">Luyện nghe</a> inside the main navigation manually.')
old=nav.group(); link='<a href="./listening.html">Luyện nghe</a>'
if re.search(r'href\s*=\s*["\'](?:\./)?listening\.html(?:[?#][^"\']*)?["\']',old,re.I):
    print('Listening link already present. No changes made.');sys.exit(0)
# Insert before existing progress tab if available; otherwise append to the mainnav.
progress=re.search(r'<a\b[^>]*\bhref\s*=\s*["\']#progress-view["\'][^>]*>',old,re.I)
i=progress.start() if progress else old.lower().rfind('</nav')
new=old[:i]+link+old[i:]
updated=text[:nav.start()]+new+text[nav.end():]
backup=root/'index.before-listening.html.bak';k=1
while backup.exists():backup=root/f'index.before-listening.{k}.html.bak';k+=1
shutil.copy2(p,backup)
tmp=root/'index.listening.tmp';tmp.write_bytes((b'\xef\xbb\xbf' if bom else b'')+updated.encode('utf-8'));tmp.replace(p)
print('OK: added Listening to main navigation.')
print('Backup:',backup)
