import { createBrowserRouter } from "react-router-dom";

import { AppLayout } from "@/components/layout/app-layout";
import { PublicLayout } from "@/components/layout/public-layout";
import { LoginPage } from "@/features/auth/pages/login.page";
import { RegisterPage } from "@/features/auth/pages/register.page";
import { ForgotPasswordPage } from "@/features/auth/pages/forgot-password.page";
import { ResetPasswordPage } from "@/features/auth/pages/reset-password.page";
import { DashboardPage } from "@/features/dashboard/pages/dashboard.page";
import { MyApplicationsPage } from "@/features/applications/pages/my-applications.page";
import { NewOpportunityPage } from "@/features/opportunities/pages/new-opportunity.page";
import { EditOpportunityPage } from "@/features/opportunities/pages/edit-opportunity.page";
import { OpportunityDetailPage } from "@/features/opportunities/pages/opportunity-detail.page";
import { PublicFeedPage } from "@/features/opportunities/pages/public-feed.page";
import { SearchPage } from "@/features/search/pages/search.page";
import { PublicReviewsPage } from "@/features/reviews/pages/public-reviews.page";
import { OpportunityApplicationsPage } from "@/features/opportunities/pages/opportunity-applications.page";
import { ProfilePage } from "@/features/profiles/pages/profile.page";
import { NotificationsPage } from "@/features/notifications/pages/notifications.page";
import { CertificatePublicPage } from "@/features/learning/pages/certificate-public.page";
import { CourseDetailPage } from "@/features/learning/pages/course-detail.page";
import { LearningCatalogPage } from "@/features/learning/pages/learning-catalog.page";

import { ProtectedRoute } from "@/components/routes/protected-route";
import { RecruiterRoute } from "@/components/routes/recruiter-route";
import { AdminRoute } from "@/components/routes/admin-route";
import { NotFoundPage } from "@/components/routes/not-found-page";
import { ForbiddenPage } from "@/components/routes/forbidden-page";
import { AdminPage } from "@/features/admin/pages/admin.page";
import { PrivacyPage } from "@/features/account/pages/privacy.page";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <PublicFeedPage />,
      },
      {
        path: "/search",
        element: <SearchPage />,
      },
      {
        path: "/opportunities/:id",
        element: <OpportunityDetailPage />,
      },
      {
        path: "/users/:userId/reviews",
        element: <PublicReviewsPage />,
      },
      {
        path: "/403",
        element: <ForbiddenPage />,
      },
      {
        path: "/privacy",
        element: <PrivacyPage />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
  {
    path: "/reset-password",
    element: <ResetPasswordPage />,
  },
  {
    path: "/certificates/:code",
    element: <CertificatePublicPage />,
  },
  {
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/recruiter",
        element: (
          <RecruiterRoute>
            <DashboardPage />
          </RecruiterRoute>
        ),
      },
      {
        path: "/recruiter/profile",
        element: (
          <RecruiterRoute>
            <ProfilePage />
          </RecruiterRoute>
        ),
      },
      {
        path: "/admin",
        element: (
          <AdminRoute>
            <AdminPage />
          </AdminRoute>
        ),
      },
      {
        path: "/profile",
        element: <ProfilePage />,
      },
      {
        path: "/applications",
        element: <MyApplicationsPage />,
      },
      {
        path: "/notifications",
        element: <NotificationsPage />,
      },
      {
        path: "/learning",
        element: <LearningCatalogPage />,
      },
      {
        path: "/learning/:id",
        element: <CourseDetailPage />,
      },
      {
        path: "/opportunities/:id/applications",
        element: (
          <RecruiterRoute>
            <OpportunityApplicationsPage />
          </RecruiterRoute>
        ),
      },
      {
        path: "/opportunities/new",
        element: <NewOpportunityPage />,
      },
      {
        path: "/opportunities/:id/edit",
        element: <EditOpportunityPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);