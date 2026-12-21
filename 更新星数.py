import json,re,subprocess,pathlib,datetime,concurrent.futures
root=pathlib.Path(__file__).resolve().parent
file=root/'热度快照.json'
data=json.loads(file.read_text()) if file.exists() else {}
names=re.findall(r'\[([\w.-]+/[\w.-]+)\]\(', (root/'README.md').read_text())
def fetch(name):
 url='https://github.com/'+name
 try:
  html=subprocess.check_output(['curl','-q','-fsSL','--proto','=https','--max-time','15','--max-filesize','7000000','--compressed',url]).decode()
  match=re.search(r'"stargazerCount":(\d+)',html) or re.search(r'title="([\d,]+) users starred',html)
  if match:return (url,dict(stars=int(match[1].replace(',','')),date=str(datetime.date.today())))
 except Exception:pass
 print('未更新',name,flush=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(6) as pool:
  fresh=dict(filter(None,pool.map(fetch,set(names))))
 data.update(fresh)
 print(len(names),len(fresh),len(data))
 if fresh:
  tmp=file.with_suffix('.tmp')
  tmp.write_text(json.dumps(data,indent=2,sort_keys=True))
  tmp.replace(file)
