import {getChatGPTUser} from '../../chatgpt-auth'
import {env} from 'cloudflare:workers'
export const dynamic='force-dynamic'
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
async function handle(req:Request){
 const u=await getChatGPTUser()
 if(!u)return reply({guest:true},401)
 const db=env.DB
 if(!db)return reply({},503)
 if(req.method==='POST'){
 if(req.headers.get('x-falcon')!=='game'||!req.headers.get('content-type')?.startsWith('application/json'))return reply({},403)
 const b=await req.json() as any
 if(!b||!Number.isInteger(b.done)||b.done<0||b.done>36||!Number.isInteger(b.loot)||b.loot<0||b.loot>7)return reply({},400)
 if(b.register){
 if(!/^(Falcon|Knight|Wizard|Ranger|Adventurer)-[0-9]{4}$/.test(b.handle)||!/^([5-9]|10|11)[A-D]$/.test(b.guild))return reply({},400)
 const result=await db.prepare('INSERT OR IGNORE INTO heroes(owner,handle,guild,done,loot) VALUES(?,?,?,?,?)').bind(u.userId,b.handle,b.guild,b.done,b.loot).run()
 if(!result.meta.changes)return reply({},409)
 }else await db.prepare('UPDATE heroes SET done=max(done,?),loot=loot | ? WHERE owner=?').bind(b.done,b.loot,u.userId).run()
 }
 return reply(await db.prepare('SELECT handle,guild,done,loot FROM heroes WHERE owner=?').bind(u.userId).first())
}
export {handle as GET,handle as POST}
