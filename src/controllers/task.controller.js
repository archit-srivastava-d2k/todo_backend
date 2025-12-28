const Task = require('../models/Task');
const AppError = require('../utils/AppError');

const createTask = async (req, res) => {

  const { title, description, status } = req.body;
  if (!title) {
    throw new AppError('Title is required', 400);
  }
  try {
    const task = await Task.create({ title, description, status, userId: req.user.id})
    res.status(201).json({ message: "Task created successfully", task })
    console.log('REQ.USER:', req.user);
    console.log('USER ID:', req.user.id);


  } catch (error) {
    console.error('Task creation error:', error);
    throw new AppError('Internal server error', 500);
  }

}

const getMyTasks = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // 1. Read query params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const status = req.query.status;

    const skip = (page - 1) * limit;

    // 2. Build filter object
    const filter = { userId };

    if (status) {
      filter.status = status;
    }

    // 3. Query DB
    const tasks = await Task.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // 4. Total count (for frontend)
    const totalTasks = await Task.countDocuments(filter);

    res.status(200).json({
      success: true,
      page,
      limit,
      totalTasks,
      totalPages: Math.ceil(totalTasks / limit),
      tasks
    });
  } catch (error) {
    next(error);
  }
};

const updateTask = async ( req , res) => {
  const {title , description , status} = req.body;
  console.log('REQ.USER:', req.user);
  console.log('USER ID:', req.params.id);
  const taskId = req.params.id;

  const task = await Task.findOne({
    _id: taskId,
    userId: req.user.id
  });

  if(!task){
    throw new AppError('Task not found or access denied', 404);
  }

  
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  if (status !== undefined) task.status = status;

  await task.save();

  res.status(200).json(task);
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  const task = await Task.findOneAndDelete({
    _id: id,
    userId: req.user.id
  });

  if (!task) {
    throw new AppError('Task not found or access denied', 404);
  }

  res.status(200).json({
    message: 'Task deleted successfully'
  });
};

module.exports = { createTask, getMyTasks, updateTask , deleteTask  };
