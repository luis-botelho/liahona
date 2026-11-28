import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function ForbiddenPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-16 text-center">
      <span
        aria-hidden="true"
        className="grid size-14 place-items-center rounded-lg bg-primary/10 font-mono text-mono-sm font-semibold text-primary"
      >
        403
      </span>
      <h1>Área restrita para outra conta</h1>
      <p className="font-body text-body-md text-muted-foreground">
        Você pode continuar explorando as oportunidades ou voltar para o seu
        painel no LIA.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button render={<Link to="/" />}>Explorar oportunidades</Button>
        <Button render={<Link to="/dashboard" />} variant="outline">
          Ir para meu painel
        </Button>
      </div>
      <Link
        to="/login"
        className="font-label text-label-md font-semibold text-primary underline-offset-4 hover:underline"
      >
        Entrar com outra conta
      </Link>
    </section>
  );
}
