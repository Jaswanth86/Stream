import type { Movie } from '@/types/movie';
import Image from 'next/image';
import { IMAGE_BASE_URL } from '@/lib/tmdb';
import { Button } from './ui/button';
import Link from 'next/link';

type Props = {
  movie: Movie;
};

export default function HeroBanner({ movie }: Props) {
  return (
    <section className="relative h-[60vh] min-h-[400px] w-full">
      <Image
        src={`${IMAGE_BASE_URL}original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        priority
        className="object-cover object-top"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-8 lg:p-12">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            {movie.title}
          </h1>
          <p className="text-sm md:text-base text-white/80 line-clamp-3 drop-shadow-md">
            {movie.overview}
          </p>
          <Button asChild size="lg">
            <Link href={`/movie/${movie.id}`}>More Info</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
