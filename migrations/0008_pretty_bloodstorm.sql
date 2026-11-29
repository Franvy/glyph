CREATE TABLE `wishes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`text` text NOT NULL,
	`author` text DEFAULT '' NOT NULL,
	`stamp` text DEFAULT 'star' NOT NULL,
	`stars` integer DEFAULT 0 NOT NULL,
	`hidden` integer DEFAULT 0 NOT NULL,
	`ip_hash` text DEFAULT '' NOT NULL,
	`created_at` integer NOT NULL,
	CONSTRAINT "wishes_text_len" CHECK(length("wishes"."text") >= 1 AND length("wishes"."text") <= 60),
	CONSTRAINT "wishes_author_len" CHECK(length("wishes"."author") <= 16),
	CONSTRAINT "wishes_stamp_known" CHECK("wishes"."stamp" IN ('cat', 'star', 'fish', 'bell')),
	CONSTRAINT "wishes_stars_non_negative" CHECK("wishes"."stars" >= 0),
	CONSTRAINT "wishes_hidden_bool" CHECK("wishes"."hidden" IN (0, 1)),
	CONSTRAINT "wishes_created_at_positive" CHECK("wishes"."created_at" > 0)
);
--> statement-breakpoint
CREATE INDEX `wishes_visible_idx` ON `wishes` (`hidden`,`id`);--> statement-breakpoint
CREATE INDEX `wishes_rate_idx` ON `wishes` (`ip_hash`,`created_at`);