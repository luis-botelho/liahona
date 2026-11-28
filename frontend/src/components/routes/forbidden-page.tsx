import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";

export function ForbiddenPage() {
  usePageMeta({
    title: "Acesso restrito",
    description: "Esta área não está disponível para a conta atual.",
    path: "/403",
    indexable: false,
    robots: "noindex, follow",
  });

  return (
    <section className="screen-heading mx-auto max-w-2xl flex-col items-center text-center">
      <div>
        <span className="screen-eyebrow">ACESSO RESTRITO</span>
        <h1>Área restrita para outra conta</h1>
        <p>
          Você pode continuar explorando as oportunidades ou voltar para o seu
          painel no LIA.
        </p>
      </div>
      <span className="empty-icon" aria-hidden="true">
        <Shield size={20} />
      </span>
      <div className="flex flex-wrap justify-center gap-3">
        <Button render={<Link to="/" />} variant="outline">
          Explorar oportunidades
        </Button>
        <Button render={<Link to="/dashboard" />}>Ir para meu painel</Button>
      </div>
      <Link
        to="/login"
        className="section-link"
      >
        Entrar com outra conta
      </Link>
    </section>
  );
}
