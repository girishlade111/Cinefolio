import { Sparkles } from 'lucide-react';
import { AiRecommender } from '@/components/ai-recommender';
import { getMovieRecommendations as movieRecommendationsFlow } from '@/ai/flows/movie-recommendations';

export default function RecommendationsPage() {
  return (
    <div className="container mx-auto max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <Sparkles className="h-8 w-8 text-primary" />
        <h1 className="text-4xl font-bold">AI Movie Recommender</h1>
      </div>
      <p className="mb-6 text-lg text-muted-foreground">
        Tell us some movies you've enjoyed, and our AI will suggest what to watch next. The more movies you list, the better the recommendations!
      </p>
      <AiRecommender movieRecommendationsFlow={movieRecommendationsFlow} />
    </div>
  );
}
