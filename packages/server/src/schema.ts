export const typeDefs = `#graphql
  type Event {
    id: ID!
    name: String!
    type: String!
    date: String!
    feedback: [Feedback!]!
  }

  type Feedback {
    id: ID!
    eventId: ID!
    event: Event!
    author: String!
    text: String!
    rating: Int!
    createdAt: String!
  }

  type FeedbackConnection {
    items: [Feedback!]!
    totalCount: Int!
    hasMore: Boolean!
  }

  input SubmitFeedbackInput {
    eventId: ID!
    author: String!
    text: String!
    rating: Int!
  }

  enum SortBy {
    NEWEST
    OLDEST
    RATING_HIGH
    RATING_LOW
  }

  type Query {
    events: [Event!]!
    event(id: ID!): Event
    feedback(eventId: ID, minRating: Int, sortBy: SortBy, limit: Int, offset: Int): FeedbackConnection!
  }

  type Mutation {
    submitFeedback(input: SubmitFeedbackInput!): Feedback!
  }

  type Subscription {
    feedbackAdded(eventId: ID): Feedback!
  }
`;
