const express = require("express");
const Forum = require("../models/forum");
const Post = require("../models/post");
const User = require("../models/user");

const router = express.Router();

// Fetch recommended forums
router.get("/recommended", async (req, res) => {
  try {
    const forums = await Forum.find().select("name description");
    res.json(forums);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Search forums
router.get("/search", async (req, res) => {
  const { name } = req.query;
  try {
    const forums = await Forum.find({ name: new RegExp(name, "i") });
    res.json(forums);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Create a forum
router.post("/create", async (req, res) => {
  const { name, description, userId } = req.body;
  try {
    const existingForum = await Forum.findOne({ name });
    if (existingForum) {
      return res.status(400).json({ message: "Forum name must be unique" });
    }

    const newForum = await Forum.create({ name, description, members: [userId] });
    await User.findByIdAndUpdate(userId, { $push: { joinedForums: newForum._id } });
    res.status(201).json(newForum);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Join a forum
router.post("/join", async (req, res) => {
  const { forumId, userId } = req.body;
  try {
    const forum = await Forum.findById(forumId);
    if (!forum.members.includes(userId)) {
      forum.members.push(userId);
      await forum.save();
      await User.findByIdAndUpdate(userId, { $push: { joinedForums: forumId } });
    }
    res.json({ message: "Joined successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Fetch posts for a forum
router.get("/:forumId/posts", async (req, res) => {
  const { forumId } = req.params;
  try {
    const posts = await Post.find({ forum: forumId }).populate("user", "name");
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Post a question/answer
router.post("/post", async (req, res) => {
  const { forumId, userId, content } = req.body;
  try {
    const newPost = await Post.create({ forum: forumId, user: userId, content });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
