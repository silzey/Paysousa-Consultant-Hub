// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Generates an 'About Us' section for a consultant's website.
 *
 * - generateAboutUsSection - A function that generates the About Us section.
 * - GenerateAboutUsSectionInput - The input type for the generateAboutUsSection function.
 * - GenerateAboutUsSectionOutput - The return type for the generateAboutUsSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutUsSectionInputSchema = z.object({
  consultantBackground: z.string().describe('The background and experience of the consultant.'),
  businessStory: z.string().describe('The story of how the consulting business was founded.'),
  uniqueSellingPoints: z.string().describe('The unique selling points of the consulting services.'),
  philosophicalApproach: z.string().describe('The philosophical approach to consulting.'),
});
export type GenerateAboutUsSectionInput = z.infer<typeof GenerateAboutUsSectionInputSchema>;

const GenerateAboutUsSectionOutputSchema = z.object({
  aboutUsSection: z.string().describe('The generated About Us section for the website.'),
});
export type GenerateAboutUsSectionOutput = z.infer<typeof GenerateAboutUsSectionOutputSchema>;

export async function generateAboutUsSection(input: GenerateAboutUsSectionInput): Promise<GenerateAboutUsSectionOutput> {
  return generateAboutUsSectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAboutUsSectionPrompt',
  input: {schema: GenerateAboutUsSectionInputSchema},
  output: {schema: GenerateAboutUsSectionOutputSchema},
  prompt: `You are a marketing expert specializing in creating compelling "About Us" sections for consulting websites.

  Based on the information provided, craft a professional and engaging "About Us" section that highlights the consultant's background, business story, unique selling points, and philosophical approach.

  Consultant Background: {{{consultantBackground}}}
  Business Story: {{{businessStory}}}
  Unique Selling Points: {{{uniqueSellingPoints}}}
  Philosophical Approach: {{{philosophicalApproach}}}

  Ensure the section is well-written, concise, and persuasive, effectively communicating the consultant's value proposition to potential clients.
  `,
});

const generateAboutUsSectionFlow = ai.defineFlow(
  {
    name: 'generateAboutUsSectionFlow',
    inputSchema: GenerateAboutUsSectionInputSchema,
    outputSchema: GenerateAboutUsSectionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
