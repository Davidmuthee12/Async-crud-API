const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const hostname = process.env.HOSTNAME || "127.0.0.1";
const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());
app.use("/api", require("./routes/task"));

// connect to mongoDB
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log("Connected to mongoDB successfully"))
  .catch((error) =>
    console.error("connection to mongoDB failed with error: ", error),
  );

// start the server
app.listen(PORT, () => {
  console.log(`server running at http://${hostname}:${PORT}`);
});
