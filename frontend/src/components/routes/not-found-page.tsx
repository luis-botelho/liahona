import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/hooks/use-page-meta";

export function NotFoundPage() {
  usePageMeta({
    title: "Página não encontrada",
    description: "O endereço acessado não existe ou não está mais disponível.",
    indexable: false,
    robots: "noindex, follow",
  });

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="empty-screen mx-auto my-16 max-w-2xl"
    >
      <span className="empty-icon" aria-hidden="true">
        <Compass size={20} />
      </span>
      <h1>Página ou vaga não encontrada</h1>
      <p>
        O endereço acessado não existe ou a oportunidade não está mais
        disponível.
      </p>
      <div className="mt-4 flex justify-center">
        <Button render={<Link to="/" />} variant="outline">
          Explorar mural de oportunidades
        </Button>
      </div>
    </main>
  );
}
