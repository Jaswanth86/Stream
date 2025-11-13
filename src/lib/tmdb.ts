import type { MovieListResponse, MovieDetails } from '@/types/movie';

const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/';

async function fetchFromTMDB(endpoint: string, params: string = ''): Promise<any> {
  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US${params}`;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } }); // Revalidate every hour
    if (!res.ok) {
      console.error(`API Error: ${res.status} ${res.statusText}`);
      throw new Error(`Failed to fetch from TMDB endpoint: ${endpoint}`);
    }
    return res.json();
  } catch (error) {
    console.error('Network or fetch error:', error);
    throw new Error('Failed to fetch data from TMDB.');
  }
}

export async function getPopularMovies(): Promise<MovieListResponse> {
  return fetchFromTMDB('/movie/popular');
}

export async function getTopRatedMovies(): Promise<MovieListResponse> {
  return fetchFromTMDB('/movie/top_rated');
}

export async function getNowPlayingMovies(): Promise<MovieListResponse> {
  return fetchFromTMDB('/movie/now_playing');
}

export async function getMovieById(id: string): Promise<MovieDetails> {
  return fetchFromTMDB(`/movie/${id}`);
}
