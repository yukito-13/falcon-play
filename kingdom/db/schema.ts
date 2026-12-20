import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';
export const heroes=sqliteTable('heroes',{owner:text('owner').primaryKey(),handle:text('handle').notNull().unique(),guild:text('guild').notNull(),done:integer('done').notNull(),loot:integer('loot').notNull()});
export const lessons=sqliteTable('lessons',{
 code:text('code').primaryKey(), host:text('host').notNull().unique(),
 ends:integer('ends').notNull(), goal:integer('goal').notNull()
});
export const seats=sqliteTable('seats',{
 token:text('token').primaryKey(),room:text('room').notNull().references(()=>lessons.code,{onDelete:'cascade'}),
 number:integer('number').notNull(),solved:integer('solved').notNull().default(0),
 quest:integer('quest').notNull(),help:integer('help').notNull().default(0)
});
