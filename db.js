const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecte: ${mongoose.connection.host}");
  } catch (error) {
    console.error("Erreur de connexion a MongoDB :", error);
    throw error;
  }
};
module.exports = connectDB;