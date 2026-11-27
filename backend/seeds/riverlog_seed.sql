DROP TABLE IF EXISTS trips;

CREATE TABLE trips (
    id SERIAL PRIMARY KEY,
    river_name TEXT NOT NULL,
    difficulty INT CHECK (difficulty IN (1, 2, 3, 4, 5, 6)) NOT NULL,
    date DATE NOT NULL,
    notes TEXT,
    favorited BOOLEAN NOT NULL DEFAULT false
);

INSERT INTO trips (river_name, difficulty, date, notes, favorited) VALUES 
    ('Tryweryn', 4, '2026-11-21', 'Great water levels', true), 
    ('Dart', 3, '2026-11-14', 'Paddled the loop', DEFAULT), 
    ('Wye', 2, '2026-11-07', NULL, DEFAULT);