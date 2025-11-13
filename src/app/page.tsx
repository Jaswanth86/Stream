import { Suspense } from 'react';
import { getPopularMovies, getTopRatedMovies, getNowPlayingMovies } from '@/lib/tmdb';
import HeroBanner from '@/components/hero-banner';
import MovieRow from '@/components/movie-row';
import { Skeleton } from '@/components/ui/skeleton';

function MovieRowSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-48" />
      <div className="flex space-x-4">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-[300px] w-[200px]" />
        ))}
      </div>
    </div>
  );
}

export default async function Home() {
  const [popularMovies, topRatedMovies, nowPlayingMovies] = await Promise.all([
    getPopularMovies(),
    getTopRatedMovies(),
    getNowPlayingMovies(),
  ]);

  const heroMovie = popularMovies.results[0];

  return (
    <div className="flex flex-col">
      <Suspense fallback={<Skeleton className="h-[50vh] w-full" />}>
        <HeroBanner movie={heroMovie} />
      </Suspense>
      <div className="space-y-12 py-12 px-4 md:px-8 lg:px-12">
        <Suspense fallback={<MovieRowSkeleton />}>
          <MovieRow title="Popular" movies={popularMovies.results} />
        </Suspense>
        <Suspense fallback={<MovieRowSkeleton />}>
          <MovieRow title="Top Rated" movies={topRatedMovies.results} />
        </Suspense>
        <Suspense fallback={<MovieRowSkeleton />}>
          <MovieRow title="Now Playing" movies={nowPlayingMovies.results} />
        </Suspense>
      </div>
    </div>
  );
}
