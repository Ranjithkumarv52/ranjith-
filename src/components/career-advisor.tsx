'use client';

import { useState } from 'react';
import { CareerForm } from '@/components/career-form';
import { RecommendationDisplay } from '@/components/recommendation-display';
import { getCareerSuggestions } from '@/app/actions';
import type { CareerSuggestionInput, CareerSuggestionOutput } from '@/ai/flows/career-suggestion';
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from 'lucide-react';

export function CareerAdvisor() {
    const [suggestions, setSuggestions] = useState<CareerSuggestionOutput['suggestions'] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleGetSuggestions = async (data: CareerSuggestionInput) => {
        setIsLoading(true);
        setSuggestions(null);
        try {
            const result = await getCareerSuggestions(data);
            if (result.suggestions && result.suggestions.length > 0) {
              setSuggestions(result.suggestions.slice(0, 2));
            } else {
              toast({
                title: "No suggestions found",
                description: "We couldn't find any career suggestions based on your input. Try being more specific.",
                variant: "default",
            });
            }
        } catch (error) {
            toast({
                title: "Error",
                description: "Could not get career suggestions. Please try again later.",
                variant: "destructive",
            });
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="max-w-2xl mx-auto">
            <CareerForm onSubmit={handleGetSuggestions} isLoading={isLoading} />

            {isLoading && (
                <div className="mt-8 flex flex-col items-center justify-center gap-4">
                    <Loader2 className="h-12 w-12 animate-spin text-primary" />
                    <p className="text-lg text-foreground/80">Analyzing your profile...</p>
                </div>
            )}
            
            {suggestions && (
                <div id="recommendations" className="mt-12">
                    <RecommendationDisplay suggestions={suggestions} />
                </div>
            )}
        </div>
    );
}
