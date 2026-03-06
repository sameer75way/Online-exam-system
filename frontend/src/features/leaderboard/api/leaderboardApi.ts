import { baseApi } from "../../../api/baseApi";
import { LeaderboardEntry } from "../types/leaderboard.types";

export type { LeaderboardEntry };

export interface LeaderboardResponse {
  success: boolean;
  message: string;
  data: {
    leaderboard: LeaderboardEntry[];
  };
}

export const leaderboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLeaderboard: builder.query<LeaderboardResponse, string>({
      query: (examId) => ({
        url: `/leaderboard/${examId}`,
      }),
    }),
  }),
});

export const { useGetLeaderboardQuery } = leaderboardApi;