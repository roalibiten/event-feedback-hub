import { useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { GET_FEEDBACK, FEEDBACK_SUBSCRIPTION } from '../graphql/operations';
import { StarRating } from './StarRating';

interface FeedbackItem {
  id: string;
  author: string;
  text: string;
  rating: number;
  createdAt: string;
  event: {
    id: string;
    name: string;
  };
}

interface FeedbackData {
  feedback: {
    items: FeedbackItem[];
    totalCount: number;
    hasMore: boolean;
  };
}

interface FeedbackListProps {
  eventId: string | null;
  minRating: number | null;
  sortBy: string;
}

export function FeedbackList({ eventId, minRating, sortBy }: FeedbackListProps) {
  const { data, loading, fetchMore, subscribeToMore } = useQuery<FeedbackData>(GET_FEEDBACK, {
    variables: {
      eventId: eventId || undefined,
      minRating: minRating || undefined,
      sortBy,
      limit: 10,
      offset: 0,
    },
  });

  useEffect(() => {
    const unsubscribe = subscribeToMore({
      document: FEEDBACK_SUBSCRIPTION,
      variables: { eventId: eventId || undefined },
      updateQuery: (prev, { subscriptionData }) => {
        if (!subscriptionData.data) return prev;
        const newFeedback = (subscriptionData.data as { feedbackAdded: FeedbackItem }).feedbackAdded;

        if (minRating && newFeedback.rating < minRating) {
          return prev;
        }

        const exists = prev.feedback.items.some((item) => item.id === newFeedback.id);
        if (exists) return prev;

        return {
          feedback: {
            ...prev.feedback,
            items: [newFeedback, ...prev.feedback.items],
            totalCount: prev.feedback.totalCount + 1,
          },
        };
      },
    });

    return () => unsubscribe();
  }, [subscribeToMore, eventId, minRating]);

  const loadMore = () => {
    fetchMore({
      variables: {
        offset: data?.feedback.items.length || 0,
      },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev;
        return {
          feedback: {
            ...fetchMoreResult.feedback,
            items: [...prev.feedback.items, ...fetchMoreResult.feedback.items],
          },
        };
      },
    });
  };

  if (loading) return <p>Loading feedback...</p>;

  const items = data?.feedback.items || [];

  return (
    <div className="feedback-list">
      <h2>Feedback Stream ({data?.feedback.totalCount || 0})</h2>

      {items.length === 0 ? (
        <p className="no-feedback">No feedback yet. Be the first to share!</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="feedback-item">
              <div className="feedback-header">
                <span className="event-name">{item.event.name}</span>
                <StarRating value={item.rating} readonly />
              </div>
              <p className="feedback-text">{item.text}</p>
              <div className="feedback-footer">
                <span className="author">— {item.author}</span>
                <span className="date">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}

          {data?.feedback.hasMore && (
            <button onClick={loadMore} className="load-more">
              Load More
            </button>
          )}
        </>
      )}
    </div>
  );
}
