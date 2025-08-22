import { z } from 'zod';

export const careerFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  age: z.coerce.number().min(14, {
    message: "You must be at least 14 years old.",
  }).max(100, {
    message: "Age must be 100 or less.",
  }),
  educationLevel: z.enum(['High School', 'Graduate', 'Postgraduate'], {
    required_error: "Please select your education level.",
  }),
  skills: z.string().min(3, {
    message: "Please enter at least one skill.",
  }),
  interests: z.string().min(3, {
    message: "Please enter at least one interest.",
  }),
});
