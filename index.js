

import express from "express";
import connectDB from "./config/db.js";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} from "./controllers/taskController.js";

const app = express();

app.use(express.json());

// CREATE
app.post("/tasks", createTask);

// READ
app.get("/tasks", getTasks);

// UPDATE
app.patch("/tasks/:id", updateTask);

// DELETE
app.delete("/tasks/:id", deleteTask);

// Connect database and start server
connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});

