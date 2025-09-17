const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const paymentRoutes = require('./routes/payment');  


const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/courses', courseRoutes);
app.use('/payments', paymentRoutes);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
