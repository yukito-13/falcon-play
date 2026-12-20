import {processLesson} from '../app/api/lesson/session.ts';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const memory=new DatabaseSync(':memory:');
memory.exec(readFileSync('drizzle/0001_talented_silver_surfer.sql','utf8'));
const db={prepare(sql){const s=memory.prepare(sql);return {bind(...args){return {first:async()=>s.get(...args),run:async()=>s.run(...args),all:async()=>({results:s.all(...args)})}}}}};
const run=async (action,data={},host,status=200)=>{
 const res=await processLesson(db,{action,...data},host);
 assert.equal(res.status,status,action);return res.json()
};
await run('start',{goal:3},undefined,401);
const {code}=await run('start',{goal:3},'teacher');
assert.equal((await run('start',{goal:2},'teacher')).code,code);
const users=Array.from({length:50},()=>({code,token:crypto.randomUUID(),quest:1}));
const list=await Promise.all(users.map(s=>run('join',s)));
assert.equal(new Set(list.map(x=>x.number)).size,50);
await run('join',{...users[0],token:crypto.randomUUID()},undefined,409);
assert.equal((await run('join',users[0])).number,1);
await Promise.all(users.map((s,i)=>run('progress',{...s,solved:2**35,quest:36,help:i===42})));
await run('progress',{...users[42],solved:1,help:true});
const board=await run('board',{},'teacher');
assert.equal(board.rows.length,50);assert.equal(board.rows[0].number,43);
assert.equal(board.rows[0].solved,2**35+1);assert.equal(board.rows[0].token,undefined);
await run('board',{},'other',410);
await run('end',{code},'teacher');
assert.equal(memory.prepare('SELECT count(*) n FROM seats').get().n,0);
await run('join',users[0],undefined,410);
console.log('50 seats, overflow, resume, help, high quest, isolation, cleanup OK')
