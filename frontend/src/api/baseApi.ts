import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "../app/store";
import { setCredentials, logout } from "../features/auth/authSlice";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  credentials: "include",

  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }

    return headers;
  },
});

type JSONValue = string | number | boolean | null | JSONObject | JSONArray;
interface JSONObject { [k: string]: JSONValue; }
type JSONArray = Array<JSONValue>;

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  JSONValue,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshResult = await rawBaseQuery(
      {
        url: "/auth/refresh",
        method: "POST",
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      const { accessToken } = (refreshResult.data as {
        data: { accessToken: string };
      }).data;

      api.dispatch(
        setCredentials({
          accessToken,
          user: (api.getState() as RootState).auth.user!,
        })
      );

      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      api.dispatch(logout());
    }
  }

  if (result.error) {
    return {
      error: result.error,
      meta: result.meta,
    };
  }

  if (
    result.data &&
    typeof result.data === "object" &&
    "data" in result.data
  ) {
    return {
      meta: result.meta,
      data: (result.data as { data: JSONValue }).data,
    };
  }

  return {
    meta: result.meta,
    data: result.data as JSONValue,
  };
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,

  tagTypes: ["User", "Exam", "Question", "Attempt", "Leaderboard"],

  endpoints: () => ({}),
});