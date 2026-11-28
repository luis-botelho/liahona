import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { applyDocumentMeta, type PageMeta } from "@/lib/seo";

/** Mantém título, descrição, canonical e metadados sociais alinhados à rota. */
export function usePageMeta({
  title,
  description,
  path,
  indexable = true,
  robots,
}: PageMeta): void {
  const location = useLocation();
  const canonicalPath = path ?? location.pathname;

  useEffect(() => {
    applyDocumentMeta({
      title,
      description,
      path: canonicalPath,
      indexable,
      robots,
    });
  }, [title, description, canonicalPath, indexable, robots]);
}
