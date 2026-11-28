import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

import { useCreateReviewMutation } from "../hooks/use-reviews";

interface ReviewFormProps {
  targetId: string;
  targetName: string;
  opportunityId: string;
  opportunityTitle: string;
  onDone?: () => void;
}

export function ReviewForm({
  targetId,
  targetName,
  opportunityId,
  opportunityTitle,
  onDone,
}: ReviewFormProps) {
  const mutation = useCreateReviewMutation();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [commentError, setCommentError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (comment.trim().length < 3) {
      setCommentError("Escreva um comentário com pelo menos 3 caracteres.");
      return;
    }

    setCommentError(null);

    try {
      await mutation.mutateAsync({
        targetId,
        opportunityId,
        rating,
        comment,
      });
      toast.success("Avaliação enviada com sucesso!");
      onDone?.();
    } catch {
      toast.error("Não foi possível enviar a avaliação.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border bg-muted/30 p-4"
      noValidate
    >
      <p className="text-sm font-medium">
        Avaliar experiência com {targetName}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{opportunityTitle}</p>

      <div className="mt-3 flex gap-1" role="group" aria-label="Nota de 1 a 5">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            aria-label={`${value} estrela${value > 1 ? "s" : ""}`}
            aria-pressed={rating === value}
            onClick={() => setRating(value)}
            className={`text-2xl leading-none transition-colors ${
              value <= rating
                ? "text-amber-600 dark:text-amber-400"
                : "text-muted-foreground/40"
            }`}
          >
            ★
          </button>
        ))}
      </div>

      <div className="mt-3 space-y-2">
        <Label htmlFor="review-comment">Comentário</Label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(event) => {
            setComment(event.target.value);
            if (commentError) setCommentError(null);
          }}
          rows={3}
          maxLength={1000}
          placeholder="Conte como foi a experiência (mínimo 3 caracteres)"
          aria-invalid={Boolean(commentError)}
          aria-describedby={commentError ? "review-comment-error" : undefined}
          className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:border-ring"
        />
        {commentError && (
          <p
            id="review-comment-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {commentError}
          </p>
        )}
      </div>

      <Button
        type="submit"
        size="sm"
        className="mt-3"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? "Enviando..." : "Enviar avaliação"}
      </Button>
    </form>
  );
}
