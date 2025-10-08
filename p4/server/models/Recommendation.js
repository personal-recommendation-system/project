const mongoose = require("mongoose");

const RecommendationSchema = new mongoose.Schema({
  email: { type: String, required: true }, 
  movies: [
    {
      title: String,
      year: String,
      poster: String,
      genres: [String],
      overview: String,
    },
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Recommendation", RecommendationSchema);
