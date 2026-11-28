export const SITE_NAME = "LIA";
export const DEFAULT_TITLE = "LIA — Oportunidades que transformam";
export const DEFAULT_DESCRIPTION =
  "LIA — oportunidades que transformam: encontre empregos, serviços, cursos e conexões na sua comunidade.";

export interface PageMeta {
  /** Título específico da página; quando ausente, usa o título do site. */
  title?: string;
  /** Descrição em pt-BR; quando ausente, usa a descrição padrão. */
  description?: string;
  /** Caminho canônico. Se omitido, o hook usa `location.pathname`. */
  path?: string;
  /** Rotas públicas e indexáveis. O padrão é `true`. */
  indexable?: boolean;
  /** Sobrescreve `robots` quando a rota precisa de uma regra específica. */
  robots?: string;
}

function normalizePath(path: string): string {
  const [pathname, query] = path.split("?");
  const normalized = `/${pathname.replace(/^\/+|\/+$/g, "")}`;

  return query ? `${normalized}?${query}` : normalized;
}

export function pageTitle(title?: string): string {
  const clean = title?.replace(/\s+/g, " ").trim();

  return clean ? `${clean} | ${SITE_NAME}` : DEFAULT_TITLE;
}

export function metaDescription(description?: string): string {
  const clean = description?.replace(/\s+/g, " ").trim();

  if (!clean) return DEFAULT_DESCRIPTION;

  return clean.length > 160 ? `${clean.slice(0, 157).trimEnd()}…` : clean;
}

export function canonicalUrl(path: string, origin = ""): string {
  return `${origin.replace(/\/$/, "")}${normalizePath(path)}`;
}

export function robotsDirective(meta: PageMeta): string {
  if (meta.robots) return meta.robots;

  return meta.indexable === false ? "noindex, nofollow" : "index, follow";
}

function upsertMeta(
  doc: Document,
  attribute: "name" | "property",
  key: string,
  content: string,
): void {
  let element = doc.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = doc.createElement("meta");
    element.setAttribute(attribute, key);
    doc.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function upsertCanonical(doc: Document, href: string): void {
  let element = doc.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (!element) {
    element = doc.createElement("link");
    element.setAttribute("rel", "canonical");
    doc.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

/**
 * Aplica metadados da rota no documento. Não emite `og:image`: não há imagem
 * com origem e licença confirmadas para representar o LIA.
 */
export function applyDocumentMeta(
  meta: PageMeta,
  doc: Document = document,
  origin: string = window.location.origin,
): void {
  const title = pageTitle(meta.title);
  const description = metaDescription(meta.description);
  const url = canonicalUrl(meta.path ?? "/", origin);

  doc.title = title;
  upsertMeta(doc, "name", "description", description);
  upsertMeta(doc, "name", "robots", robotsDirective(meta));
  upsertMeta(doc, "property", "og:type", "website");
  upsertMeta(doc, "property", "og:locale", "pt_BR");
  upsertMeta(doc, "property", "og:site_name", SITE_NAME);
  upsertMeta(doc, "property", "og:title", title);
  upsertMeta(doc, "property", "og:description", description);
  upsertMeta(doc, "property", "og:url", url);
  upsertMeta(doc, "name", "twitter:card", "summary");
  upsertMeta(doc, "name", "twitter:title", title);
  upsertMeta(doc, "name", "twitter:description", description);
  upsertCanonical(doc, url);
}
