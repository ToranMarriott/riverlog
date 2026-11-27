const fs = require("node:fs");
const path = require("node:path");
const { pool } = require("../../db.js");

const resetDb = async () => {
    const sql = fs.readFileSync(
        path.join(__dirname, "../../seeds/riverlog_seed.sql"),
        "utf8",
    );
    await pool.query(sql);
};

module.exports = resetDb;
