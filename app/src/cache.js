const { createClient } = require("redis");

const cache = createClient({
  url: "redis://cache:6379",
});

cache.on("error", (error) => {
  console.error("Erreur Redis :", error.message);
});

module.exports = cache;
