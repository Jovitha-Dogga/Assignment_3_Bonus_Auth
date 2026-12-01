const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/user');

module.exports = function (passport) {
  // Serialize: Saves the user ID in the session cookie
  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  // Deserialize: Grabs the user from the database on every request
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id);
      done(null, user);
    } catch (err) {
      done(err, null);
    }
  });

  // Google Strategy
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ googleId: profile.id });
      if (user) return done(null, user);
      
      const newUser = await User.create({ 
        googleId: profile.id, 
        displayName: profile.displayName 
      });
      done(null, newUser);
    } catch (err) {
      done(err, null);
    }
  }));

  // GitHub Strategy
  passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: '/auth/github/callback'
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      let user = await User.findOne({ githubId: profile.id });
      if (user) return done(null, user);
      
      const newUser = await User.create({ 
        githubId: profile.id, 
        displayName: profile.username || profile.displayName 
      });
      done(null, newUser);
    } catch (err) {
      done(err, null);
    }
  }));
};