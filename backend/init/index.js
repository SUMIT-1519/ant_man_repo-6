const mongoose = require("mongoose");
const initialTodos = require("./data.js");
const Todo = require("../model/todo");

const MONGO_URL = "mongodb://127.0.0.1:27017/todoDatabase";
main()
  .then(() => {
    console.log("Connected to MongoDB (todoDatabase)");
    initializeTodos();
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}
async function initializeTodos() {
  try {
    const count = await Todo.countDocuments();

    if (count === 0) {
      await Todo.insertMany(initialTodos);
      console.log(" Database initialized with starter tasks.");
    } else {
      console.log(`Database already contains ${count} tasks. Skipping initialization.`);
    }
  } catch (error) {
    console.error("Error initializing tasks:", error.message);
  } finally {
    mongoose.connection.close();
  }
}
