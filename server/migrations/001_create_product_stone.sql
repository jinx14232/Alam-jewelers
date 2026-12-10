CREATE TABLE product_stones (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    carat REAL NOT NULL CHECK(carat > 0),

    FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE CASCADE
);