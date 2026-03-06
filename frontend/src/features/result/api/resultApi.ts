import { baseApi } from "../../../api/baseApi";
import { ResultDetail, ResultSummary } from "../types/result.types";

export const resultApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyResults: builder.query<{ results: ResultSummary[] }, void>({
      query: () => ({
        url: "/results/me",
      }),
    }),

    getResult: builder.query<{ result: ResultDetail }, string>({
      query: (attemptId) => ({
        url: `/results/${attemptId}`,
      }),
    }),
  }),
});

export const {
  useGetMyResultsQuery,
  useGetResultQuery,
} = resultApi;