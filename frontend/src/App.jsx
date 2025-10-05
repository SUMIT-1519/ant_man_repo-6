import React from "react";
import { Provider } from "react-redux";
import { store } from "./app/store";

import { Routes, Route } from "react-router-dom"; 
import TodoForm from "./components/TodoInput";
import TodoList from "./features/todos/TodoList";
import TodoDetailsPage from "./features/todos/TodoDetails";

import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app-container">
        <h1 className="app-title">📝 My To-Do List</h1>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <TodoForm />
                <TodoList />
              </>
            }
          />
          <Route path="/todo/:id" element={<TodoDetailsPage />} />
        </Routes>
      </div>
    </Provider>
  );
}

export default App;
