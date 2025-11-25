import { useQuery } from '@apollo/client';
import { GET_EVENTS } from '../graphql/operations';

interface Event {
  id: string;
  name: string;
}

interface FiltersProps {
  eventId: string | null;
  minRating: number | null;
  sortBy: string;
  onEventChange: (eventId: string | null) => void;
  onRatingChange: (rating: number | null) => void;
  onSortChange: (sortBy: string) => void;
}

export function Filters({ eventId, minRating, sortBy, onEventChange, onRatingChange, onSortChange }: FiltersProps) {
  const { data } = useQuery<{ events: Event[] }>(GET_EVENTS);

  return (
    <div className="filters">
      <div className="filter-group">
        <label>Select Event</label>
        <select
          value={eventId || ''}
          onChange={(e) => onEventChange(e.target.value || null)}
        >
          <option value="">All Events</option>
          {data?.events.map((event) => (
            <option key={event.id} value={event.id}>
              {event.name}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label>Minimum Rating</label>
        <select
          value={minRating || ''}
          onChange={(e) => onRatingChange(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">Any Rating</option>
          <option value="5">5 Stars</option>
          <option value="4">4+ Stars</option>
          <option value="3">3+ Stars</option>
          <option value="2">2+ Stars</option>
        </select>
      </div>

      <div className="filter-group">
        <label>Sort By</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="NEWEST">Newest First</option>
          <option value="OLDEST">Oldest First</option>
          <option value="RATING_HIGH">Highest Rated</option>
          <option value="RATING_LOW">Lowest Rated</option>
        </select>
      </div>
    </div>
  );
}
