import { Suspense } from 'react';
import Image from 'next/image';
import { getMovieById, IMAGE_BASE_URL } from '@/lib/tmdb';
import { Badge } from '@/components/ui/badge';
import { Star, Calendar, Clock } from 'lucide-react';
import MovieRecommendations from '@/components/movie-recommendations';

export default async function MoviePage({ params }: { params: { id: string } }) {
  const movie = await getMovieById(params.id);

  const formatRuntime = (runtime: number | null) => {
    if (!runtime) return 'N/A';
    const hours = Math.floor(runtime / 60);
    const minutes = runtime % 60;
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="relative h-[30vh] md:h-[40vh] lg:h-[50vh] w-full rounded-lg overflow-hidden shadow-lg mb-8">
        <Image
          src={`${IMAGE_BASE_URL}original${movie.backdrop_path}`}
          alt={`${movie.title} backdrop`}
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="relative aspect-[2/3] rounded-lg overflow-hidden shadow-xl -mt-24 md:-mt-32">
            <Image
              src={`${IMAGE_BASE_URL}w780${movie.poster_path}`}
              alt={movie.title}
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter">{movie.title}</h1>
          
          {movie.tagline && <p className="text-xl text-muted-foreground italic">"{movie.tagline}"</p>}

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-primary" />
              <span>{movie.vote_average.toFixed(1)} / 10</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{new Date(movie.release_date).getFullYear()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              <span>{formatRuntime(movie.runtime)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <Badge key={genre.id} variant="secondary">{genre.name}</Badge>
            ))}
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2">Overview</h2>
            <p className="text-muted-foreground leading-relaxed">{movie.overview}</p>
          </div>
        </div>
      </div>
      <div className="mt-12 md:mt-16">
        <Suspense fallback={<div className="text-center text-lg">Loading recommendations...</div>}>
          <MovieRecommendations movieId={params.id} />
        </Suspense>
      </div>
    </div>
  );
}
