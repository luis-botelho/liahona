import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Check } from "lucide-react";

import { ErrorState, LoadingState } from "@/components/ui/query-state";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";

import {
  useCoursesQuery,
  useRecommendedCoursesQuery,
} from "../hooks/use-learning";
import type { CourseSummary, RecommendedCourse } from "../types/learning";

function SourceBadge({ source }: { source: "LIA" | "EXTERNAL" }) {
  return source === "LIA" ? (
    <span className="type-label type-job">Curso da LIA</span>
  ) : (
    <span className="type-label type-service">Curso externo</span>
  );
}

function LessonProgress({ course }: { course: CourseSummary }) {
  const { enrollment } = course;

  if (!enrollment) return null;

  const completed = enrollment.completedLessonIds.length;

  if (enrollment.status === "COMPLETED") {
    return (
      <span className="match-label">
        <Check size={12} aria-hidden="true" /> Concluído
      </span>
    );
  }

  return <span className="match-label">{completed}/{course.lessonCount} aulas</span>;
}

function CourseCard({ course }: { course: CourseSummary }) {
  return (
    <article className="mini-opportunity">
      <span className="company-mark sage" aria-hidden="true">
        <BookOpen size={17} />
      </span>
      <div className="mini-opportunity-copy">
        <div className="card-meta">
          <SourceBadge source={course.source} />
          <LessonProgress course={course} />
        </div>
        <Link to={`/learning/${course.id}`} className="mini-opportunity-title">
          {course.title}
        </Link>
        <span className="mini-company">
          {course.provider}
          {course.category ? ` · ${course.category}` : ""}
        </span>
        <p className="card-meta line-clamp-2">{course.description}</p>
        <div className="tag-list">
          {course.skills.map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>
      <Link to={`/learning/${course.id}`} className="mini-arrow" aria-label={`Ver curso ${course.title}`}>
        <ArrowRight size={15} />
      </Link>
    </article>
  );
}

function RecommendedSection({ items }: { items: RecommendedCourse[] }) {
  const recommended = items.filter((item) => item.score > 0).slice(0, 3);

  if (recommended.length === 0) return null;

  return (
    <section className="screen-section">
      <div className="section-title-row">
        <div>
          <span className="screen-eyebrow">PARA VOCÊ</span>
          <h2>Recomendados para você</h2>
        </div>
      </div>
      <p className="screen-heading-p">
        Baseados nos seus interesses e habilidades que você ainda pode
        desenvolver.
      </p>
      <div className="recommendation-list">
        {recommended.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </section>
  );
}

export function LearningCatalogPage() {
  const { user } = useAuth();
  const courses = useCoursesQuery();
  const recommended = useRecommendedCoursesQuery();

  usePageMeta({
    title: "Aprender e evoluir",
    description: "Cursos gratuitos para desenvolver habilidades e o perfil profissional.",
    path: "/learning",
    indexable: false,
  });

  const showRecommended = user?.role === "WORKER" && recommended.isSuccess;

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">APRENDER E EVOLUIR</span>
          <h1>Aprender e evoluir</h1>
          <p>
            Cursos gratuitos para desenvolver habilidades e melhorar seu perfil
            profissional.
          </p>
        </div>
      </div>

      {showRecommended && <RecommendedSection items={recommended.data} />}

      <section className="screen-section">
        <div className="section-title-row">
          <div>
            <span className="screen-eyebrow">CATÁLOGO</span>
            <h2>Todos os cursos</h2>
          </div>
        </div>
        {courses.isPending && <LoadingState>Carregando cursos...</LoadingState>}
        {courses.isError && (
          <ErrorState onRetry={() => courses.refetch()}>
            Não foi possível carregar os cursos.
          </ErrorState>
        )}
        {courses.isSuccess && courses.data.length === 0 && (
          <div className="empty-screen">
            <h3>Nenhum curso por enquanto</h3>
            <p>Volte em breve para ver novas possibilidades de aprendizagem.</p>
          </div>
        )}
        {courses.isSuccess && courses.data.length > 0 && (
          <div className="recommendation-list">
            {courses.data.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
