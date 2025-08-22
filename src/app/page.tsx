import { CareerAdvisor } from '@/components/career-advisor';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
          Discover Your Future Career
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 sm:text-xl">
          Fill out the form below to get personalized, AI-powered career
          recommendations based on your unique skills and interests.
        </p>
      </div>
      <CareerAdvisor />
    </div>
  );
}
