"""Safe in-place integration; default dry run. Only modifies source files, never browser storage."""
from pathlib import Path
import argparse, re, shutil, datetime, json, sys, hashlib
ROOT=Path(__file__).resolve().parent.parent
parser=argparse.ArgumentParser();parser.add_argument('--apply',action='store_true');parser.add_argument('--root',type=Path,default=ROOT);args=parser.parse_args();root=args.root.resolve()
changes={}; warnings=[]
def read(path):
    return (root/path).read_bytes().decode('utf-8-sig')
def stage(path,old,new):
    if new!=old: changes[path]=new

def inject(html, path, tag, where):
    pat=r'<(?:script|link)\b[^>]*\b(?:src|href)\s*=\s*["\'](?:\./)?'+re.escape(path)+r'(?:\?[^"\']*)?["\'][^>]*>(?:\s*</script\s*>)?'
    html=re.sub(pat,'',html,flags=re.I)
    m=re.search(r'</'+where+r'\s*>',html,re.I)
    if not m: raise ValueError('Missing closing '+where)
    if where=='body':
        # Must register before the legacy memory module's guard executes.
        legacy=re.search(r'<script\b[^>]*src\s*=\s*["\'][^"\']*js/memory/memory-dashboard\.js(?:\?[^"\']*)?["\']',html,re.I)
        if legacy:m=legacy
    return html[:m.start()]+tag+'\n'+html[m.start():]

def patch_index(old):
    for id in ['home','progress-view']:
        if not re.search(r'\bid\s*=\s*["\']'+id+r'["\']',old):raise ValueError('Missing #'+id)
    # Do not remove/reinsert on each run: preserve whitespace and exact idempotence.
    new=old
    for path,tag,where in [('css/core/section-navigation.css','<link rel="stylesheet" href="./css/core/section-navigation.css?v=1.0">','head'),('js/core/section-navigation.js','<script src="./js/core/section-navigation.js?v=1.0"></script>','body')]:
        if not re.search(r'(?:src|href)\s*=\s*["\'](?:\./)?'+re.escape(path)+r'(?:\?[^"\']*)?["\']',new):new=inject(new,path,tag,where)
    return new

def patch_dashboard(old):
    if '/* KM_SECTION_NAVIGATION_1 */' in old:return old
    replacements=[
       ("const kp=panel(p,'Tiến độ kiến thức');", "const kp=panel(p,'Tiến độ kiến thức');kp.id='knowledge-progress';"),
       ("const data=panel(p,'Sao lưu & quản lý tiến độ kiến thức');", "const data=panel(p,'Sao lưu & quản lý tiến độ kiến thức');data.id='knowledge-backup';"),
       ("const raw=snapshot();warning(p);const filters=", "const raw=snapshot();warning(p);const practiceRoot=add(p,'section');practiceRoot.id='practice-progress';add(practiceRoot,'h2','Tiến độ ôn tập – bài tập');const filters="),
       ("const filters=add(p,'div',null,'desk-filters');", "const filters=add(practiceRoot,'div',null,'desk-filters');"),
       ("const c=counts(r);metrics(p,", "const c=counts(r);metrics(practiceRoot,"),
       ("const grid=add(p,'div',null,'desk-grid');rowsByType(panel(grid,'Phân tích theo dạng'),r);", "const grid=add(practiceRoot,'div',null,'desk-grid');rowsByType(panel(grid,'Phân tích theo dạng'),r);"),
       ("const lessonP=panel(p,'Chi tiết theo bài học');", "const lessonP=panel(practiceRoot,'Chi tiết theo bài học');"),
       ("const qp=panel(p,'Danh sách câu cần xử lý');", "const qp=panel(practiceRoot,'Danh sách câu cần xử lý');"),
       ("let lesson=0,sec=", "/* KM_SECTION_NAVIGATION_1 */\n  let kmKnowledgeKind='';\n  let lesson=0,sec="),
       ("const kf=add(kp,'div',null,'desk-filters');select(kf,'Danh sách kiến thức'", "const kf=add(kp,'div',null,'desk-filters');select(kf,'Loại kiến thức',[['','Tất cả'],['vocab','Từ vựng'],['grammar','Ngữ pháp']],kmKnowledgeKind,v=>{kmKnowledgeKind=v;kpage=0;renderKnowledge();}).id='km-knowledge-kind';select(kf,'Danh sách kiến thức'"),
       ("kfilter,v=>{kfilter=v;kpage=0;renderKnowledge();});", "kfilter,v=>{kfilter=v;kpage=0;renderKnowledge();}).id='km-knowledge-status';"),
       ("const m=filtered.filter(x=>(kfilter", "const m=filtered.filter(x=>(!kmKnowledgeKind||x.kind===kmKnowledgeKind)&&(kfilter"),
    ]
    new=old
    for a,b in replacements:
        if new.count(a)!=1:
            warnings.append('study-dashboard.js: version differs; kept unchanged. Knowledge link will use shared panel without automatic kind filtering. Missing exact anchor: '+a[:80]);return old
        new=new.replace(a,b,1)
    return new

