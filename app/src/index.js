const express = require("express");
const { pool, initDB } = require("./db");
const cache = require("./cache");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("NovaCart Appli");
});

app.get("/health", async (req, res) => {
  try {
    const client = await pool.connect();
    client.release();

    res.status(200).json({ status: "ok" });
  } catch (error) {
    res.status(503).json({
      status: "error",
      message: "Base de donnees indisponible",
    });
  }
});

app.post("/products", async (req, res) => {
  const { name, price } = req.body;

  if (!name || typeof price !== "number" || price <= 0) {
    return res.status(400).json({
      message: "Nom ou prix invalide",
    });
  }

  try {
    const result = await pool.query(
      "INSERT INTO products (name, price) VALUES ($1, $2) RETURNING *",
      [name, price],
    );
    await cache.del("products:list");

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la creation du produit",
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const cachedProducts = await cache.get("products:list");

    if (cachedProducts !== null) {
      return res.status(200).json(JSON.parse(cachedProducts));
    }

    const result = await pool.query("SELECT * FROM products");

    await cache.setEx("products:list", 60, JSON.stringify(result.rows));

    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la recup des produits",
    });
  }
});

initDB()
  .then(() => cache.connect())
  .then(() => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Serveur demarre sur le port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erreur de demarrrage de db :", error.code, error.message);
    process.exit(1);
  });
