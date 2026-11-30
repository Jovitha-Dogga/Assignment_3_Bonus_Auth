// Loads the environment variables before anything reads process.env
require('dotenv').config();

// The Express app is configured in config/app.js so this file just starts it
const app = require('./config/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});