import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:8080/todos";

// Fetch all tasks
export const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const response = await axios.get(API_URL);
  return response.data;
});

// Add a new tasks
export const addTodo = createAsyncThunk("todos/addTodo", async (text) => {
  const response = await axios.post(API_URL, { text });
  return response.data.todo;
});

// Delete a tasks
export const deleteTodo = createAsyncThunk("todos/deleteTodo", async (id) => {
  await axios.delete(`${API_URL}/${id}`);
  return id;
});
// Fetch a single todo by ID
export const fetchTodoById = createAsyncThunk("todos/fetchTodoById", async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
});

export const updateTodoStatus = createAsyncThunk(
  "todos/updateTodoStatus",
  async ({ id, completed }) => {
    const response = await axios.patch(`${API_URL}/${id}`, { completed });
    return response.data.todo;
  }
);



const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    loading: false,
    error: null,
    selectedTodo: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      })
      .addCase(fetchTodoById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodoById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedTodo = action.payload;
      })
      .addCase(fetchTodoById.rejected, (state, action) => {
        state.loading = false;
        state.selectedTodo = null;
        state.error = action.error.message;
      })
      .addCase(updateTodoStatus.fulfilled, (state, action) => {
        const idx = state.items.findIndex((todo) => todo._id === action.payload._id);
        if (idx >= 0) {
          state.items[idx] = action.payload;
        }
        if (state.selectedTodo?._id === action.payload._id) {
          state.selectedTodo = action.payload;
        }
      });



  },
});

export default todoSlice.reducer;
