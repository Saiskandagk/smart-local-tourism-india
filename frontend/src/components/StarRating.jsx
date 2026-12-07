import { Star } from 'lucide-react';

export default function StarRating({ rating = 5, interactive = false, onChange, size = 16 }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
      {stars.map((num) => {
        const filled = num <= Math.round(rating);
        return (
          <button
            key={num}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange && onChange(num)}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              cursor: interactive ? 'pointer' : 'default',
              display: 'inline-flex',
              color: filled ? '#f59e0b' : '#cbd5e1',
            }}
            aria-label={`${num} Star`}
          >
            <Star size={size} fill={filled ? '#f59e0b' : 'none'} />
          </button>
        );
      })}
    </span>
  );
}
