import { baseApi } from "../../../api/baseApi";

interface AdminAnalytics {
  totalExams: number;
  totalUsers: number;
  totalAttempts: number;
  averageScore: number;
  topPerformer: {
    name: string;
    score: number;
    exam: string;
  } | null;
}

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminAnalytics: builder.query<{ analytics: AdminAnalytics }, void>({
      query: () => ({ url: "/admin/analytics" }),
    }),
  }),
});

export const { useGetAdminAnalyticsQuery } = adminApi;
