import type { ReactNode } from "react";

import { BrandMark } from "@/components/layout/brand-mark";
import { Card, CardContent } from "@/components/ui/card";

/** Casca compartilhada das telas de autenticação, sem exigir login. */
export function AuthShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <div className="flex justify-center">
            <BrandMark to="/" subtitle="Oportunidades que transformam" />
          </div>
          <h1 className="mt-5 text-headline-lg-mobile sm:text-headline-lg">
            {title}
          </h1>
          <p className="mx-auto mt-2 max-w-sm font-body text-body-md text-muted-foreground">
            {description}
          </p>
        </div>

        <Card>
          <CardContent>{children}</CardContent>
        </Card>
      </div>
    </main>
  );
}
