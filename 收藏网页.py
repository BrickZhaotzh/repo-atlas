"""逐行接收 JSON 数据，保留历次摘要。此脚本不联网。"""
from urllib.parse import urlsplit,urlunsplit,unquote_plus
from datetime import datetime
from pathlib import Path
import hashlib,json,re,sys
folder=Path(__file__).resolve().parent/'网页'
statuses=['已阅读','仅链接','访问受限']
def clean(url):
    if not url or any(c.isspace() or not c.isprintable() or c in '<>"\\' for c in url):
        raise ValueError('地址格式错误')
    u=urlsplit(url)
    if u.scheme not in ('http','https') or not u.hostname or u.username is not None:
        raise ValueError('仅支持不含凭据的 HTTP(S) 地址')
    host=u.hostname.lower()
    if ':' in host:host='['+host+']'
    if u.port is not None and u.port!={'http':80,'https':443}[u.scheme]:host+=':'+str(u.port)
    query=[]
    for part in u.query.split('&'):
        key=unquote_plus(part.partition('=')[0]).lower()
        if not part or key.startswith('utm_') or key in ('fbclid','gclid','msclkid'):continue
        if re.search('token|password|secret|session|signature|api.key|^key$|^sig$|^auth$|^code$|credential',key):
            raise ValueError('请先移除敏感参数')
        query.append(part)
    if re.search('token=|password=|secret=|session=',unquote_plus(u.fragment),re.I):
        raise ValueError('请先移除敏感片段')
    return urlunsplit((u.scheme,host,u.path or '/','&'.join(query),u.fragment))
def save(data):
    url=clean(data['url'])
    fields={k:data.get(k,'').strip() for k in ['title','tags','summary','usage','status']}
    if fields['status'] not in statuses:raise ValueError('阅读状态错误')
    if fields['status']=='已阅读' and not (fields['summary'] and fields['title']):raise ValueError('已阅读需标题和摘要')
    fields['title']=fields['title'] or urlsplit(url).hostname
    p=folder/(hashlib.sha256(url.encode()).hexdigest()+'.jsonl')
    if p.is_symlink():raise ValueError('无效路径')
    if p.exists():
        old=json.loads(p.read_text(encoding='utf8').splitlines()[-1])
        if old['url']!=url:raise ValueError('记录与地址不符')
        if all(old[k]==v for k,v in fields.items()):print('已收藏',p.name);return
    with p.open('a',encoding='utf8') as f:
        print(json.dumps(dict(url=url,date=datetime.now().isoformat(timespec='seconds'),**fields),ensure_ascii=False),file=f)
    print('已追加',p.name)
if __name__=='__main__':
    failed=False
    for i,line in enumerate(sys.stdin,1):
        if not line.strip():continue
        try:save(json.loads(line))
        except (ValueError,KeyError,TypeError,AttributeError,OSError) as err:
            failed=True
            print('第',i,'行未登记',type(err).__name__,file=sys.stderr)
    sys.exit(int(failed))
