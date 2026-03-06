import { baseApi } from "../../../api/baseApi";
import { Question } from "../types/question.types";

export const questionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createQuestion: builder.mutation<
      Question,
      {
        examId: string;
        question: string;
        type: "MCQ" | "TRUE_FALSE";
        options?: string[];
        correctAnswer: string;
        marks: number;
      }
    >({
      query: (data) => ({
        url: "/questions",
        method: "POST",
        body: data,
      }),

      invalidatesTags: ["Question"],
    }),

    getQuestionsByExam: builder.query<
      { questions: Question[] },
      string
    >({
      query: (examId) => ({
        url: `/questions/exam/${examId}`,
      }),
      providesTags: ["Question"],
    }),

    deleteQuestion: builder.mutation<void, string>({
      query: (id) => ({
        url: `/questions/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: ["Question"],
    }),
  }),
});

export const {
  useCreateQuestionMutation,
  useGetQuestionsByExamQuery,
  useDeleteQuestionMutation,
} = questionApi;