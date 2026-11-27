const { pool } = require("../db.js");

const all = async () => {
    const trips = await pool.query("SELECT * FROM trips ORDER BY id ASC;");
    return trips.rows;
};

const create = async (newTrip) => {
    await pool.query(
        `INSERT INTO trips 
            (river_name, difficulty, date, notes) 
        VALUES 
            ($1, $2, $3, $4)
        ;`,
        [newTrip.river_name, newTrip.difficulty, newTrip.date, newTrip.notes],
    );
    return `${newTrip.river_name} trip added successfully!`;
};

module.exports = {
    all,
    create,
};