def patch_standalone(old,target):
    # Only links back to main progress; local tab buttons/routes stay intact.
    pat=r'(\bhref\s*=\s*["\'](?:\./)?index\.html#progress-view)(?:/[A-Za-z][A-Za-z0-9_-]*)?(["\'])'
    new,n=re.subn(pat,lambda m:m[1]+'/'+target+m[2],old,flags=re.I)
    if not n:
        m=re.search(r'<nav\b[^>]*>',new,re.I)
        if not m: warnings.append('No main navigation found for '+target+'; standalone page unchanged');return old
        new=new[:m.end()]+f'<a href="./index.html#progress-view/{target}">Xem tiến độ tổng hợp</a>'+new[m.end():]
    if target=='km-story-progress' and 'data-km-central-progress' not in new:
        m=re.search(r'<button\b[^>]*data-tab\s*=\s*["\']manage["\'][^>]*>[\s\S]*?</button\s*>',new,re.I)
        if m:new=new[:m.end()]+'<a data-km-central-progress href="./index.html#progress-view/km-story-progress">Xem tiến độ tổng hợp ↗</a>'+new[m.end():]
    return new

def main():
    for f in ['index.html','js/core/section-navigation.js','css/core/section-navigation.css']:
        if not (root/f).is_file():raise ValueError('Missing '+f+'; extract package to root first.')
    old=read('index.html');stage('index.html',old,patch_index(old))
    p='js/study-dashboard.js'
    if (root/p).is_file():old=read(p);stage(p,old,patch_dashboard(old))
    else:warnings.append('Missing '+p+'; knowledge filter not patched.')
    p='js/memory/memory-dashboard.js'
    if (root/p).is_file():
        old=read(p);marker='/* V1.2 — reusable section navigation. Existing study-ui router owns view selection. */'
        if marker in old:
            base,suffix=old.split(marker,1)
            if hashlib.sha256(suffix.strip().encode()).hexdigest()=='f6531019de1760bdf9a52b72d66bf90b33dfc022e811e3d1a6fcfdce25128960':stage(p,old,base.rstrip()+'\n')
            else:warnings.append('Memory navigation suffix differs; preserved. Shared module is loaded before existing dashboard, verify no conflict.')
    for p,target in [('memory.html','km-memory-progress'),('listening.html','listening-progress'),('stories.html','km-story-progress'),('story.html','km-story-progress')]:
        if (root/p).is_file():old=read(p);stage(p,old,patch_standalone(old,target))
        elif p in ('memory.html','listening.html','stories.html'):warnings.append('Not found: '+p+' (skip; rerun after installing module).')
    print(json.dumps({'mode':'apply' if args.apply else 'dry-run','changedFiles':list(changes),'warnings':warnings},ensure_ascii=False,indent=2))
    if args.apply and changes:
        backup=root/'backups'/('section-navigation-'+datetime.datetime.now().strftime('%Y%m%d-%H%M%S-%f'))
        for p in changes:
            b=backup/p;b.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(root/p,b)
        try:
            for p,new in changes.items():
                path=root/p;raw=path.read_bytes();tmp=path.with_name(path.name+'.km-nav.tmp');tmp.write_bytes((b'\xef\xbb\xbf' if raw.startswith(b'\xef\xbb\xbf') else b'')+new.encode('utf-8'));tmp.replace(path)
        except Exception:
            for p in changes:shutil.copy2(backup/p,root/p)
            raise
        print('Backup:',backup)
    print('PASS: '+('applied' if args.apply else 'preview only'))
if __name__=='__main__':
    try:main()
    except Exception as e:sys.exit('BLOCKED: '+str(e))
