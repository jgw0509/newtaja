const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Init DB Schema
const initDb = async () => {
    try {
        // Create Users Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) NOT NULL UNIQUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create Progress Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS user_progress (
                user_id INT,
                level_id VARCHAR(10),
                is_completed BOOLEAN DEFAULT FALSE,
                best_wpm INT DEFAULT 0,
                best_accuracy INT DEFAULT 0,
                completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (user_id, level_id),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        console.log("Database schema initialized.");
    } catch (err) {
        console.error("Error initializing database:", err);
    }
};

initDb();

// Routes

// 1. Auth/Login (Simple: Just username)
app.post('/api/login', async (req, res) => {
    const { username } = req.body;
    if (!username) return res.status(400).json({ error: 'Username is required' });

    try {
        // Check if user exists
        const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);

        let user;
        if (rows.length > 0) {
            user = rows[0];
        } else {
            // Create user
            const [result] = await db.execute('INSERT INTO users (username) VALUES (?)', [username]);
            user = { id: result.insertId, username };
        }

        res.json(user);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// 2. Get Progress
app.get('/api/progress/:userId', async (req, res) => {
    const { userId } = req.params;
    try {
        const [rows] = await db.execute('SELECT level_id FROM user_progress WHERE user_id = ? AND is_completed = TRUE', [userId]);
        const completedLevels = rows.map(r => r.level_id);
        res.json({ completedLevels });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// 3. Update Progress (Complete Level)
app.post('/api/progress', async (req, res) => {
    const { userId, levelId, wpm, accuracy } = req.body;

    try {
        // Insert or Update (Upsert)
        // Note: For simplicity, we just mark as completed. In a real app, we might check if new score is better.
        // MySQL UPSERT syntax
        await db.execute(`
            INSERT INTO user_progress (user_id, level_id, is_completed, best_wpm, best_accuracy)
            VALUES (?, ?, TRUE, ?, ?)
            ON DUPLICATE KEY UPDATE
            is_completed = TRUE,
            best_wpm = GREATEST(best_wpm, VALUES(best_wpm)),
            best_accuracy = GREATEST(best_accuracy, VALUES(best_accuracy))
        `, [userId, levelId, wpm, accuracy]);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// 4. Activity Logging (For Docker Desktop Visualization)
app.post('/api/log', (req, res) => {
    const { message, levelId, step, context } = req.body;

    // Format timestamp
    const time = new Date().toISOString().split('T')[1].split('.')[0];

    // Create a visual log entry
    const logPrefix = `[ACTIVITY ${time}]`;
    let logContent = `${message}`;

    if (levelId) logContent += ` | Level: ${levelId}`;
    if (step) logContent += ` | Step: ${step}`;

    console.log(`${logPrefix} ${logContent}`);
    if (context) {
        console.log(JSON.stringify(context, null, 2));
    }

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
