import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core';
export const heroes=sqliteTable('heroes',{owner:text('owner').primaryKey(),handle:text('handle').notNull().unique(),guild:text('guild').notNull(),done:integer('done').notNull(),loot:integer('loot').notNull()});
