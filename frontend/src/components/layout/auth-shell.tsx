import type { ReactNode } from "react";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { BrandMark } from "@/components/layout/brand-mark";

/** Casca compartilhada das telas de autenticação, sem exigir login. */
export function AuthShell({
  title,
  description,
  eyebrow = "BEM-VINDO AO LIA",
  children,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <main className="auth-page">
      <header className="auth-header">
        <BrandMark to="/" />
        <Link to="/" className="auth-back">
          <ArrowLeft size={15} /> Voltar para o mural
        </Link>
      </header>

      <div className="auth-layout">
        <section className="auth-pitch">
          <span className="auth-pitch-mark" aria-hidden="true">
            <Compass size={21} />
          </span>
          <span className="screen-eyebrow">{eyebrow}</span>
          <h1>Seu próximo passo começa por perto.</h1>
          <p>Oportunidades locais, conexões reais e um caminho no seu ritmo.</p>
          <div className="auth-pitch-note">
            <Sparkles size={14} /> Uma comunidade que cresce junto.
          </div>
          <div className="auth-pitch-decoration" aria-hidden="true">
            <span>lia.</span>
            <div />
            <i>✳</i>
          </div>
        </section>

        <section className="auth-card">
          <div className="auth-form-heading">
            <span className="auth-eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          {children}
        </section>
      </div>

      <footer className="auth-footer">
        <span aria-hidden="true">lia.</span>
        <span>Oportunidades que movem a gente.</span>
        <Link to="/privacy">Privacidade</Link>
      </footer>
    </main>
  );
}
