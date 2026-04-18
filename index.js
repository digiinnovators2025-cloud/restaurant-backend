const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/saas");

// Schemas
const User = mongoose.model("User", {
  email: String,
  password: String,
  restaurantId: String
});

const Restaurant = mongoose.model("Restaurant", {
  name: String,
  slug: String
});

const Menu = mongoose.model("Menu", {
  restaurantId: String,
  name: String,
  price: Number
});

// Register
app.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);

  const restaurant = await Restaurant.create({
    name: req.body.name,
    slug: req.body.slug
  });

  await User.create({
    email: req.body.email,
    password: hashed,
    restaurantId: restaurant._id
  });

  res.json({ message: "Registered" });
});

// Login
app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(401).send("Invalid");

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.status(401).send("Invalid");

  const token = jwt.sign(
    { restaurantId: user.restaurantId },
    process.env.JWT_SECRET || "SECRET"
  );

  res.json({ token });
});

// Middleware
const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization;
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "SECRET");
    req.restaurantId = decoded.restaurantId;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized" });
  }
};

// Add menu
app.post("/menu", auth, async (req, res) => {
  const item = await Menu.create({
    ...req.body,
    restaurantId: req.restaurantId
  });
  res.json(item);
});

// Get menu (admin)
app.get("/menu", auth, async (req, res) => {
  const items = await Menu.find({ restaurantId: req.restaurantId });
  res.json(items);
});

// Edit menu item
app.put("/menu/:id", auth, async (req, res) => {
  const item = await Menu.findOneAndUpdate(
    { _id: req.params.id, restaurantId: req.restaurantId },
    { name: req.body.name, price: req.body.price },
    { new: true }
  );
  if (!item) return res.status(404).json({ error: "Item not found" });
  res.json(item);
});

// Delete menu item
app.delete("/menu/:id", auth, async (req, res) => {
  await Menu.findOneAndDelete({ _id: req.params.id, restaurantId: req.restaurantId });
  res.json({ message: "Deleted" });
});

// Public menu
app.get("/public/:slug", async (req, res) => {
  const restaurant = await Restaurant.findOne({ slug: req.params.slug });
  if (!restaurant) return res.status(404).json({ error: "Restaurant not found" });

  const menu = await Menu.find({ restaurantId: restaurant._id });
  res.json({ restaurant, menu });
});

app.listen(5000, () => console.log("Server running on 5000"));
