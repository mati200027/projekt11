const express = require("express");
const app = express();

const port = process.env.PORT || 3000;
const envName = process.env.APP_ENV || "UNKNOWN";
const redisHost = process.env.DB_HOST || "brak";

app.get("/", (req, res) => {
  res.send(`Srodowisko: ${envName} | DB_HOST: ${redisHost} | Aplikacja dziala poprawnie!`);
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", env: envName });
});

app.listen(port, () => {
  console.log(`Aplikacja uruchomiona na porcie ${port} | Srodowisko: ${envName}`);
});
