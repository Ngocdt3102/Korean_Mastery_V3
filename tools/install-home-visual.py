"""Integrate visual home without replacing the user's dashboard. Default: dry run."""
from pathlib import Path
import argparse, datetime, json, re, shutil, sys
parser=argparse.ArgumentParser();parser.add_argument('--apply',action='store_true');parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parent.parent);a=parser.parse_args();root=a.root.resolve()
marker='/* KM_HOME_VISUAL_2 */'
patch='''    /* KM_HOME_VISUAL_2 */
    if (window.KMHomeVisual) {
      try {
        if (window.KMHomeVisual.render(p, { rows, all, entry, counts, secNames, inLesson, refresh: home })) return;
      } catch (error) {
        console.warn("Visual home fallback:", error);
        p.querySelector("#km-home-visual")?.remove();
      }
    }
'''
try:
    for f in ['js/dashboard/home-visual.js','css/modules/home-visual.css']:
        if not (root/f).is_file():raise ValueError('Missing package file: '+f)
    files=['index.html','js/study-dashboard.js']; old={f:(root/f).read_bytes().decode('utf-8-sig') for f in files}; js=old[files[1]]; html=old[files[0]]
    for id in ['home','desk-home','desk-progress','progress-view']:
        if not re.search(r'\bid\s*=\s*[\"\']'+id+r'[\"\']',html):raise ValueError('Missing #'+id+'; no files changed')
    if 'KM_SECTION_NAVIGATION_1' not in js:raise ValueError('Dashboard does not contain compatibility fix KM_SECTION_NAVIGATION_1. No files changed.')
    if marker not in js:
        start=re.search(r'\bfunction\s+home\s*\(\s*\)\s*\{',js); end=re.search(r'\bfunction\s+progress\s*\(',js)
        if not start or not end or end.start()<=start.end():raise ValueError('Unrecognized home/progress functions')
        chunk=js[start.end():end.start()];m=re.search(r'const\s+rows\s*=\s*snapshot\(\)\s*,\s*c\s*=\s*counts\(rows\)\s*;\s*warning\(p\)\s*;',chunk)
        if not m:raise ValueError('Unrecognized home snapshot anchor; no files changed')
        idx=start.end()+m.end();js=js[:idx]+'\n'+patch+js[idx:]
    for path,tag,target in [('css/modules/home-visual.css','<link rel="stylesheet" href="./css/modules/home-visual.css?v=2.0">','head'),('js/dashboard/home-visual.js','<script src="./js/dashboard/home-visual.js?v=2.0"></script>','body')]:
        pattern=r'<(?:link|script)\b[^>]*\b(?:href|src)\s*=\s*[\"\'](?:\./)?'+re.escape(path)+r'(?:\?[^\"\']*)?[\"\'][^>]*>'
        if re.search(pattern,html,re.I):continue
        if target=='body':m=re.search(r'<script\b[^>]*\bsrc\s*=\s*[\"\'](?:\./)?js/study-dashboard\.js(?:\?[^\"\']*)?[\"\'][^>]*>',html,re.I)
        else:m=re.search(r'</head\s*>',html,re.I)
        if not m:raise ValueError('Missing integration anchor: '+target)
        html=html[:m.start()]+tag+'\n'+html[m.start():]
    # Modernize the cache key of the patched dashboard only.
    html=re.sub(r'((?:src)\s*=\s*[\"\'](?:\./)?js/study-dashboard\.js)(?:\?[^\"\']*)?([\"\'])',r'\g<1>?v=home-2.0\2',html,flags=re.I)
    new={files[0]:html,files[1]:js}; changes=[f for f in files if new[f]!=old[f]]
    print(json.dumps({'mode':'apply' if a.apply else 'dry-run','changedFiles':changes,'storageChanges':False},ensure_ascii=False,indent=2))
    if a.apply and changes:
        backup=root/'backups'/('home-visual-'+datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f'))
        for f in changes:
            dest=backup/f;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/f,dest)
        try:
            for f in changes:(root/f).write_bytes(new[f].encode('utf-8'))
        except Exception:
            for f in changes:shutil.copy2(backup/f,root/f)
            raise
        print('Backup: '+str(backup))
    print('PASS: '+('applied' if a.apply else 'preview only'))
except Exception as e:
    print('BLOCKED: '+str(e));sys.exit(1)
