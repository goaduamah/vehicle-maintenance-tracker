
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;

// Set up Google login
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL
}, (accessToken, refreshToken, profile, done) => {

    // Save basic Google profile information
    const user = {
        id: profile.id,
        provider: 'google',
        displayName: profile.displayName,
        email: profile.emails && profile.emails[0]
            ? profile.emails[0].value
            : ''
    };

    return done(null, user);
}));


// Set up GitHub login
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.GITHUB_CALLBACK_URL
}, (accessToken, refreshToken, profile, done) => {

    const user = {
        id: profile.id,
        provider: 'github',
        displayName: profile.displayName || profile.username,
        email: profile.emails && profile.emails[0]
            ? profile.emails[0].value
            : ''
    };

    return done(null, user);
}));


// Keep the user signed in using the session
passport.serializeUser((user, done) => {
    done(null, user);
});

// Restore the user information from the session
passport.deserializeUser((user, done) => {
    done(null, user);
});

module.exports = passport;
