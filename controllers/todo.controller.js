const Task = require('../models/Todo');

// CREATE
exports.createTask = async (req, res) => {
  try {
    const { assignedTo, status, dueDate, priority, description } = req.body;

    if (!assignedTo || !dueDate) {
      return res.status(400).json({ error: "Assigned To and Due Date are required" });
    }

    const task = new Task({
      assignedTo,
      status,
      dueDate,
      priority,
      description
    });

    await task.save();
    res.status(201).json(task);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// READ
exports.getTasks = async (req, res) => {
  const tasks = await Task.find().sort({ createdAt: -1 });
  res.json(tasks);
};

// UPDATE
exports.updateTask = async (req, res) => {
  const updated = await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE
exports.deleteTask = async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
};
