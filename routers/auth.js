const express = require('express');
const router = express.Router();
const passport = require('passport');

// --- Google Login ---
// When user clicks "Login with Google", send them to Google
router.get('/google', passport.authenticate('google', { scope: ['profile'] }));

// Google sends them back here after they log in
router.get('/google/callback', 
  passport.authenticate('google', { failureRedirect: '/' }), 
  (req, res) => {
    res.redirect('/assignments'); // Success! Send to the list page
  }
);

// --- GitHub Login ---
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback', 
  passport.authenticate('github', { failureRedirect: '/' }), 
  (req, res) => {
    res.redirect('/assignments'); // Success! Send to the list page
  }
);

// --- Logout ---
router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    res.redirect('/'); // Send back to home after logout
  });
});

module.exports = router;