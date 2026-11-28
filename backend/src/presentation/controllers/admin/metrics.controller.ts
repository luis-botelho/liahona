import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';
import { average, monthlySeries, percentage } from '../../../shared/metrics/aggregate.js';

export async function adminMetricsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const now = new Date();
  const last30Days = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const recent = { createdAt: { gte: last30Days } };

  const [
    userCounts,
    opportunityCounts,
    applicationCounts,
    reviewStats,
    notifications,
    userDates,
    opportunityDates,
    applicationDates,
  ] = await Promise.all([
    Promise.all([
      prisma.user.count(),
      prisma.user.count({ where: { role: 'WORKER' } }),
      prisma.user.count({ where: { role: 'RECRUITER' } }),
      prisma.user.count({ where: { role: 'ADMIN' } }),
      prisma.user.count({ where: recent }),
    ]),
    Promise.all([
      prisma.opportunity.count(),
      prisma.opportunity.count({ where: { status: 'ACTIVE' } }),
      prisma.opportunity.count({ where: { status: 'CLOSED' } }),
      prisma.opportunity.count({ where: { type: 'JOB' } }),
      prisma.opportunity.count({ where: { type: 'SERVICE' } }),
      prisma.opportunity.count({ where: recent }),
    ]),
    Promise.all([
      prisma.application.count(),
      prisma.application.count({ where: { status: 'APPROVED' } }),
      prisma.application.count({ where: { status: 'APPLIED' } }),
      prisma.application.count({ where: { status: 'REVIEWING' } }),
      prisma.application.count({ where: { status: 'INTERVIEW' } }),
      prisma.application.count({ where: { status: 'REJECTED' } }),
      prisma.application.count({ where: { status: 'WITHDRAWN' } }),
      prisma.application.count({ where: recent }),
    ]),
    Promise.all([
      prisma.review.count(),
      prisma.review.aggregate({ _avg: { rating: true } }),
      prisma.review.count({ where: recent }),
    ]),
    Promise.all([
      prisma.notification.count(),
      prisma.notification.count({ where: { readAt: null } }),
    ]),
    prisma.user.findMany({ select: { createdAt: true } }),
    prisma.opportunity.findMany({ select: { createdAt: true } }),
    prisma.application.findMany({ select: { createdAt: true } }),
  ]);

  const [usersTotal, workers, recruiters, admins, newUsers30d] = userCounts;
  const [opportunitiesTotal, active, closed, jobs, services, newOpportunities30d] =
    opportunityCounts;
  const [
    applicationsTotal,
    approved,
    applied,
    reviewing,
    interview,
    rejected,
    withdrawn,
    newApplications30d,
  ] = applicationCounts;
  const [reviewsTotal, ratingAggregate, newReviews30d] = reviewStats;
  const [notificationsTotal, unreadNotifications] = notifications;

  return reply.send({
    success: true,
    data: {
      generatedAt: now.toISOString(),
      users: {
        total: usersTotal,
        workers,
        recruiters,
        admins,
        newLast30Days: newUsers30d,
      },
      opportunities: {
        total: opportunitiesTotal,
        active,
        closed,
        jobs,
        services,
        newLast30Days: newOpportunities30d,
      },
      applications: {
        total: applicationsTotal,
        byStatus: {
          APPLIED: applied,
          REVIEWING: reviewing,
          INTERVIEW: interview,
          APPROVED: approved,
          REJECTED: rejected,
          WITHDRAWN: withdrawn,
        },
        approvalRate: percentage(approved, applicationsTotal),
        newLast30Days: newApplications30d,
      },
      reviews: {
        total: reviewsTotal,
        average: average([ratingAggregate._avg.rating ?? 0]),
        newLast30Days: newReviews30d,
      },
      notifications: {
        total: notificationsTotal,
        unread: unreadNotifications,
      },
      growth: {
        users: monthlySeries(
          userDates.map((item) => item.createdAt),
          now,
        ),
        opportunities: monthlySeries(
          opportunityDates.map((item) => item.createdAt),
          now,
        ),
        applications: monthlySeries(
          applicationDates.map((item) => item.createdAt),
          now,
        ),
      },
    },
  });
}
