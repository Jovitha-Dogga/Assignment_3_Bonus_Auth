// Reads the MongoDB connection string from the environment.
// .env is gitignored, so credentials never reach GitHub.
module.exports = {
  uri: process.env.MONGODB_URI
};