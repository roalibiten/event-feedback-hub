import { PrismaClient, Feedback } from '@prisma/client';
import { PubSub } from 'graphql-subscriptions';

const prisma = new PrismaClient();
const pubsub = new PubSub();

const FEEDBACK_ADDED = 'FEEDBACK_ADDED';

export const resolvers = {
  Query: {
    events: () => prisma.event.findMany({ orderBy: { date: 'desc' } }),

    event: (_: unknown, { id }: { id: string }) =>
      prisma.event.findUnique({ where: { id } }),

    feedback: async (
      _: unknown,
      {
        eventId,
        minRating,
        sortBy = 'NEWEST',
        limit = 10,
        offset = 0,
      }: { eventId?: string; minRating?: number; sortBy?: string; limit?: number; offset?: number }
    ) => {
      const where = {
        ...(eventId && { eventId }),
        ...(minRating && { rating: { gte: minRating } }),
      };

      const orderByMap: Record<string, object> = {
        NEWEST: { createdAt: 'desc' },
        OLDEST: { createdAt: 'asc' },
        RATING_HIGH: { rating: 'desc' },
        RATING_LOW: { rating: 'asc' },
      };

      const [items, totalCount] = await Promise.all([
        prisma.feedback.findMany({
          where,
          orderBy: orderByMap[sortBy] || { createdAt: 'desc' },
          take: limit,
          skip: offset,
          include: { event: true },
        }),
        prisma.feedback.count({ where }),
      ]);

      return {
        items,
        totalCount,
        hasMore: offset + items.length < totalCount,
      };
    },
  },

  Mutation: {
    submitFeedback: async (
      _: unknown,
      { input }: { input: { eventId: string; author: string; text: string; rating: number } }
    ) => {
      const feedback = await prisma.feedback.create({
        data: input,
        include: { event: true },
      });

      pubsub.publish(FEEDBACK_ADDED, { feedbackAdded: feedback });

      return feedback;
    },
  },

  Subscription: {
    feedbackAdded: {
      subscribe: (_: unknown, { eventId }: { eventId?: string }) => {
        const asyncIterator = pubsub.asyncIterator<{ feedbackAdded: Feedback & { event: { id: string } } }>(FEEDBACK_ADDED);

        if (!eventId) return asyncIterator;

        return {
          async next() {
            while (true) {
              const result = await asyncIterator.next();
              if (result.done) return result;
              if (result.value.feedbackAdded.event.id === eventId) {
                return result;
              }
            }
          },
          return: asyncIterator.return?.bind(asyncIterator),
          throw: asyncIterator.throw?.bind(asyncIterator),
          [Symbol.asyncIterator]() {
            return this;
          },
        };
      },
    },
  },

  Event: {
    feedback: (parent: { id: string }) =>
      prisma.feedback.findMany({ where: { eventId: parent.id } }),
    date: (parent: { date: Date }) => parent.date.toISOString(),
  },

  Feedback: {
    event: (parent: { eventId: string }) =>
      prisma.event.findUnique({ where: { id: parent.eventId } }),
    createdAt: (parent: { createdAt: Date }) => parent.createdAt.toISOString(),
  },
};
