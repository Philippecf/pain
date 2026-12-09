import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";
import { json } from "express";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());
app.use(json());

const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

app.get("/pains", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM pains");
  res.json(rows);
});

app.get("/pains/:id", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, ingredients, img_url FROM pains WHERE id=$1",
    [Number(req.params.id)],
  );
  res.json(rows[0]);
});

app.delete("/pains/:id", async (req, res) => {
  const { rows } = await db.query("DELETE FROM pains WHERE id=$1", [
    Number(req.params.id),
  ]);
  res.json(rows[0]);
});

app.post("/pains", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO pains (name,ingredients, img_url) VALUES ($1, $2, $3)`,
    [req.body.name, req.body.ingredients, req.body.img_url],
  );

  res.json(rows);
});

app.put("/pains/:id", async (req, res) => {
  const { id } = req.params;
  const { name, ingredients, img_url } = req.body;
  const { rows } = await db.query(
    `UPDATE pains SET name=$1, ingredients=$2, img_url=$3 WHERE id=$4`,
    [name, ingredients, img_url, id],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
