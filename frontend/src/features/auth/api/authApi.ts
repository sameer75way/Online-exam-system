import { baseApi } from "../../../api/baseApi";
import type { AuthUser } from "../../../types/auth.types";
import type { RootState } from "../../../app/store";
import { setCredentials } from "../authSlice";

export type { AuthUser };

interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, { email: string; password: string }>({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
    }),

    register: builder.mutation<
      { user: AuthUser },
      { name: string; email: string; password: string }
    >({
      query: (data) => ({
        url: "/auth/register",
        method: "POST",
        body: data,
      }),
    }),

    forgotPassword: builder.mutation<void, { email: string }>({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: data,
      }),
    }),

    resetPassword: builder.mutation<
      void,
      { token: string; otp: string; password: string }
    >({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        body: data,
      }),
    }),

    getCurrentUser: builder.query<AuthUser, void>({
      query: () => ({
        url: "/auth/me",
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled, getState }) {
        try {
          const { data: user } = await queryFulfilled;
          const token = (getState() as RootState).auth.accessToken;
          if (token) {
            dispatch(setCredentials({ accessToken: token, user }));
          }
        } catch {
          // baseQuery handles 401 out automatically
        }
      },
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useGetCurrentUserQuery,
  useLogoutMutation,
} = authApi;