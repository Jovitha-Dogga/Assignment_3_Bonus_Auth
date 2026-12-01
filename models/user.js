const mongoose = require('mongoose');

// Saves the user info we get back from Google or GitHub
const userSchema = new mongoose.Schema({
  googleId: { type: String },
  githubId: { type: String },
  displayName: { type: String, required: true }
});

module.exports = mongoose.model('User', userSchema);