const express = require('express');
const app = express();
const authRoutes = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
const errorHandler = require('./middlewares/error.middleware');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.use('/auth', authRoutes)
app.use('/tasks', taskRoutes);
app.use(errorHandler);
module.exports = app

