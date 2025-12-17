import { createSlice, createAsyncThunk} from "@reduxjs/toolkit";

export interface Todo {
  id: number;
  name: string;
  status: boolean;
}

interface TodosState {
  data: Todo[];
  dataById: Todo | null;
}

const initialState: TodosState = {
  data: [],
  dataById: null,
};

const url = "http://localhost:3000/data";

export const getUser = createAsyncThunk<Todo[]>(
  "todos/getUser",
  async () => {
    const response = await fetch(url);
    return await response.json();
  }
);

export const getById = createAsyncThunk<Todo, number>(
  "todos/getById",
  async (id) => {
    const response = await fetch(`${url}/${id}`);
    return await response.json();
  }
);

export const deleteUser = createAsyncThunk<void, number>(
  "todos/deleteUser",
  async (id, { dispatch }) => {
    await fetch(`${url}/${id}`, { method: "DELETE" });
    dispatch(getUser());
  }
);

export const addUser = createAsyncThunk<Todo, Omit<Todo, "id">>(
  "todos/addUser",
  async (user, { dispatch }) => {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    const data = await response.json();
    dispatch(getUser());
    return data;
  }
);

export const editUser = createAsyncThunk<Todo, Todo>(
  "todos/editUser",
  async (user, { dispatch }) => {
    const response = await fetch(`${url}/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: user.name,
        status: user.status,
      }),
    });
    const data = await response.json();
    dispatch(getUser());
    return data;
  }
);

export const checkout = createAsyncThunk<void, number>(
  "todos/checkout",
  async (id, { dispatch }) => {
    const user: Todo = await (await fetch(`${url}/${id}`)).json();

    await fetch(`${url}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...user, status: !user.status }),
    });

    dispatch(getUser());
  }
);

export const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUser.fulfilled, (state, action: PayloadAction<Todo[]>) => {
        state.data = action.payload;
      })
      .addCase(getById.fulfilled, (state, action: PayloadAction<Todo>) => {
        state.dataById = action.payload;
      });
  },
});

export default todosSlice.reducer;
