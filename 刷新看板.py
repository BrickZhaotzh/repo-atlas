from pathlib import Path
import json
from 收藏网页 import clean, folder, statuses
from urllib.parse import unquote, urlsplit
from urllib.parse import quote
from datetime import datetime
import re, tempfile, base64
root=Path(__file__).resolve().parent
states=['待验证','仅审阅','受阻','未通过','部分通过','通过']
def table(file,n):
    for line in (root/file).read_text(encoding='utf8').split('\n## 如何使用',1)[0].splitlines():
        if not line.startswith('|'):continue
        cols=[s.strip() for s in line.strip()[1:-1].split('|')]
        if cols[0] in ['项目','要解决的问题'] or re.fullmatch('[-: ]+',cols[0]):continue
        if len(cols)!=n: raise ValueError(file+' 表格列数有误 '+line[:70])
        yield cols
def local(path):
    p=(root/path).resolve()
    if not p.is_relative_to((root/'仓库').resolve()) or p.name!='记录.md' or not p.is_file():
        raise ValueError('无效记录 '+path)
    return quote(p.relative_to(root).as_posix())
def link(cell):
    m=re.fullmatch(r'\[([^\]]+)\]\(([^)]+)\)',cell)
    if not m: raise ValueError('项目链接格式错误 '+cell)
    return m[1],local(m[2])
from 分类 import classify,rules
items=[]
seen=set()
for title,usage,state,sha,date,summary in table('仓库数据.md',6):
    name,path=link(title)
    if not re.fullmatch(r'[a-zA-Z0-9-]+/[a-zA-Z0-9._-]+',name) or name.lower() in seen or state not in states:
        raise ValueError('请检查项目名、重复项或状态 '+title)
    seen.add(name.lower())
    cat,tags=classify(usage,name+' '+summary)
    body=(root/unquote(path)).read_text(encoding='utf8')
    added=re.search(r'收录日期\D{0,6}(\d{4}-\d\d-\d\d)',body)
    replay=(root/unquote(path)).parent/'梯度下降回放.html'
    demo=quote(replay.relative_to(root).as_posix()) if replay.is_file() and not replay.is_symlink() else ''
    items.append(dict(kind='repos',demo=demo,name=name,cat=cat,tags=tags,status=state,version=sha,date=date,added=added[1] if added else '',summary=summary,local=path,url='https://github.com/'+name,body=body))
for f in sorted(folder.glob('*.jsonl')):
    history=[json.loads(line) for line in f.read_text(encoding='utf8').splitlines() if line.strip()]
    x=history[-1]
    url=clean(x['url'])
    if x['status'] not in statuses:raise ValueError(f.name)
    cat,tags=classify(x['tags'],x['title']+' '+x['summary'])
    items.append(dict(kind='web',name=x['title'],cat=cat,tags=tags,status=x['status'],date=x['date'][:10],added=history[0]['date'],summary=x['summary'],url=url,host=urlsplit(url).hostname,history=history[::-1]))
for issue,how,limits,source in table('经验库.md',4):
    label,path=link(source) if re.fullmatch(r'\[([^\]]+)\]\(([^)]+)\)',source) else (source,'')
    ref=next((i for i in items if path and i.get('local')==path),{})
    items.append(dict(kind='notes',name=issue,cat=ref.get('cat','待分类'),tags=label,status='',summary=how,body=limits,local=path,added=ref.get('added',''),date=ref.get('date','')))
snapshot=root/'热度快照.json'
heat=json.loads(snapshot.read_text()) if snapshot.exists() else {}
for item in items:
    if item['kind']=='repos' and item['url'] in heat:item['heat']=heat[item['url']]
data=dict(items=items,categories=list(rules),updated=datetime.now().strftime('%Y-%m-%d %H:%M'))
template=(root/'看板模板.html').read_text(encoding='utf8')
# Bundle the illustration library and approved artwork for offline use.
illustrations=(root/'印刷封面.js').read_text(encoding='utf8')
recipes=json.loads((root/'封面构图.json').read_text(encoding='utf8'))
sample=base64.b64encode((root/'封面样稿/04.webp').read_bytes()).decode()
illustrations=illustrations.replace('__RECIPES__',json.dumps(recipes,ensure_ascii=False).replace('<',r'\u003c')).replace('__LEONARDO__',sample)
assert template.count('__ILLUSTRATIONS__')==1
template=template.replace('__ILLUSTRATIONS__',illustrations)
assert template.count('__DATA__')==1
page=template.replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('<',r'\u003c'))
with tempfile.NamedTemporaryFile('w',dir=root,encoding='utf8',delete=False) as f:f.write(page)
Path(f.name).replace(root/'收藏看板.html')
print({k:sum(i['kind']==k for i in items) for k in ['repos','web','notes']})

# GitHub 阅读版和离线看板共用同一批记录。
def write_catalog():
    groups = {}
    for item in items:
        if item['kind'] == 'repos':
            groups.setdefault(item['cat'], []).append(item)
    lines = ['# 收藏索引', '', '[返回首页](README.md) · [验证状态说明](仓库数据.md#怎样读结论)', '']
    categories = sorted(groups, key=lambda c: -len(groups[c]))
    for cat in categories:
        lines.append(f"- [{cat}](#{cat.lower().replace(' ', '-')}) · {len(groups[cat])} 项")
    for cat in categories:
        lines.extend(['', '## ' + cat, ''])
        for r in sorted(groups[cat], key=lambda x: x['name'].lower()):
            desc = r['summary'] if r['summary'] != '—' else r['tags']
            lines.extend([f"- **[{r['name']}]({unquote(r['local'])})** · {r['status']}<br>", '  ' + desc, ''])
        lines.append('[回到分类目录](#收藏索引)')
    (root/'收藏索引.md').write_text('\n'.join(lines)+'\n', encoding='utf8')

write_catalog()
