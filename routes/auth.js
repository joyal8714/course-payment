
const express=require('express')
const router=express.Router()
const pool=require('../db')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

const SECRET = 'my_jwt_secret'
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    const result = await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *',
      [username, hashed]
    );
    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/login',async(req,res)=>{
    const {username,password}=req.body
   const user = await pool.query('SELECT * FROM users WHERE username=$1', [username]);
    if (user.rows.length === 0) return res.status(400).json({ error: 'User not found' });

    const valid = await bcrypt.compare(password, user.rows[0].password);
    if (!valid) return res.status(400).json({ error: 'Incorrect password' });

    const token = jwt.sign({ user_id: user.rows[0].user_id }, SECRET);
    res.json({ token });
});

module.exports = router;
