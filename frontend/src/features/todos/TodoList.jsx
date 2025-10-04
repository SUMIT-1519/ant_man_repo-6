import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTodos, deleteTodo } from "./todoSlice";
import "./TodoList.css";

const TodoList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.todos);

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
          <button
            onClick={() => dispatch(deleteTodo(todo._id))}
            className="todo-delete-btn"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
