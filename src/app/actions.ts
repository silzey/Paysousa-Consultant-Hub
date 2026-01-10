// src/app/actions.ts
'use server';

import { generateAboutUsSection } from '@/ai/flows/generate-about-us-section';
import { z } from 'zod';

const aboutUsSchema = z.object({
  consultantBackground: z.string().min(10, { message: 'Please provide more details about the background.' }),
  businessStory: z.string().min(10, { message: 'Please provide more details about the business story.' }),
  uniqueSellingPoints: z.string().min(10, { message: 'Please provide more details about the unique selling points.' }),
  philosophicalApproach: z.string().min(10, { message: 'Please provide more details about the philosophical approach.' }),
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
  const rawData = Object.fromEntries(formData);
  const validatedFields = aboutUsSchema.safeParse(rawData);

  if (!validatedFields.success) {
    const issues = validatedFields.error.issues.map((issue) => issue.message);
    return {
      message: 'There was an error with your submission.',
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
