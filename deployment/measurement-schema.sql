-- Aggregates only: no visitor IDs or event-level records.
CREATE TABLE IF NOT EXISTS daily_counts (
 day TEXT NOT NULL, page TEXT NOT NULL, source TEXT NOT NULL,
 campaign TEXT NOT NULL, metric TEXT NOT NULL, total INTEGER NOT NULL DEFAULT 0,
 PRIMARY KEY (day,page,source,campaign,metric)
) WITHOUT ROWID;
