import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";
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
    <form onSubmit={handleSubmit} className="screen-panel" noValidate>
      <div className="panel-heading">
        <div>
          <h2>Avaliar experiência com {targetName}</h2>
          <p>{opportunityTitle}</p>
        </div>
      </div>

      <div className="review-stars small-stars" role="group" aria-label="Nota de 1 a 5">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            aria-label={`${value} estrela${value > 1 ? "s" : ""}`}
            aria-pressed={rating === value}
            onClick={() => setRating(value)}
            style={{
              border: 0,
              padding: 0,
              background: "transparent",
              color: "inherit",
              opacity: value <= rating ? 1 : 0.35,
            }}
          >
            <Star
              size={16}
              fill={value <= rating ? "currentColor" : "none"}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>

      <label className="field" htmlFor="review-comment">
        <span>Comentário</span>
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
        />
      </label>
      {commentError && (
        <p
          id="review-comment-error"
          role="alert"
          style={{ color: "#ba1a1a", fontSize: "9px", marginTop: "6px" }}
        >
          {commentError}
        </p>
      )}

      <button
        className="button button-dark button-small"
        type="submit"
        disabled={mutation.isPending}
        style={{ marginTop: "12px" }}
      >
        {mutation.isPending ? "Enviando..." : "Enviar avaliação"}
      </button>
    </form>
  );
}
