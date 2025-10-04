import React from "react";
import { Provider } from "react-redux";
import { store } from "./app/store";
import TodoForm from "./components/TodoInput";
import TodoList from "./features/todos/TodoList";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <h1 className="app-title">📝 My To-Do List</h1>
        <TodoForm />
        <TodoList />
      </div>
    </Provider>
  );
}

export default App;
