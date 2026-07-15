const dotenv = require("dotenv");
const pool = require("./config/db");
const express = require("express");
const cors = require("cors");

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());
app.use(express.json());

app.use("/books", require("./routes/bookRoutes"));

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
app.use("/auth", require("./routes/authRoutes"));

app.use("/books", require("./routes/bookRoutes"));

dotenv.config();

app.use(express.json());

pool.connect()
  .then(() => {
    console.log("PostgreSQL Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ Database Connection Failed");
    console.error(err.message);
  });

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});