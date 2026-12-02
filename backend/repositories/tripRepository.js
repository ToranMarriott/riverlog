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

const remove = async (id) => {
  const result = await pool.query(`DELETE FROM trips WHERE id = $1;`, [id]);
  if (result.rowCount === 0) {
    return "Trip does not exist";
  }
  return "Trip deleted successfully!";
};

const favorite = async (id, status) => {
  const result = await pool.query(
    `UPDATE trips SET favorited = $1 WHERE id = $2;`,
    [status, id],
  );
  if (result.rowCount === 0) {
    return "Trip does not exist";
  }
  if (status === true) {
    return "Successfully favorited trip";
  } else {
    return "Successfully unfavorited trip";
  }
};

module.exports = {
  all,
  create,
  remove,
  favorite,
};
