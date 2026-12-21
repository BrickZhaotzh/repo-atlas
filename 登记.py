"""仅在本地登记 GitHub 项目，不下载或执行仓库代码。"""
from pathlib import Path
from datetime import date
from urllib.parse import urlsplit
import re
import sys

root = Path(__file__).resolve().parent

def register(url):
    u = urlsplit(url)
    parts = u.path.strip('/').split('/')
    if (u.scheme != 'https' or u.netloc.lower() != 'github.com' or len(parts) < 2
        or u.query or any(c.isspace() or not c.isprintable() for c in url)):
        raise SystemExit('请提供不带查询参数的 GitHub HTTPS 链接。')
    owner, repo = parts[0], parts[1].removesuffix('.git')
    if not re.fullmatch(r'[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*',owner) or not re.fullmatch(r'[A-Za-z0-9_.-]+',repo) or repo in ('.','..'):
        raise SystemExit('请检查作者和仓库名。')
    folder = root / '仓库' / (owner+'--'+repo).lower()
    note = folder / '记录.md'
    index = root / '仓库数据.md'
    content = index.read_text(encoding='utf8')
    link = note.relative_to(root).as_posix()
    if folder.is_symlink() or folder.exists() or link in content:
        raise SystemExit('已有记录或目录，请核对并追加复验：'+str(folder))
    marker = '\n\n## 如何使用'
    if content.count(marker) != 1:
        raise SystemExit('请检查索引格式。')
    project = owner+'/'+repo
    template = (root/'记录模板.md').read_text(encoding='utf8')
    entry = template.replace('{{项目}}',project).replace('{{日期}}',date.today().isoformat()).replace('{{链接}}',url)
    row = f'| [{project}]({link}) | 待整理 | 待验证 | — | — | — |\n'
    folder.mkdir()
    with note.open('x',encoding='utf8') as f:
        f.write(entry)
    with index.open('r+',encoding='utf8') as f:
        if f.read() != content:
            raise SystemExit('索引已变化，请手动补录：'+str(note))
        f.seek(0)
        f.write(content.replace(marker,'\n'+row.rstrip()+marker))
        f.truncate()
    print(note)

if __name__ == '__main__':
    if len(sys.argv) < 2:
        raise SystemExit('用法：python3 登记.py GitHub链接 [更多链接]')
    for url in sys.argv[1:]:
        register(url)
