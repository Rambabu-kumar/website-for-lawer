require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Update with your MySQL User
    password: '',      // Update with your MySQL Password
    database: 'govt_portal'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// Middleware
app.use(express.static(path.join(__dirname, '../'))); // Serve static files
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
    secret: 'govt_secret_key',
    resave: false,
    saveUninitialized: true
}));

// --- ROUTES ---

// 1. Fetch Jobs for Homepage
app.get('/api/jobs', (req, res) => {
    const sql = "SELECT * FROM jobs ORDER BY id DESC";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});

// 2. Register
app.post('/auth/register', async (req, res) => {
    const { full_name, email, mobile, dob, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const sql = "INSERT INTO users (full_name, email, mobile, dob, password) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [full_name, email, mobile, dob, hashedPassword], (err, result) => {
        if (err) return res.status(500).send('Email already exists');
        res.redirect('/login.html');
    });
});

// 3. Login
app.post('/auth/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], async (err, results) => {
        if (err || results.length === 0) return res.status(401).send('User not found');
        
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (isMatch) {
            req.session.userId = user.id;
            req.session.userRole = user.role;
            req.session.userName = user.full_name;
            res.redirect('/dashboard.html');
        } else {
            res.status(401).send('Incorrect Password');
        }
    });
});

// 4. Check Result
app.post('/api/result', (req, res) => {
    const { exam_name, roll_number } = req.body;
    const sql = "SELECT * FROM results WHERE exam_name = ? AND roll_number = ?";
    db.query(sql, [exam_name, roll_number], (err, results) => {
        if (err) return res.status(500).send(err);
        if (results.length > 0) {
            res.json({ success: true, data: results[0] });
        } else {
            res.json({ success: false, message: 'Result Not Found' });
        }
    });
});

// 5. Logout
app.get('/auth/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/index.html');
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});