import { useState } from 'react';
import { FeedbackForm } from './components/FeedbackForm';
import { FeedbackList } from './components/FeedbackList';
import { Filters } from './components/Filters';

export function App() {
  const [eventId, setEventId] = useState<string | null>(null);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState('NEWEST');

  return (
    <div className="app">
      <header>
        <h1>Event Feedback Hub</h1>
      </header>

      <main>
        <aside>
          <FeedbackForm filterEventId={eventId} filterMinRating={minRating} filterSortBy={sortBy} />
        </aside>

        <section>
          <Filters
            eventId={eventId}
            minRating={minRating}
            sortBy={sortBy}
            onEventChange={setEventId}
            onRatingChange={setMinRating}
            onSortChange={setSortBy}
          />
          <FeedbackList eventId={eventId} minRating={minRating} sortBy={sortBy} />
        </section>
      </main>
    </div>
  );
}
