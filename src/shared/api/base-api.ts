// src/shared/api/baseApi.ts
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  FetchBaseQueryMeta,
  QueryReturnValue,
} from "@reduxjs/toolkit/query";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:4004",
  credentials: "include",
  prepareHeaders: (headers) => {
    if (!headers.has("accept")) headers.set("accept", "application/json");
    return headers;
  },
});

let refreshing: Promise<
  QueryReturnValue<unknown, FetchBaseQueryError, FetchBaseQueryMeta | null>
> | null;

const isAuthEndpoint = (args: string | FetchArgs) => {
  const url = typeof args === "string" ? args : args.url;
  return (
    typeof url === "string" &&
    (url.includes("/refresh") ||
      url.includes("/sign-in") ||
      url.includes("/sign-up"))
  );
};

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401 && !isAuthEndpoint(args)) {
    if (!refreshing) {
      refreshing = Promise.resolve(
        rawBaseQuery(
          {
            url: "/api/v1/auth/refresh",
            method: "POST",
            credentials: "include",
          },
          api,
          extraOptions
        )
      ).finally(() => {
        refreshing = null;
      });
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Game"],
  endpoints: () => ({}),
});
