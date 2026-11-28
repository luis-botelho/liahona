import { useLocation } from "react-router-dom";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";

import { RecruiterDashboard } from "../components/recruiter-dashboard";
import { WorkerDashboard } from "../components/worker-dashboard";

export function DashboardPage() {
  const { user } = useAuth();
  const location = useLocation();
  const isRecruiterArea = location.pathname.startsWith("/recruiter");

  usePageMeta({
    title: isRecruiterArea ? "Painel da empresa" : "Seu painel",
    description: isRecruiterArea
      ? "Acompanhe suas publicações e pessoas interessadas nas oportunidades."
      : "Veja oportunidades, candidaturas e avisos feitos para você.",
    path: location.pathname,
    indexable: false,
  });

  if (!user) return null;

  if (user.role === "RECRUITER") {
    return <RecruiterDashboard />;
  }

  return <WorkerDashboard />;
}