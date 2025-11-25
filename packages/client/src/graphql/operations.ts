import { gql } from '@apollo/client';

export const GET_EVENTS = gql`
  query GetEvents {
    events {
      id
      name
      type
      date
    }
  }
`;

export const GET_FEEDBACK = gql`
  query GetFeedback($eventId: ID, $minRating: Int, $sortBy: SortBy, $limit: Int, $offset: Int) {
    feedback(eventId: $eventId, minRating: $minRating, sortBy: $sortBy, limit: $limit, offset: $offset) {
      items {
        id
        author
        text
        rating
        createdAt
        event {
          id
          name
        }
      }
      totalCount
      hasMore
    }
  }
`;

export const SUBMIT_FEEDBACK = gql`
  mutation SubmitFeedback($input: SubmitFeedbackInput!) {
    submitFeedback(input: $input) {
      id
      author
      text
      rating
      createdAt
      event {
        id
        name
      }
    }
  }
`;

export const FEEDBACK_SUBSCRIPTION = gql`
  subscription OnFeedbackAdded($eventId: ID) {
    feedbackAdded(eventId: $eventId) {
      id
      author
      text
      rating
      createdAt
      event {
        id
        name
      }
    }
  }
`;
