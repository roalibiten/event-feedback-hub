import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const authors = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack'];

const feedbackTexts = [
  'Absolutely fantastic! Would highly recommend.',
  'Great content, learned a lot of new things.',
  'Good presentation but ran a bit over time.',
  'The speaker was very knowledgeable and engaging.',
  'Could use more hands-on exercises.',
  'Perfect pacing and excellent examples.',
  'A bit basic for my experience level.',
  'Really enjoyed the Q&A session at the end.',
  'Would have liked more advanced topics covered.',
  'Best workshop I have attended this year!',
  'The materials provided were very helpful.',
  'Some technical issues but overall good experience.',
  'Very practical and applicable to real-world scenarios.',
  'The networking opportunities were valuable.',
  'Exceeded my expectations in every way.',
  'Solid content but the venue was too cold.',
  'Interactive and fun, time flew by!',
  'Would attend again without hesitation.',
  'The examples could be more relevant to industry.',
  'Brilliant insights from experienced professionals.',
];

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function main() {
  await prisma.feedback.deleteMany();
  await prisma.event.deleteMany();

  const events = await Promise.all([
    prisma.event.create({
      data: {
        name: 'React Advanced Workshop',
        type: 'WORKSHOP',
        date: new Date('2025-01-15'),
      },
    }),
    prisma.event.create({
      data: {
        name: 'GraphQL Best Practices Webinar',
        type: 'WEBINAR',
        date: new Date('2025-01-20'),
      },
    }),
    prisma.event.create({
      data: {
        name: 'Tech Summit 2025',
        type: 'CONFERENCE',
        date: new Date('2025-02-10'),
      },
    }),
  ]);

  const feedbackData = [];
  for (let i = 0; i < 43; i++) {
    feedbackData.push({
      eventId: events[i % 3].id,
      author: authors[i % authors.length],
      text: feedbackTexts[i % feedbackTexts.length],
      rating: Math.floor(Math.random() * 5) + 1,
      createdAt: randomDate(new Date('2025-01-01'), new Date('2025-01-25')),
    });
  }

  await prisma.feedback.createMany({ data: feedbackData });

  console.log('Database seeded with 43 feedback entries');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
