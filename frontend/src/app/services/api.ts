import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const BASE_URL = import.meta.env.VITE_API_URL || "";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: `${BASE_URL}/api` }),
  endpoints: (builder) => ({
    getHealth: builder.query<{ status: string; database: string }, void>({
      query: () => "/health",
    }),
  }),
});

export const { useGetHealthQuery } = api;
