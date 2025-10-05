import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, deleteTodo } from "./todoSlice";
import "./TodoList.css";
import { fetchTodoById } from "./todoSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateTodoStatus } from "./todoSlice";



const TodoList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.todos);
  const selectedTodo = useSelector((state) => state.todos.selectedTodo);
  const navigate = useNavigate();


  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="todo-list">
      {items.map((todo) => (
        <div key={todo._id} className="todo-card">
          <span className={`todo-text ${todo.completed ? "completed" : ""}`}>
            {todo.orderNo}. {todo.text}
          </span>
          <input
  type="checkbox"
  checked={todo.completed}
  onChange={(e) => dispatch(updateTodoStatus({ id: todo._id, completed: e.target.checked }))}
  className="todo-checkbox"
/>
 <button
     onClick={() => dispatch(deleteTodo(todo._id))}
     className="todo-delete-btn"
     >
      Delete
     </button>
     <button
      onClick={() => navigate(`/todo/${todo._id}`)}
      className="todo-details-btn"
     >
     Show Details
     </button>
    </div>
   ))}
 </div>
  );
};

export default TodoList;
