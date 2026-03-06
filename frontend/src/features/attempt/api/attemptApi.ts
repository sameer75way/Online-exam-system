import { baseApi } from "../../../api/baseApi";
import { Attempt } from "../types/attempt.types";

export const attemptApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    startAttempt: builder.mutation<
      { attempt: Attempt },
      { examId: string }
    >({
      query: (data) => ({
        url: "/attempt/start",
        method: "POST",
        body: data,
      }),
    }),

    getAttempt: builder.query<
      { attempt: Attempt },
      string
    >({
      query: (attemptId) => ({
        url: `/attempt/${attemptId}`,
      }),
    }),

    getAttemptByExam: builder.query<
      { attempt: Attempt | null },
      string
    >({
      query: (examId) => ({
        url: `/attempt/exam/${examId}`,
      }),
    }),

    saveAnswer: builder.mutation<
      { attempt: Attempt },
      {
        attemptId: string;
        questionId: string;
        selectedAnswer: string;
        markedForReview: boolean;
      }
    >({
      query: (data) => ({
        url: "/attempt/answer",
        method: "POST",
        body: data,
      }),
    }),

    submitAttempt: builder.mutation<
      { score: number },
      { attemptId: string }
    >({
      query: (data) => ({
        url: "/attempt/submit",
        method: "POST",
        body: data,
      }),
    }),

    getMyAttempts: builder.query<
      { attempts: Pick<Attempt, "_id" | "examId" | "submittedAt" | "score">[] },
      void
    >({
      query: () => ({ url: "/attempt/my" }),
      providesTags: ["Attempt"],
    }),
  }),
});

export const {
  useStartAttemptMutation,
  useGetAttemptQuery,
  useGetAttemptByExamQuery,
  useSaveAnswerMutation,
  useSubmitAttemptMutation,
  useGetMyAttemptsQuery,
} = attemptApi;