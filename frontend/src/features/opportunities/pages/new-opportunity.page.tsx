import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

import { OpportunityForm } from "../components/opportunity-form";

export function NewOpportunityPage() {
  return (
    <>
      <div className="screen-heading">
        <div>
          <span className="screen-eyebrow">NOVA PUBLICAÇÃO</span>
          <h1>Conte sobre a oportunidade</h1>
          <p>
            Informações claras ajudam pessoas da comunidade a entender se a
            vaga combina com elas.
          </p>
        </div>
        <Button variant="outline" render={<Link to="/dashboard" />}>
          <ArrowLeft size={14} aria-hidden="true" />
          Cancelar
        </Button>
      </div>

      <OpportunityForm />
    </>
  );
}
