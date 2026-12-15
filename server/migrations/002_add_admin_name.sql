ALTER TABLE admin
ADD COLUMN name TEXT NOT NULL DEFAULT 'Admin';

UPDATE admin
SET name = 'Hassan'
WHERE id = 1;