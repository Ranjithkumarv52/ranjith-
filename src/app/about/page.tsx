import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl">About FutureForward Careers</h1>
          <p className="mt-4 text-lg text-foreground/80">
            Navigating your career path with AI-powered insights.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-foreground/90">
            <p>
              In today's rapidly evolving job market, choosing a career path can be a daunting task. FutureForward Careers was born from a simple idea: to leverage the power of artificial intelligence to provide personalized, insightful, and actionable career guidance. We aim to empower individuals to discover their potential and find a career that aligns with their skills, interests, and aspirations.
            </p>
            <p>
              Our sophisticated AI model analyzes your unique profile—your age, education, skills, and passions—to suggest career paths where you're most likely to thrive. We believe that a fulfilling career is a cornerstone of a happy life, and we're here to help you build it.
            </p>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <Card>
                <CardHeader>
                    <CardTitle>How It Works</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-foreground/90">
                    <p>
                        <strong>1. Tell Us About Yourself:</strong> Fill out our simple and intuitive form. The more details you provide about your skills and interests, the more accurate your recommendations will be.
                    </p>
                    <p>
                        <strong>2. AI-Powered Analysis:</strong> Our advanced AI gets to work, matching your profile against a vast database of career paths and job market trends.
                    </p>
                    <p>
                        <strong>3. Receive Your Recommendations:</strong> Get a curated list of career suggestions, complete with explanations on why they're a good fit for you.
                    </p>
                </CardContent>
            </Card>
            <div className="rounded-lg overflow-hidden shadow-lg">
                <Image
                    src="https://placehold.co/600x400.png"
                    alt="Person planning their career"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint="career planning"
                />
            </div>
        </div>
      </div>
    </div>
  );
}
