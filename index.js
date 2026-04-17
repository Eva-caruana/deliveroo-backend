const express = require("express");
const cors = require("cors");

//restaurant and categories data import
const restaurant = require("./data/restaurant");
const categories = require("./data/categories");

const app = express();
app.use(cors());

app.get("/", (req, res) => {
  return res.json({
    restaurant,
    categories,
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server started");
});
