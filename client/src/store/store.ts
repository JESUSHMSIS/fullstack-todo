import { configureStore } from "@reduxjs/toolkit";
import { taskApi } from "./taskApi";

export const store = configureStore({
  reducer: {
    [taskApi.reducerPath]: taskApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(taskApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
