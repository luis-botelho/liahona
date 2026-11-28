import { ArrowRight, Check, Download, ShieldCheck, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

import { PrivacyPanel } from "@/features/account/components/privacy-panel";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { usePageMeta } from "@/hooks/use-page-meta";

const DATA_USED = [
  "Conta e perfil: nome, e-mail, cidade, habilidades e o que você escolhe mostrar.",
  "Candidaturas e interesses: oportunidades, status e histórico das suas interações.",
  "Notificações e preferências: avisos que você decidiu receber.",
  "Avaliações e aprendizado: o que você publicou e os cursos que iniciou ou concluiu.",
];

const RIGHTS = [
  "Consultar e baixar seus dados em JSON.",
  "Solicitar a exclusão da conta e dos dados associados.",
  "Alterar consentimentos e preferências no seu perfil.",
];

export function PrivacyPage() {
  const { user } = useAuth();
  const panelHref = user
    ? "#privacy-lgpd"
    : "/login?returnTo=%2Fprivacy";

  usePageMeta({
    title: "Privacidade e dados",
    description:
      "Saiba quais dados o LIA guarda, como compartilhar seu perfil e como exportar ou excluir suas informações.",
    path: "/privacy",
  });

  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">PRIVACIDADE E DADOS</span>
          <h1>Seus dados, suas regras.</h1>
          <p className="screen-heading-p">
            O LIA pede só o que ajuda a aproximar você de uma oportunidade. Você
            decide o que compartilha e pode pedir a exclusão quando quiser.
          </p>
        </div>
        <Link className="button button-outline" to={panelHref}>
          {user ? "Ir para meus dados" : "Entrar para gerenciar"}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="privacy-content">
        <section className="screen-panel">
          <div className="panel-heading">
            <div>
              <h2>O que o LIA guarda</h2>
              <p>Informações usadas para mostrar oportunidades e cuidar da sua conta.</p>
            </div>
            <span className="privacy-icon">
              <ShieldCheck size={17} aria-hidden="true" />
            </span>
          </div>

          <ul className="privacy-checklist privacy-data-list">
            {DATA_USED.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="inline-information">
            <span aria-hidden="true"><ShieldCheck size={15} /></span>
            <p>
              Nome, foto, cidade e habilidades que você preencheu podem aparecer
              para a comunidade. Quando você ativa a opção de aparecer para
              contratantes, seu perfil entra na busca de profissionais. Seu
              WhatsApp só aparece quando você autoriza.
            </p>
          </div>

          <h2 className="privacy-subheading">WhatsApp só com autorização</h2>
          <p>
            O contato de um contratante aparece nas oportunidades públicas
            somente quando ele autorizou. Para receber avisos no WhatsApp, é
            preciso permitir no perfil e manter a preferência de notificação
            ativa.
          </p>
        </section>

        <section className="screen-panel">
          <div className="panel-heading">
            <div>
              <h2>O que você pode fazer</h2>
              <p>Ações disponíveis na sua conta, sem depender de terceiros.</p>
            </div>
          </div>

          <ul className="privacy-checklist">
            {RIGHTS.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="privacy-actions">
            <Link to={panelHref}>
              <Download size={15} aria-hidden="true" /> Exportar dados
            </Link>
            <Link to={panelHref}>
              <Trash2 size={15} aria-hidden="true" /> Excluir conta
            </Link>
          </div>

          <p className="privacy-disclaimer">
            Este texto descreve o funcionamento atual do LIA. A revisão
            jurídica formal do aviso de privacidade continua pendente.
          </p>

          <Link className="text-action" to={panelHref}>
            {user ? "Abrir meus dados" : "Entrar para exportar ou excluir"}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      </div>

      {user && <PrivacyPanel />}
    </>
  );
}
