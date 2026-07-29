const mongoose = require("mongoose");
const postSchema = new mongoose.Schema(
  {
    message: {
      type: String,
      required: true,
      minlength: 5,
    },
    author: {
      type: String,
      required: true,
    },
    likers: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);
module.exports = mongoose.model("Post", postSchema);