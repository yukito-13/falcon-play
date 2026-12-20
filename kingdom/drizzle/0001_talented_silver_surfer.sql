CREATE TABLE `lessons` (
	`code` text PRIMARY KEY NOT NULL,
	`host` text NOT NULL,
	`ends` integer NOT NULL,
	`goal` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `lessons_host_unique` ON `lessons` (`host`);--> statement-breakpoint
CREATE TABLE `seats` (
	`token` text PRIMARY KEY NOT NULL,
	`room` text NOT NULL,
	`number` integer NOT NULL,
	`solved` integer DEFAULT 0 NOT NULL,
	`quest` integer NOT NULL,
	`help` integer DEFAULT 0 NOT NULL,
	FOREIGN KEY (`room`) REFERENCES `lessons`(`code`) ON UPDATE no action ON DELETE cascade
);
