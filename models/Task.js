
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  completed: Boolean,
  priority: String
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
