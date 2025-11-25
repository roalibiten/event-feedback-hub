import { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client';
import { GET_EVENTS, SUBMIT_FEEDBACK, GET_FEEDBACK } from '../graphql/operations';
import { StarRating } from './StarRating';

interface Event {
  id: string;
  name: string;
}

interface FeedbackFormProps {
  filterEventId: string | null;
  filterMinRating: number | null;
  filterSortBy: string;
}

export function FeedbackForm({ filterEventId, filterMinRating, filterSortBy }: FeedbackFormProps) {
  const [eventId, setEventId] = useState('');
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);

  const { data: eventsData } = useQuery<{ events: Event[] }>(GET_EVENTS);

  const [submitFeedback, { loading }] = useMutation(SUBMIT_FEEDBACK, {
    refetchQueries: [
      {
        query: GET_FEEDBACK,
        variables: {
          eventId: filterEventId || undefined,
          minRating: filterMinRating || undefined,
          sortBy: filterSortBy,
          limit: 10,
          offset: 0,
        },
      },
    ],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventId || !author || !text) return;

    await submitFeedback({
      variables: { input: { eventId, author, text, rating } },
    });

    setText('');
    setRating(5);
  };

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <h2>Submit Feedback</h2>

      <div className="form-group">
        <label>Event</label>
        <select value={eventId} onChange={(e) => setEventId(e.target.value)} required>
          <option value="">Select an event...</option>
          {eventsData?.events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Your Name</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="form-group">
        <label>Rating</label>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <div className="form-group">
        <label>Feedback</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your experience..."
          rows={4}
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
}
