import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';

export async function getPublicUserController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const user = await prisma.user.findUnique({
    where: { id: request.params.id },
    select: {
      id: true,
      name: true,
      avatarUrl: true,
      role: true,
      createdAt: true,
      workerProfile: {
        select: {
          professionalTitle: true,
          city: true,
          neighborhood: true,
          bio: true,
          skills: true,
          interests: true,
          availability: true,
          whatsapp: true,
          whatsappOptIn: true,
          discoverableByRecruiters: true,
        },
      },
      recruiterProfile: {
        select: {
          organizationName: true,
          city: true,
          neighborhood: true,
          description: true,
        },
      },
    },
  });

  if (!user) {
    return reply.status(404).send({
      success: false,
      message: 'Usuário não encontrado.',
    });
  }

  const workerProfile = user.workerProfile
    ? {
        professionalTitle: user.workerProfile.professionalTitle,
        city: user.workerProfile.city,
        neighborhood: user.workerProfile.neighborhood,
        bio: user.workerProfile.bio,
        skills: user.workerProfile.skills,
        interests: user.workerProfile.interests,
        availability: user.workerProfile.availability,
        // Contato só é público com consentimento explícito e perfil descoberto.
        whatsapp:
          user.workerProfile.whatsappOptIn &&
          user.workerProfile.discoverableByRecruiters
            ? user.workerProfile.whatsapp
            : null,
      }
    : null;

  return reply.send({
    success: true,
    data: {
      id: user.id,
      name: user.name,
      avatarUrl: user.avatarUrl,
      role: user.role,
      createdAt: user.createdAt,
      workerProfile,
      recruiterProfile: user.recruiterProfile
        ? {
            organizationName: user.recruiterProfile.organizationName,
            city: user.recruiterProfile.city,
            neighborhood: user.recruiterProfile.neighborhood,
            description: user.recruiterProfile.description,
          }
        : null,
    },
  });
}
