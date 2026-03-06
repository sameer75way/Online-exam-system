import { baseApi } from "../../../api/baseApi";

export const leaderboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLeaderboard: builder.query<any, string>({
      query: (examId) => ({
        url: `/attempt/leaderboard/${examId}`,
      }),
    }),
  }),
});

export const { useGetLeaderboardQuery } = leaderboardApi;