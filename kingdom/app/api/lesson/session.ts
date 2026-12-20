type Lesson={code:string,ends:number,goal:number}
const send=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
export async function processLesson(db:D1Database,b:any,host?:string){
 const now=Date.now(), action=b.action
 const gone=()=>send({error:'closed'},410)
 const invalid=()=>send({error:'invalid'},400)
 if(['start','board','end'].includes(action)){
  if(!host)return send({error:'signin'},401)
  if(action==='start'){
   if(![1,2,3,4,5,6].includes(b.goal))return invalid()
   await db.prepare('DELETE FROM lessons WHERE ends<=?').bind(now).run()
   for(let i=0;i<3;i++){
    const code=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)
    await db.prepare('INSERT OR IGNORE INTO lessons(code,host,ends,goal) VALUES(?,?,?,?)').bind(code,host,now+2700000,b.goal).run()
    const room=await db.prepare('SELECT code,ends,goal FROM lessons WHERE host=?').bind(host).first<Lesson>()
    if(room)return send({...room,now})
   }
   return send({error:'busy'},503)
  }
  if(action==='end'){
   await db.prepare('DELETE FROM lessons WHERE host=? AND code=?').bind(host,b.code).run()
   return send({ended:true})
  }
  const room=await db.prepare('SELECT code,ends,goal FROM lessons WHERE host=? AND ends>?').bind(host,now).first<Lesson>()
  if(!room)return gone()
  const rows=await db.prepare('SELECT number,quest,solved,help FROM seats WHERE room=? ORDER BY help DESC,number').bind(room.code).all()
  return send({...room,now,rows:rows.results})
 }
 if(typeof b.code!=='string'||!/^\d{6}$/.test(b.code)||!Number.isInteger(b.quest)||b.quest<1||b.quest>36)return invalid()
 if(typeof b.token!=='string'||!/^[a-f0-9-]{36}$/.test(b.token))return invalid()
 const room=await db.prepare('SELECT code,ends,goal FROM lessons WHERE code=? AND ends>?').bind(b.code,now).first<Lesson>()
 if(!room)return gone()
 if(action==='join'){
  await db.prepare('INSERT OR IGNORE INTO seats(token,room,number,quest) SELECT ?,?,count(*)+1,? FROM seats WHERE room=? HAVING count(*)<50').bind(b.token,b.code,b.quest,b.code).run()
 }else if(action==='progress'){
  if(typeof b.help!=='boolean'||!Number.isSafeInteger(b.solved)||b.solved<0||b.solved>=2**36)return invalid()
  await db.prepare('UPDATE seats SET quest=?,help=?,solved=solved | ? WHERE token=? AND room=?').bind(b.quest,+b.help,b.solved,b.token,b.code).run()
 }else return invalid()
 const seat=await db.prepare('SELECT number,solved,help FROM seats WHERE token=? AND room=?').bind(b.token,b.code).first()
 return seat?send({...room,...seat,now}):action==='join'?send({error:'full'},409):gone()
}
