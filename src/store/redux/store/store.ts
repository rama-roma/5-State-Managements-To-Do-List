import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "../reducers/todo";
import todosSlice  from "../reducers/todos";

export const store = configureStore({
    reducer:{
        todo: todoSlice,
        todos: todosSlice
    }
})