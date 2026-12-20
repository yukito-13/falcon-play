import {getChatGPTUser} from '../../chatgpt-auth'
import {env} from 'cloudflare:workers'
import {processLesson} from './session'
export const dynamic='force-dynamic'
export async function POST(req:Request){
 if(req.headers.get('x-falcon')!=='game'||!req.headers.get('content-type')?.startsWith('application/json'))return new Response(null,{status:403})
 const body=await req.json().catch(()=>null) as any
 if(!body||!env.DB)return new Response(null,{status:400})
 const host=['start','board','end'].includes(body.action)?(await getChatGPTUser())?.userId:undefined
 return processLesson(env.DB,body,host)
}
