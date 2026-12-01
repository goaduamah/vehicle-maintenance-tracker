const express = require('express');
const router = express.Router();
const passport = require('../config/passport');

// Show the login page
router.get('/login', (req, res) => {
    res.render('login');
});

// Google login
router.get('/google', passport.authenticate('google', {
    scope: ['profile', 'email']
}));

router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login'
    }),
    (req, res) => {
        res.redirect('/maintenance');
    }
);

// GitHub login
router.get('/github', passport.authenticate('github', {
    scope: ['user:email']
}));

router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login'
    }),
    (req, res) => {
        res.redirect('/maintenance');
    }
);

// Logout
router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }

        req.session.destroy(() => {
            res.redirect('/');
        });
    });
});

module.exports = router;