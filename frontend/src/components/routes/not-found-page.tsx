import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-3 px-4 text-center"
    >
      <h1 className="text-3xl font-semibold tracking-tight">
        Página não encontrada
      </h1>
      <p className="text-muted-foreground">
        O endereço acessado não existe ou foi movido.
      </p>
      <Link
        to="/"
        className="font-medium text-primary underline-offset-4 hover:underline"
      >
        Voltar para o início
      </Link>
    </main>
  );
}
