import { notify } from './notify.js';

interface ReviewNotificationInput {
  id: string;
  rating: number;
  targetId: string;
  author: { name: string };
  opportunity: { title: string };
}

export async function notifyReviewReceived(review: ReviewNotificationInput) {
  return notify({
    userId: review.targetId,
    type: 'REVIEW_RECEIVED',
    title: `Você recebeu uma avaliação de ${review.rating}★`,
    body: `${review.author.name} avaliou a experiência na oportunidade "${review.opportunity.title}".`,
  });
}
