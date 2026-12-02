const express = require("express");
const cors = require("cors");
const {
  all,
  create,
  remove,
  favorite,
} = require("./repositories/tripRepository");

const app = express();
app.use(express.json());
app.use(cors());

app.get("/trips", async (req, res) => {
  res.send(await all());
});

app.post("/trips", async (req, res) => {
  const allowedGrades = [1, 2, 3, 4, 5, 6];
  if (
    !req.body.river_name ||
    !allowedGrades.includes(Number(req.body.difficulty)) ||
    !req.body.date
  ) {
    return res.status(400).send("Missing required fields");
  }
  res.status(201).send(await create(req.body));
});

app.delete("/trips/:id", async (req, res) => {
  const result = await remove(req.params.id);
  if (result === "Trip does not exist") {
    res.status(404);
  }
  res.send(result);
});

app.patch("/trips/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).send("Trip id must be a number");
  } else if (typeof req.body.favorited !== "boolean") {
    return res.status(400).send("Favorited parameter must be a boolean");
  }
  const result = await favorite(id, req.body.favorited);
  if (result === "Trip does not exist") {
    res.status(404);
  }
  res.send(result);
});

module.exports = {
  app,
};
