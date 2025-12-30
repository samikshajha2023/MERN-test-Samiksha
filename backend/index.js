const express = require("express");
const mongoose = require("mongoose");
const BlogPost = require("./models/BlogPost");

const app = express();
const PORT = 4000;

// Middleware
app.use(express.json());

mongoose.connect("mongodb+srv://jhasamiksha2023:Samiksha%401093@cluster0.brbtonw.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));


// Dummy users data for DELETE route
let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

// GET /status route
app.get("/status", (req, res) => {
  res.json({ message: "Server is running" });
});

// DELETE /users/:id route
app.delete("/users/:id", (req, res) => {
  const userId = parseInt(req.params.id);
  const userIndex = users.findIndex(user => user.id === userId);

  if (userIndex === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users.splice(userIndex, 1);
  res.json({ message: "User deleted successfully" });
});

// POST /blog route to test BlogPost schema
app.post("/blog", async (req, res) => {
  try {
    const newPost = new BlogPost(req.body);
    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
