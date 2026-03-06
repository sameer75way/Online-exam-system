import { baseApi } from "../../../api/baseApi";
import { LeaderboardEntry } from "../types/leaderboard.types";

export const leaderboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLeaderboard: builder.query<
      { leaderboard: LeaderboardEntry[] },
      string
    >({
      query: (examId) => ({
        url: `/leaderboard/${examId}`,
      }),
    }),
  }),
});

export const { useGetLeaderboardQuery } = leaderboardApi;