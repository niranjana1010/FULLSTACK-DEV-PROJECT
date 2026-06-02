const express = require('express');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const path = require('path');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const port = 3000;

// ✅ PostgreSQL Database Connection
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'kunju',
    password: 'root',
    port: 5432,
});

// ✅ Test Database Connection
pool.connect()
    .then(() => console.log("✅ Connected to PostgreSQL successfully"))
    .catch(err => {
        console.error("❌ PostgreSQL Connection Error:", err);
        process.exit(1); // Exit if DB connection fails
    });

// ✅ Middleware
app.use(cors({
    origin: '*', // Change this to your frontend URL in production
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ✅ Serve Static Files
const frontendPath = path.join(__dirname, 'Frontend');
console.log("🟢 Serving static files from:", frontendPath);
app.use(express.static(frontendPath));

// ✅ Signup Route
app.post('/signup', async (req, res) => {
    console.log("📩 Signup request received:", req.body);
    const { name, dob, email, password } = req.body;

    if (!name || !dob || !email || !password) {
        console.warn("⚠️ Missing fields in signup request");
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        // ✅ Check if email already exists
        const emailCheckResult = await pool.query('SELECT 1 FROM users WHERE email = $1', [email]);

        if (emailCheckResult.rowCount > 0) {
            console.warn("⚠️ Duplicate email found:", email);
            return res.status(409).json({ error: 'Email already registered' });
        }

        // ✅ Hash password securely
        const hashedPassword = await bcrypt.hash(password, 10);

        // ✅ Insert user into database
        await pool.query(
            'INSERT INTO users (name, dob, email, password_hash) VALUES ($1, $2, $3, $4)',
            [name, dob, email, hashedPassword]
        );

        console.log("✅ User registered:", email);
        res.status(201).json({ message: 'Signup successful' });

    } catch (error) {
        console.error("❌ Signup error:", error);
        res.status(500).json({ error: 'Signup failed' });
    }
});

// ✅ Login Route (No JWT, Just Redirecting)
app.post('/login', async (req, res) => {
    console.log("📩 Login request received:", req.body);
    const { email, password } = req.body;

    if (!email || !password) {
        console.warn("⚠️ Missing email or password");
        return res.status(400).json({ error: 'Email and password are required' });
    }

    try {
        // ✅ Fetch user with only required fields
        const userResult = await pool.query('SELECT email, password_hash FROM users WHERE email = $1', [email]);

        if (userResult.rowCount === 0) {
            console.warn("⚠️ User not found:", email);
            return res.status(404).json({ error: 'User not found' });
        }

        const user = userResult.rows[0];

        // ✅ Compare entered password with hashed password
        const isMatch = await bcrypt.compare(password, user.password_hash);

        if (!isMatch) {
            console.warn("⚠️ Incorrect password for:", email);
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        console.log("✅ Login successful for:", email);
        res.status(200).json({ message: 'Login successful' });

    } catch (error) {
        console.error("❌ Login error:", error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// ✅ Serve `index.html`
app.get('/', (req, res) => {
    const indexPath = path.join(__dirname, 'Frontend', 'index.html');
    console.log("🟢 Sending index.html from:", indexPath);
    res.sendFile(indexPath);
});

// ✅ Start Server
app.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});
