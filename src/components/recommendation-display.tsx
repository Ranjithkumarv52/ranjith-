'use client';

import type { CareerSuggestionOutput } from '@/ai/flows/career-suggestion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Printer } from 'lucide-react';

interface RecommendationDisplayProps {
  suggestions: CareerSuggestionOutput['suggestions'];
}

export function RecommendationDisplay({ suggestions }: RecommendationDisplayProps) {

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 print:space-y-4">
      <div className="text-center print:hidden">
        <h2 className="text-3xl font-bold text-primary">Your Recommended Careers</h2>
        <p className="mt-2 text-foreground/80">
          Based on your profile, here are a few paths you might excel in.
        </p>
      </div>

      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #recommendations, #recommendations * {
            visibility: visible;
          }
          #recommendations {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
      
      <div className="space-y-6">
        {suggestions.map((suggestion, index) => (
          <Card key={index} className="shadow-md transition-shadow hover:shadow-lg">
            <CardHeader className="flex flex-row items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                  <Briefcase className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl">{suggestion.career}</CardTitle>
                <CardDescription>Why it might be a great fit for you:</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/90">{suggestion.explanation}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="text-center print:hidden">
        <Button onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          Print Recommendations
        </Button>
      </div>
    </div>
  );
}
