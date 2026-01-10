'use server';

import { generateAboutUsSection } from '@/ai/flows/generate-about-us-section';
import { z } from 'zod';

const quoteRequestSchema = z.object({
  fullName: z.string().min(1, 'Full name is required.'),
  email: z.string().email('Invalid email address.'),
  companyName: z.string().optional(),
  phone: z.string().optional(),
  preferredContact: z.enum(['email', 'phone', 'video']).optional(),
  location: z.string().optional(),
  industry: z.string().optional(),
  businessStage: z.enum(['pre-launch', 'newly-launched', 'operating', 'scaling', 'restructuring']).optional(),
  employees: z.string().optional(),
  services: z.union([z.string(), z.array(z.string())]).optional(),
  hasWebsite: z.enum(['yes', 'no']).optional(),
  websiteUrl: z.string().optional(),
  digitalSolution: z.enum(['website', 'pwa', 'dashboard', 'analytics', 'internal-tools']).optional(),
  goals: z.string().optional(),
  timeline: z.string().optional(),
  budget: z.enum(['<5k', '5k-10k', '10k-25k', '25k+', 'discuss']).optional(),
  isRegulated: z.enum(['yes', 'no']).optional(),
  regulatedIndustry: z.string().optional(),
  isUrgent: z.enum(['yes', 'no']).optional(),
  referralSource: z.enum(['referral', 'search', 'social', 'event', 'other']).optional(),
  additionalNotes: z.string().optional(),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: string;
};

export async function handleGenerateAboutUs(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const services = formData.getAll('services');
  const rawData = { ...Object.fromEntries(formData), services };
  
  const validatedFields = quoteRequestSchema.safeParse(rawData);

  if (!validatedFields.success) {
    const issues = validatedFields.error.issues.map((issue) => issue.message);
    return {
      message: 'There was an error with your submission. Please check the required fields.',
      issues,
    };
  }

  try {
    const result = await generateAboutUsSection(validatedFields.data);
    if(result.aboutUsSection) {
        return {
            message: 'Success!',
            data: result.aboutUsSection,
        };
    } else {
        return {
            message: 'AI generation failed to produce content. Please try again.',
        };
    }
  } catch (error) {
    console.error(error);
    return {
      message: 'An unexpected error occurred on the server. Please try again later.',
    };
  }
}
