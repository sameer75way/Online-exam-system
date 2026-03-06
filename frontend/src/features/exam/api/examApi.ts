import { baseApi } from "../../../api/baseApi";
import { Exam } from "../types/exam.types";

interface CreateExamPayload {
  title: string;
  description?: string;
  duration: number;
  totalMarks: number;
  startTime: string;
  endTime: string;
}

interface UpdateExamPayload {
  examId: string;
  title?: string;
  description?: string;
  duration?: number;
  totalMarks?: number;
}

export const examApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createExam: builder.mutation<{ exam: Exam }, CreateExamPayload>({
      query: (data) => ({
        url: "/exams",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Exam"],
    }),

    getExams: builder.query<{ exams: Exam[] }, void>({
      query: () => ({ url: "/exams" }),
      providesTags: ["Exam"],
    }),

    getExamById: builder.query<{ exam: Exam }, string>({
      query: (examId) => ({ url: `/exams/${examId}` }),
      providesTags: ["Exam"],
    }),

    updateExam: builder.mutation<{ exam: Exam }, UpdateExamPayload>({
      query: ({ examId, ...data }) => ({
        url: `/exams/${examId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Exam"],
    }),

    deleteExam: builder.mutation<void, string>({
      query: (examId) => ({
        url: `/exams/${examId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Exam"],
    }),
  }),
});

export const {
  useCreateExamMutation,
  useGetExamsQuery,
  useGetExamByIdQuery,
  useUpdateExamMutation,
  useDeleteExamMutation,
} = examApi;