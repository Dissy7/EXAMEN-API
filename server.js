require("dotenv").config();
const express = require("express");
const connectDB = require('./config/db');
const Post = require("./models/Post");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const postRouter = express.Router();
postRouter.get("/", async (req, res) => {
  try {
    const posts = await Post.find();
    return res.status(200).json(posts);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur"  });
  }
});
postRouter.post("/", async (req, res) => {
  try {
    if (!req.body || !req.body.message) {
      return res.status(400).json({ message: "Le champ message est requis" });
    }
    const newPost = await Post.create({
      message: req.body.message,
      author: req.body.author || "anonymous",
    });
    return res.status(201).json(newPost);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message:"Erreur serveur"});
  }
});
postRouter.put("/:id/like", async (req, res) => {
  try {
    const { userID } = req.body;
    if (!userID) return res.status(400).json({ message: "userID requis" });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post non trouve" });
    if (!post.likers.includes(userID)) {
      post.likers.push(userID);
      await post.save();
    }
    return res.status(200).json(post);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur serveur" });
  }
});
app.use("/post", postRouter);
const PORT = process.env.PORT || 5000;
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log("Serveur demarre sur le port ${PORT}"));
  } catch (err) {
    console.error("Impossible de demarrer le serveur :", err);
    process.exit(1);
  }
})();
module.exports = app;