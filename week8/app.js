const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');

const app = express();

// Middleware
app.use(cookieParser());
app.use(session({
    secret: 'mySecret123',
    resave: false,
    saveUninitialized: true
}));

// Home Route
app.get('/', (req, res) => {

    // -------- COOKIE (Client-side tracking) --------
    let cookieCount = req.cookies.cookieCount;

    if (cookieCount) {
        cookieCount = parseInt(cookieCount) + 1;
    } else {
        cookieCount = 1;
    }

    res.cookie('cookieCount', cookieCount, {
        maxAge: 60000 // 1 minute expiry
    });

    // -------- SESSION (Server-side tracking) --------
    if (req.session.sessionCount) {
        req.session.sessionCount++;
    } else {
        req.session.sessionCount = 1;
    }

    // Response
    res.send(`
        <h1>Session Tracking Demo</h1>
        <h3>Transactional History Example</h3>

        <p><b>Cookie Count (Client-side):</b> ${cookieCount}</p>
        <p><b>Session Count (Server-side):</b> ${req.session.sessionCount}</p>

        <p><b>Difference:</b></p>
        <ul>
            <li>Cookies are stored in browser</li>
            <li>Sessions are stored on server</li>
        </ul>

        <a href="/logout">Logout (Destroy Session)</a>
    `);
});

// Logout Route
app.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.clearCookie('cookieCount');
        res.send(`
            <h2>Session Destroyed</h2>
            <a href="/">Go Back</a>
        `);
    });
});

// Server Start
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});