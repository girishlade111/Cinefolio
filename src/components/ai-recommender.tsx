'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import type { GetMovieRecommendationsInput, GetMovieRecommendationsOutput } from '@/ai/flows/movie-recommendations';

const formSchema = z.object({
  viewingHistory: z.string().min(10, 'Please list at least one movie.'),
});

interface AiRecommenderProps {
  movieRecommendationsFlow: (input: GetMovieRecommendationsInput) => Promise<GetMovieRecommendationsOutput>;
}

export function AiRecommender({ movieRecommendationsFlow }: AiRecommenderProps) {
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      viewingHistory: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const viewingHistory = values.viewingHistory.split('\n').filter(Boolean);
      const result = await movieRecommendationsFlow({ viewingHistory });
      setRecommendations(result.recommendations);
    } catch (e) {
      setError('Sorry, something went wrong while getting recommendations. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="viewingHistory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Your Watched Movies</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g.&#10;Inception&#10;The Matrix&#10;Blade Runner 2049"
                        className="min-h-[150px] text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full py-6 text-lg">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    Get Recommendations
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {error && <p className="text-destructive text-center">{error}</p>}
      
      {recommendations.length > 0 && (
        <Card>
            <CardHeader>
                <CardTitle className="text-2xl text-accent">Our AI Recommends</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="list-disc list-inside space-y-2 text-lg">
                    {recommendations.map((rec, index) => (
                        <li key={index}>{rec}</li>
                    ))}
                </ul>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
