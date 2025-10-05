const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require("mongoose");
const Todo = require('./model/todo');
const app = express();

app.use(cors()); 
app.use(bodyParser.json()); 


const MONGO_URL = "mongodb://127.0.0.1:27017/todoDatabase";

main().then(()=>{
    console.log("connected to DB");
}).catch((err)=>{
    console.log(err);
});

async function main() {
    await mongoose.connect(MONGO_URL);
}

app.post("/todos", async (req, res) => {
  try {
    const { text, completed } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Text is required" });
    }
    const count = await Todo.countDocuments();
    const newTodo = new Todo({
      text,
      completed: false,
      orderNo: count + 1,
    });
    await newTodo.save();

    res.status(201).json({
      message: "Todo created successfully",
      todo: newTodo
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find().sort({ orderNo: 1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.get("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id);

    if (!todo) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});

app.patch("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be true or false" });
    }

    const todo = await Todo.findById(id);
    if (!todo) {
      return res.status(404).json({ error: "Task not found" });
    }

    todo.completed = completed;
    await todo.save();

    res.json({ message: "Todo updated", todo });
  } catch (err) {
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});




app.delete("/todos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Todo.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Invalid ID or server error" });
  }
});


app.get("/", (req, res) => {
  res.send("To-Do API is running...");
});



app.listen(8080,() => {
    console.log("server is listning to port 8080");
});