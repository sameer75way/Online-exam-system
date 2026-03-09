import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";
import AdminRoute from "../components/common/AdminRoute";
import PublicRoute from "../components/common/PublicRoute";
import LazyWrapper from "../components/common/LazyWrapper";

const LoginPage = lazy(() => import("../pages/LoginPage"));
const RegisterPage = lazy(() => import("../features/auth/pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("../features/auth/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("../features/auth/pages/ResetPasswordPage"));
const LandingPage = lazy(() => import("../pages/LandingPage"));
const DashboardPage = lazy(() => import("../pages/Dashboard"));
const ExamListPage = lazy(() => import("../features/exam/pages/ExamListPage"));
const QuestionListPage = lazy(() => import("../features/question/pages/QuestionListPage"));
const ExamPlayerPage = lazy(() => import("../features/attempt/pages/ExamPlayerPage"));
const ResultsPage = lazy(() => import("../features/result/pages/ResultsPage"));
const ResultDetailPage = lazy(() => import("../features/result/pages/ResultDetailPage"));
const LeaderboardPage = lazy(() => import("../features/leaderboard/pages/LeaderboardPage"));
const AdminAnalyticsPage = lazy(() => import("../features/admin/pages/AdminAnalyticsPage"));
const AdminExamAttemptsPage = lazy(() => import("../features/admin/pages/AdminExamAttemptsPage"));
const EditExamPage = lazy(() => import("../features/exam/pages/EditExamPage"));
const NotFound = lazy(() => import("../pages/NotFound"));


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyWrapper>
            <PublicRoute>
              <LandingPage />
            </PublicRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "login",
        element: (
          <LazyWrapper>
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "register",
        element: (
          <LazyWrapper>
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "forgot-password",
        element: (
          <LazyWrapper>
            <PublicRoute>
              <ForgotPasswordPage />
            </PublicRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "reset-password",
        element: (
          <LazyWrapper>
            <PublicRoute>
              <ResetPasswordPage />
            </PublicRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "dashboard",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "exams",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <ExamListPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "questions/:examId",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <QuestionListPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "exam/:examId",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <ExamPlayerPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "results",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <ResultsPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "results/:attemptId",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <ResultDetailPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "leaderboard/:examId",
        element: (
          <LazyWrapper>
            <ProtectedRoute>
              <LeaderboardPage />
            </ProtectedRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "admin",
        element: (
          <LazyWrapper>
            <AdminRoute>
              <AdminAnalyticsPage />
            </AdminRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "admin/exams/:examId/attempts",
        element: (
          <LazyWrapper>
            <AdminRoute>
              <AdminExamAttemptsPage />
            </AdminRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "admin/exams/edit/:examId",
        element: (
          <LazyWrapper>
            <AdminRoute>
              <EditExamPage />
            </AdminRoute>
          </LazyWrapper>
        ),
      },
      {
        path: "*",
        element: (
          <LazyWrapper>
            <NotFound />
          </LazyWrapper>
        ),
      },
    ],
  },
]);