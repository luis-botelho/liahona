import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer id="comunidade" className={cn("footer", className)}>
      <Link to="/" className="footer-brand" aria-label="LIA, início">
        lia<span>.</span>
      </Link>
      <span>Um caminho mais perto para novas possibilidades.</span>
      <nav aria-label="Rodapé" className="footer-nav">
        <Link to="/#como-funciona">Como funciona</Link>
        <Link to="/search">Explorar oportunidades</Link>
        <Link to="/privacy">Privacidade</Link>
      </nav>
    </footer>
  );
}
