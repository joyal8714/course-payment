const express = require('express');
const router = express.Router();
const pool = require('../db');
const jwt = require('jsonwebtoken');
const SECRET = 'your_jwt_secret';

function authMiddleware(req, res, next) {
    const token = req.headers['authorization'];
    if (!token) return res.status(401).json({ error: 'No token provided' });
    try {
        const decoded = jwt.verify(token, SECRET);
        req.user_id = decoded.user_id;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Invalid token' });
    }
}

// Make payment (simulate)
router.post('/:course_id', authMiddleware, async (req, res) => {
    const { course_id } = req.params;
    const user_id = req.user_id;

    // Insert payment (simulate success)
    await pool.query(
        'INSERT INTO payments (user_id, course_id, amount, payment_status) VALUES ($1, $2, $3, $4)',
        [user_id, course_id, 1000, 'success']
    );

    await pool.query(
        'INSERT INTO user_courses (user_id, course_id, access_granted) VALUES ($1, $2, TRUE)',
        [user_id, course_id]
    );

    res.json({ message: 'Payment successful, access granted' });
});

module.exports = router;
