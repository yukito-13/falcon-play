import json,subprocess,io,contextlib
src=open('dist/game.js').read()
js=src[src.index('const quests='):src.index('function showTab')]+src[src.index('const zones='):src.index('const loot=')]
data=json.loads(subprocess.check_output(['node','-e',js+';console.log(JSON.stringify([quests,wiki]))']))
def run(code):
 out=io.StringIO()
 with contextlib.redirect_stdout(out):exec(code,{})
 return out.getvalue().strip()
for i,q in enumerate(data[0]):
 for t in q['questions']:
  a=t.get('result') if 'result' in t else t['a'][t['correct']]
  r=run(t['code'].replace('?',a))
  if i==2:r=str(len(r.splitlines()))
  if q.get('mode')!='fix':assert r==a,(i,r,a)
  else:assert r=='Open' or r==t['code'].split('# ')[1]
  if 'wrong' in t:assert a not in map(str,t['wrong'])
for w in data[1]:assert run(w[3])==w[4],w
print(len(data[0]),sum(len(q['questions']) for q in data[0]),len(data[1]))
