const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const { createTask, getMyTasks , updateTask , deleteTask } = require('../controllers/task.controller');

const router = express.Router();

router.use(authMiddleware);

router.post('/create', createTask);
router.get('/my-tasks', getMyTasks);
router.put('/update/:id', updateTask);
router.delete('/delete/:id', deleteTask);


module.exports = router;