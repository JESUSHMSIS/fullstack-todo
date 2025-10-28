import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { type Task } from "../types";

export const taskApi = createApi({
  reducerPath: "taskApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api" }),
  tagTypes: ["Task"],
  endpoints: (builder) => ({
    getTasks: builder.query<Task[], void>({
      query: () => "tasks",
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ _id }) => ({ type: "Task" as const, id: _id })),
              "Task",
            ]
          : ["Task"],
    }),
    addTask: builder.mutation<Task, Partial<Task>>({
      query: (body) => ({ url: "tasks", method: "POST", body }),
      invalidatesTags: ["Task"],
    }),
    toggleTask: builder.mutation<Task, { id: string; done: boolean }>({
      query: ({ id, ...body }) => ({
        url: `tasks/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: (res) => [{ type: "Task", id: res!._id }],
    }),
    deleteTask: builder.mutation<{ id: string }, string>({
      query: (id) => ({ url: `tasks/${id}`, method: "DELETE" }),
      invalidatesTags: (res) => [{ type: "Task", id: res!.id }],
    }),
  }),
});

export const {
  useGetTasksQuery,
  useAddTaskMutation,
  useToggleTaskMutation,
  useDeleteTaskMutation,
} = taskApi;
