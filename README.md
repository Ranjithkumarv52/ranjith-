# FutureForward Careers

Welcome to FutureForward Careers, an AI-powered application designed to provide personalized career recommendations.

## Overview

This application leverages Google's Gemini AI model through Genkit to analyze a user's profile—including their skills, interests, and education level—and suggest potential career paths. It's built with a modern tech stack to deliver a fast and responsive user experience.

## Features

- **AI-Powered Recommendations**: Fill out a simple form to receive two distinct career suggestions tailored to your profile.
- **Detailed Explanations**: Each suggestion comes with a brief explanation of why it could be a good fit.
- **Modern Tech Stack**: Built with Next.js, React, TypeScript, and styled with Tailwind CSS and ShadCN UI components.
- **Static Pages**: Includes an "About" page explaining the mission and a sample "Profile" page.

## Getting Started

This project is set up to run in a development environment like Firebase Studio.

### Running the Application

1.  **Run the web application**:
    ```bash
    npm run dev
    ```
    This will start the Next.js development server, typically on port 9002.

2.  **Run the Genkit AI flows (in a separate terminal)**:
    ```bash
    npm run genkit:dev
    ```
    This starts the Genkit development server, which is necessary for the AI functionality to work.

## Project Structure

-   `src/app/`: Contains the pages and routes for the Next.js application (Home, About, Profile).
-   `src/components/`: Reusable React components used throughout the application, including the main `career-advisor.tsx`.
-   `src/ai/`: Holds the Genkit AI implementation.
    -   `src/ai/flows/career-suggestion.ts`: Defines the core AI logic, including the prompt and the flow for generating career suggestions.
-   `src/lib/`: Contains shared utilities and schema definitions, such as the form validation schema in `schema.ts`.
# ranjith-
