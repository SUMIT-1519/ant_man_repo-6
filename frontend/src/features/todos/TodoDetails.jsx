import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchTodoById } from "./todoSlice";
import "./TodoList.css";

const TodoDetailsPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const selectedTodo = useSelector((state) => state.todos.selectedTodo);
  const loading = useSelector((state) => state.todos.loading);

  useEffect(() => {
    if (id) dispatch(fetchTodoById(id));
  }, [dispatch, id]);

  if (loading) return <p>Loading...</p>;
  if (!selectedTodo) return <p>No todo found.</p>;

  return (
  <div className="todo-details-card">
    <h3>Todo Details by ID</h3>
    <table>
      <tbody>
        <tr>
          <td><strong>ID</strong></td>
          <td>{selectedTodo._id}</td>
        </tr>
        <tr>
          <td><strong>Order No</strong></td>
          <td>{selectedTodo.orderNo}</td>
        </tr>
        <tr>
          <td><strong>Text</strong></td>
          <td>{selectedTodo.text}</td>
        </tr>
        <tr>
          <td><strong>Status</strong></td>
          <td>{selectedTodo.completed ? "Completed" : "Pending"}</td>
        </tr>
      </tbody>
    </table>
  </div>
);

};

export default TodoDetailsPage;
