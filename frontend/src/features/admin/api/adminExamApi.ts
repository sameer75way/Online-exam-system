import { baseApi } from "../../../api/baseApi";

export interface ProctorLog {
  _id: string;
  type: string;
  createdAt: string;
}

export interface ExamAttemptDetail {
  attemptId: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  score?: number;
  startedAt: string;
  submittedAt?: string;
  violations: number;
  proctorLogs: ProctorLog[];
}

export interface ExamAttemptsResponse {
  success: boolean;
  message: string;
  data: {
    attempts: ExamAttemptDetail[];
  };
}

export const adminExamApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getExamAttemptsAdmin: builder.query<ExamAttemptsResponse, string>({
      query: (examId) => ({
        url: `/admin/exams/${examId}/attempts`,
      }),
      providesTags: ["Attempt"],
    }),
  }),
});

export const { useGetExamAttemptsAdminQuery } = adminExamApi;
