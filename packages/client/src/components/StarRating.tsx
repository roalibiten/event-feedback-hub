interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
}

export function StarRating({ value, onChange, readonly = false }: StarRatingProps) {
  return (
    <div className="star-rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          onClick={() => !readonly && onChange?.(star)}
          style={{ cursor: readonly ? 'default' : 'pointer', fontSize: '1.2rem' }}
        >
          {star <= value ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}
