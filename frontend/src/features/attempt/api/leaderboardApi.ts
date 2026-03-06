import { baseApi } from "../../../api/baseApi";

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  score: number;
  submittedAt: string;
}

export interface LeaderboardResponse {
  message: string;
  data: {
    leaderboard: LeaderboardEntry[];
  };
}

export const leaderboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getLeaderboard: builder.query<LeaderboardResponse, string>({
      query: (examId) => ({
        url: `/attempt/leaderboard/${examId}`,
      }),
    }),
  }),
});

export const { useGetLeaderboardQuery } = leaderboardApi;