import { baseApi } from "../../../api/baseApi";

export const proctorApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    logViolation: builder.mutation<
      { violations: number; terminateExam: boolean },
      { attemptId: string; type: string; snapshotUrl?: string }
    >({
      query: (data) => ({
        url: "/proctor/violation",
        method: "POST",
        body: data,
      }),
    }),

    uploadSnapshot: builder.mutation<
      { saved: boolean },
      { attemptId: string; snapshotUrl: string }
    >({
      query: (data) => ({
        url: "/proctor/snapshot",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useLogViolationMutation, useUploadSnapshotMutation } = proctorApi;