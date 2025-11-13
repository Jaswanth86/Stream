'use client';

import { useState, useEffect } from 'react';
import { getMovieRecommendations } from '@/ai/flows/movie-recommendations';
import type { GetMovieRecommendationsOutput } from '@/ai/flows/movie-recommendations';
import MovieRow from './movie-row';
import { Skeleton } from './ui/skeleton';
import type { Movie } from '@/types/movie';

function MovieRowSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />
      <div className="flex space-x-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-[225px] w-[150px] rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export default function MovieRecommendations({ movieId }: { movieId: string }) {
  const [recommendations, setRecommendations] = useState<GetMovieRecommendationsOutput['recommendations'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await getMovieRecommendations({ movieId });
        setRecommendations(result.recommendations);
      } catch (err) {
        console.error('Failed to get recommendations:', err);
        setError('Could not fetch recommendations at this time.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [movieId]);

  if (loading) {
    return <MovieRowSkeleton />;
  }

  if (error) {
    return <p className="text-center text-destructive">{error}</p>;
  }

  if (!recommendations || recommendations.length === 0) {
    return null;
  }

  const movies: (Partial<Movie> & { id: number; title?: string | null })[] = recommendations.map((rec) => ({
    ...rec,
    id: rec.id,
  }));

  return <MovieRow title="AI Recommendations" movies={movies} />;
}
