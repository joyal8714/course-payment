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

// Get all courses
router.get('/', async (req, res) => {
    const courses = await pool.query('SELECT * FROM courses');
    res.json(courses.rows);
});

// Get a course by id (protected)
router.get('/:id', authMiddleware, async (req, res) => {
    const course_id = req.params.id;
    const user_id = req.user_id;

    const access = await pool.query(
        'SELECT * FROM user_courses WHERE user_id=$1 AND course_id=$2 AND access_granted=TRUE',
        [user_id, course_id]
    );

    if (access.rows.length === 0) return res.status(403).json({ error: 'Access denied' });

    const course = await pool.query('SELECT * FROM courses WHERE course_id=$1', [course_id]);
    res.json(course.rows[0]);
});

// Add a new course (for testing, no auth)
router.post('/add', async (req, res) => {
    const { course_name, description, price } = req.body;

    try {
        const newCourse = await pool.query(
            'INSERT INTO courses (course_name, description, price) VALUES ($1, $2, $3) RETURNING *',
            [course_name, description, price]
        );
        res.json({ message: 'Course added', course: newCourse.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
