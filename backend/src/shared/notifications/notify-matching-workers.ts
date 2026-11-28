import { prisma } from '../../infrastructure/database/prisma.js';
import { scoreOpportunity } from '../matching/match.js';
import { sendWhatsAppOpportunityNotification } from '../whatsapp/whatsapp-notification.service.js';
import { notify } from './notify.js';

interface NotifiableOpportunity {
  id: string;
  title: string;
  location?: string | null;
  category?: string | null;
  tags: string[];
}

const MATCH_THRESHOLD = 60;

export async function notifyMatchingWorkers(
  opportunity: NotifiableOpportunity,
): Promise<void> {
  const workers = await prisma.user.findMany({
    where: {
      role: 'WORKER',
      workerProfile: { isNot: null },
    },
    select: {
      id: true,
      notifyByWhatsapp: true,
      workerProfile: {
        select: {
          whatsapp: true,
          whatsappOptIn: true,
          skills: true,
          interests: true,
          city: true,
        },
      },
    },
  });

  const tasks: Promise<unknown>[] = [];

  for (const worker of workers) {
    const profile = worker.workerProfile;

    if (!profile) continue;

    const { matchScore } = scoreOpportunity(opportunity, profile);

    if (matchScore < MATCH_THRESHOLD) continue;

    tasks.push(
      notify({
        userId: worker.id,
        type: 'NEW_OPPORTUNITY',
        title: `Nova oportunidade: ${opportunity.title}`,
        body: `Há uma nova oportunidade com ${matchScore}% de compatibilidade com seu perfil.`,
      }),
    );

    if (
      worker.notifyByWhatsapp &&
      profile.whatsappOptIn &&
      profile.whatsapp
    ) {
      tasks.push(
        sendWhatsAppOpportunityNotification(profile.whatsapp, {
          title: opportunity.title,
          location: opportunity.location,
        }),
      );
    }
  }

  await Promise.allSettled(tasks);
}
