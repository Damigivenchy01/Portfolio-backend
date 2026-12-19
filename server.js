const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config({ path: "./config.env" });

const app = require("./app");

mongoose
  .connect(process.env.MONGODB_URL)
  //   .connect(process.env.MONGODB_LOCAL)
  .then(() => console.log("DB connected successfully"));

const port = process.env.PORT || 3000;

const server = app.listen(port, () => {
  console.log(`app running on ${port}...`);
});

mongoose;
