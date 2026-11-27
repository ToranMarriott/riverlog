const { Pool } = require("pg");

const pool = new Pool({
    host: "localhost",
    port: 5432,
    database: process.env["NODE_ENV"] === "test" ? "riverlog_TEST" : "riverlog",
});

module.exports = { pool };
