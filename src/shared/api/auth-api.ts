import { baseApi } from "./base-api";
import {
  AuthResponse,
  LoginRequestDTO,
  RegisterRequestDTO,
  UserDTO,
} from "./contracts/auth";
import { ErrorResponse } from "./contracts/common";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<AuthResponse, RegisterRequestDTO>({
      query: (body) => ({
        url: "/api/v1/auth/register",
        method: "POST",
        body,
      }),

      invalidatesTags: ["User"],

      transformErrorResponse: (response: ErrorResponse) => {
        return {
          status: response.status,
          message: response.data?.message || "Registration failed",
          errors: response.data?.errors || [],
        };
      },
    }),

    login: builder.mutation<AuthResponse, LoginRequestDTO>({
      query: (body) => ({
        url: "/api/v1/auth/login",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
      transformErrorResponse: (response: ErrorResponse) => {
        return {
          status: response.status,
          message: response.data?.message || "Login failed",
          errors: response.data?.errors || [],
        };
      },
    }),

    refresh: builder.mutation<{ accessToken?: string }, void>({
      query: () => ({
        url: "/api/v1/auth/refresh",
        method: "POST",
      }),
    }),

    me: builder.query<{ user: UserDTO }, void>({
      query: () => ({
        url: "/api/v1/auth/me",
      }),
      providesTags: ["User"],

      keepUnusedDataFor: 300,
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/api/v1/auth/logout",
        method: "POST",
      }),

      invalidatesTags: ["User"],

      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;

          dispatch(baseApi.util.resetApiState());
        } catch (error) {
          console.error("Logout failed:", error);
        }
      },
    }),

    logoutAll: builder.mutation<void, void>({
      query: () => ({
        url: "/api/v1/auth/logout-all",
        method: "POST",
      }),
      invalidatesTags: ["User"],
      onQueryStarted: async (_, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
          dispatch(baseApi.util.resetApiState());
        } catch (error) {
          console.error("Logout all failed:", error);
        }
      },
    }),

    requestEmailVerification: builder.mutation<
      { ok: boolean },
      { email: string }
    >({
      query: (body) => ({
        url: "/api/v1/auth/verify-email/request",
        method: "POST",
        body,
      }),
    }),

    confirmEmailVerification: builder.mutation<
      { ok: boolean },
      { token: string }
    >({
      query: (body) => ({
        url: "/api/v1/auth/verify-email/confirm",
        method: "POST",
        body,
      }),
      invalidatesTags: ["User"],
    }),

    requestPasswordReset: builder.mutation<{ ok: boolean }, { email: string }>({
      query: (body) => ({
        url: "/api/v1/auth/password-reset/request",
        method: "POST",
        body,
      }),
    }),

    confirmPasswordReset: builder.mutation<
      { ok: boolean },
      { token: string; password: string }
    >({
      query: (body) => ({
        url: "/api/v1/auth/password-reset/confirm",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useRegisterMutation,
  useLoginMutation,
  useRefreshMutation,
  useMeQuery,
  useLogoutMutation,
  useLogoutAllMutation,
  useRequestEmailVerificationMutation,
  useConfirmEmailVerificationMutation,
  useRequestPasswordResetMutation,
  useConfirmPasswordResetMutation,
} = authApi;
