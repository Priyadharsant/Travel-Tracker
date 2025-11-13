import express from "express";
import path from "path";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "view"));
app.use(express.static("public"));

const db = new pg.Client({
  user: "postgres",
  host: "localhost",
  database: "World",
  password: "1607",
  port: 5432,
});

db.connect()
  .then(() => {
    console.log("Connected to the database");
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });

app.get("/", async (req, res) => {
  try {
    const results = await db.query("SELECT * FROM country");
    const countries = results.rows;
    const visited_country = await db.query("SELECT * FROM visited_country");
    const visitedCountries = visited_country.rows;
    console.log(visitedCountries);
    res.render("main.ejs", { countries, visitedCountries });
  } catch (error) {
    console.error("Error fetching countries:", error);
    res.status(500).send("Internal Server Error");
  }
});

app.post("/add_visited_country", async (req, res) => {
  const { countryName, countryCode } = req.body;
  console.log(countryName, countryCode);
  if (!countryName || !countryCode) {
    res.redirect("/");
    return;
  }
  try {
    await db.query(
      "INSERT INTO visited_country (country_name, country_code) VALUES ($1, $2)",
      [countryName, countryCode]
    );
    res.redirect("/");
  } catch (error) {
    console.error("Error adding visited country:", error);
    res.status(500).send("Internal Server Error");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
