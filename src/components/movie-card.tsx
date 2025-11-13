import Link from 'next/link';
import Image from 'next/image';
import type { Movie } from '@/types/movie';
import { IMAGE_BASE_URL } from '@/lib/tmdb';
import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';

type MovieCardProps = {
  movie: Partial<Movie> & { id: number; title?: string | null };
};

export default function MovieCard({ movie }: MovieCardProps) {
  const posterPath = movie.poster_path ? `${IMAGE_BASE_URL}w342${movie.poster_path}` : '/placeholder.png';

  return (
    <Link href={`/movie/${movie.id}`} className="block group">
      <Card className="overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-primary/20 border-0">
        <CardContent className="p-0">
          <div className="aspect-[2/3] relative">
            <Image
              src={posterPath}
              alt={movie.title ?? 'Movie poster'}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 33vw, (max-width: 1200px) 20vw, 15vw"
            />
             {movie.vote_average && movie.vote_average > 0 ? (
              <div className="absolute top-2 right-2 flex items-center gap-1 bg-background/80 backdrop-blur-sm p-1.5 rounded-full text-xs font-semibold text-white">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span>{movie.vote_average.toFixed(1)}</span>
              </div>
            ) : null}
          </div>
        </CardContent>
      </Card>
      <div className="mt-2">
        <h3 className="text-sm font-semibold truncate text-foreground">{movie.title}</h3>
        {movie.release_date && <p className="text-xs text-muted-foreground">{new Date(movie.release_date).getFullYear()}</p>}
      </div>
    </Link>
  );
}
