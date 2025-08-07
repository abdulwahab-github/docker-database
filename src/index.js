const express = require("express");
const cors = require("cors");
require("dotenv").config();
const routers = require("./allRoutes");
const { connectWithRetry } = require("./config/db");
const http = require("http");
const morgan = require("morgan");

const app = express();

app.use(morgan("dev")); // Logging middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, true);
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

app.use("/uploads/", express.static("uploads"));
app.use("/api", routers);
app.get("/test", (req, res) => {
  res.status(200).json({ message: "Welcome to the REST API" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  const restApiUrl = `http://localhost:${PORT}`;
  const restLiveApiUrl = `${process.env.BASE_URL}`;
  console.log(`REST API URL: ${restApiUrl}`);
  console.log(`REST API LIVE URL: ${restLiveApiUrl}`);
  console.log(`Server running on port ${PORT}`);
  connectWithRetry();
});
