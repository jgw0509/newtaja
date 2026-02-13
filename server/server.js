const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./config/db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'tajahs-secret-key-change-in-production';

app.use(cors());
app.use(bodyParser.json());

// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Access token required' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
};

// Init DB Schema
const initDb = async () => {
    try {
        // Create Users Table (with password)
        await db.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(50) NOT NULL UNIQUE,
                email VARCHAR(100) UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create Pet Progress Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS pet_progress (
                user_id INT,
                pet_type VARCHAR(20),
                level INT DEFAULT 1,
                stage VARCHAR(20) DEFAULT 'egg',
                exp INT DEFAULT 0,
                quizzes_passed INT DEFAULT 0,
                total_feedings INT DEFAULT 0,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                PRIMARY KEY (user_id, pet_type),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Create Learning Progress Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS learning_progress (
                user_id INT,
                level_id VARCHAR(50),
                completed BOOLEAN DEFAULT FALSE,
                completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (user_id, level_id),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Create Achievements Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS achievements (
                user_id INT,
                badge_id VARCHAR(50),
                unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                PRIMARY KEY (user_id, badge_id),
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Create Daily Streak Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS daily_streak (
                user_id INT PRIMARY KEY,
                current_streak INT DEFAULT 0,
                last_visit DATE,
                total_visits INT DEFAULT 0,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        // Create User Stats Table
        await db.execute(`
            CREATE TABLE IF NOT EXISTS user_stats (
                user_id INT PRIMARY KEY,
                total_lines_typed INT DEFAULT 0,
                max_quiz_streak INT DEFAULT 0,
                best_wpm INT DEFAULT 0,
                total_feedings INT DEFAULT 0,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
            )
        `);

        console.log("✅ Database schema initialized.");
    } catch (err) {
        console.error("❌ Error initializing database:", err);
    }
};

initDb();

// ============ AUTH ROUTES ============

// Register
app.post('/api/auth/register', async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        // Check if username exists
        const [existing] = await db.execute('SELECT id FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Username already taken' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create user
        const [result] = await db.execute(
            'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)',
            [username, email || null, passwordHash]
        );

        const userId = result.insertId;

        // Create JWT
        const token = jwt.sign({ userId, username }, JWT_SECRET, { expiresIn: '7d' });

        res.json({ userId, username, token });
    } catch (err) {
        console.error('Registration error:', err);
        res.status(500).json({ error: `Server error: ${err.message}` });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }

    try {
        const [rows] = await db.execute('SELECT * FROM users WHERE username = ?', [username]);

        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = rows[0];

        // Verify password
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Create JWT
        const token = jwt.sign({ userId: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });

        res.json({ userId: user.id, username: user.username, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get current user info
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT id, username, email, created_at FROM users WHERE id = ?', [req.user.userId]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// ============ PROGRESS ROUTES ============

// Get all pet states
app.get('/api/progress/pets', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM pet_progress WHERE user_id = ?', [req.user.userId]);

        // Convert to object format { python: {...}, html: {...} }
        const pets = {};
        rows.forEach(row => {
            pets[row.pet_type] = {
                name: row.pet_type === 'python' ? '코딩펫' : '백호',
                level: row.level,
                stage: row.stage,
                exp: row.exp,
                expToNextLevel: 100, // Calculate based on level if needed
                quizzesPassed: row.quizzes_passed,
                totalFeedings: row.total_feedings
            };
        });

        res.json(pets);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update pet state
app.put('/api/progress/pets/:type', authenticateToken, async (req, res) => {
    const { type } = req.params;
    const { level, stage, exp, quizzesPassed, totalFeedings } = req.body;

    try {
        await db.execute(`
            INSERT INTO pet_progress (user_id, pet_type, level, stage, exp, quizzes_passed, total_feedings)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                level = VALUES(level),
                stage = VALUES(stage),
                exp = VALUES(exp),
                quizzes_passed = VALUES(quizzes_passed),
                total_feedings = VALUES(total_feedings)
        `, [req.user.userId, type, level, stage, exp, quizzesPassed || 0, totalFeedings || 0]);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get completed levels
app.get('/api/progress/levels', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT level_id FROM learning_progress WHERE user_id = ? AND completed = TRUE',
            [req.user.userId]
        );

        const completedLevels = rows.map(r => r.level_id);
        res.json(completedLevels);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Mark level as complete
app.post('/api/progress/levels/:id/complete', authenticateToken, async (req, res) => {
    const { id } = req.params;

    try {
        await db.execute(`
            INSERT INTO learning_progress (user_id, level_id, completed)
            VALUES (?, ?, TRUE)
            ON DUPLICATE KEY UPDATE completed = TRUE
        `, [req.user.userId, id]);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get achievements
app.get('/api/progress/achievements', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT badge_id, unlocked_at FROM achievements WHERE user_id = ?',
            [req.user.userId]
        );

        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Unlock achievement
app.post('/api/progress/achievements/:badgeId', authenticateToken, async (req, res) => {
    const { badgeId } = req.params;

    try {
        await db.execute(`
            INSERT IGNORE INTO achievements (user_id, badge_id)
            VALUES (?, ?)
        `, [req.user.userId, badgeId]);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get daily streak
app.get('/api/progress/streak', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM daily_streak WHERE user_id = ?',
            [req.user.userId]
        );

        if (rows.length === 0) {
            // Initialize streak
            await db.execute(
                'INSERT INTO daily_streak (user_id, current_streak, last_visit, total_visits) VALUES (?, 1, CURDATE(), 1)',
                [req.user.userId]
            );
            return res.json({ currentStreak: 1, totalVisits: 1 });
        }

        const streak = rows[0];
        res.json({
            currentStreak: streak.current_streak,
            lastVisit: streak.last_visit,
            totalVisits: streak.total_visits
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update daily streak
app.post('/api/progress/streak', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM daily_streak WHERE user_id = ?',
            [req.user.userId]
        );

        const today = new Date().toISOString().split('T')[0];

        if (rows.length === 0) {
            // Create new streak
            await db.execute(
                'INSERT INTO daily_streak (user_id, current_streak, last_visit, total_visits) VALUES (?, 1, ?, 1)',
                [req.user.userId, today]
            );
            return res.json({ currentStreak: 1 });
        }

        const streak = rows[0];
        const lastVisit = new Date(streak.last_visit).toISOString().split('T')[0];

        if (lastVisit === today) {
            // Same day, no update
            return res.json({ currentStreak: streak.current_streak });
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        let newStreak = 1;
        if (lastVisit === yesterdayStr) {
            // Consecutive day
            newStreak = streak.current_streak + 1;
        }

        await db.execute(
            'UPDATE daily_streak SET current_streak = ?, last_visit = ?, total_visits = total_visits + 1 WHERE user_id = ?',
            [newStreak, today, req.user.userId]
        );

        res.json({ currentStreak: newStreak });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get User Stats
app.get('/api/progress/stats', authenticateToken, async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM user_stats WHERE user_id = ?', [req.user.userId]);

        if (rows.length === 0) {
            return res.json({
                totalLinesTyped: 0,
                maxQuizStreak: 0,
                bestWpm: 0,
                totalFeedings: 0
            });
        }

        const stats = rows[0];
        res.json({
            totalLinesTyped: stats.total_lines_typed,
            maxQuizStreak: stats.max_quiz_streak,
            bestWpm: stats.best_wpm,
            totalFeedings: stats.total_feedings
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update User Stats
app.put('/api/progress/stats', authenticateToken, async (req, res) => {
    const { totalLinesTyped, maxQuizStreak, bestWpm, totalFeedings } = req.body;

    try {
        await db.execute(`
            INSERT INTO user_stats (user_id, total_lines_typed, max_quiz_streak, best_wpm, total_feedings)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                total_lines_typed = GREATEST(total_lines_typed, VALUES(total_lines_typed)),
                max_quiz_streak = GREATEST(max_quiz_streak, VALUES(max_quiz_streak)),
                best_wpm = GREATEST(best_wpm, VALUES(best_wpm)),
                total_feedings = GREATEST(total_feedings, VALUES(total_feedings))
        `, [req.user.userId, totalLinesTyped || 0, maxQuizStreak || 0, bestWpm || 0, totalFeedings || 0]);

        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

// ============ LEGACY ACTIVITY LOGGING ============

app.post('/api/log', (req, res) => {
    const { message, levelId, step, context } = req.body;
    const time = new Date().toISOString().split('T')[1].split('.')[0];
    const logPrefix = `[ACTIVITY ${time}]`;
    let logContent = `${message}`;

    if (levelId) logContent += ` | Level: ${levelId}`;
    if (step) logContent += ` | Step: ${step}`;

    console.log(`${logPrefix} ${logContent}`);
    if (context) console.log(JSON.stringify(context, null, 2));

    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
