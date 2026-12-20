CREATE TABLE `heroes` (
	`owner` text PRIMARY KEY NOT NULL,
	`handle` text NOT NULL,
	`guild` text NOT NULL,
	`done` integer NOT NULL,
	`loot` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `heroes_handle_unique` ON `heroes` (`handle`);