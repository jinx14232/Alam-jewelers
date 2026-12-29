ALTER TABLE products 
ADD COLUMN availability TEXT NOT NULL DEFAULT 'in_stock'
CHECK (availability IN ('in_stock', 'made_to_order'));

ALTER TABLE bars 
ADD COLUMN availability TEXT NOT NULL DEFAULT 'in_stock'
CHECK (availability IN ('in_stock', 'out_of_stock'));