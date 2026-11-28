import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-4 py-16 text-center"
    >
      <span
        aria-hidden="true"
        className="grid size-14 place-items-center rounded-lg bg-primary/10 font-mono text-mono-sm font-semibold text-primary"
      >
        404
      </span>
      <h1>Página ou vaga não encontrada</h1>
      <p className="font-body text-body-md text-muted-foreground">
        O endereço acessado não existe ou a oportunidade não está mais
        disponível.
      </p>
      <Button render={<Link to="/" />} variant="outline">
        Explorar mural de oportunidades
      </Button>
    </main>
  );
}
