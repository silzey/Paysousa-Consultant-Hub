'use server';

/**
 * @fileOverview Generates a structured summary from a quote request form.
 *
 * - generateAboutUsSection - A function that generates the quote summary.
 * - GenerateAboutUsSectionInput - The input type for the generateAboutUsSection function.
 * - GenerateAboutUsSectionOutput - The return type for the generateAboutUsSection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutUsSectionInputSchema = z.object({
  fullName: z.string().describe('The full name of the person requesting the quote.'),
  email: z.string().describe('The email address of the requester.'),
  companyName: z.string().optional().describe('The name of the company or organization.'),
  phone: z.string().optional().describe('The phone number of the requester.'),
  preferredContact: z.enum(['email', 'phone', 'video']).optional().describe('The preferred method of contact.'),
  location: z.string().optional().describe('The business location (City & State).'),
  industry: z.string().optional().describe('The industry or type of business.'),
  businessStage: z.enum(['pre-launch', 'newly-launched', 'operating', 'scaling', 'restructuring']).optional().describe('The current stage of the business.'),
  employees: z.string().optional().describe('The number of employees.'),
  services: z.union([z.string(), z.array(z.string())]).optional().describe('A list of services the user is interested in.'),
  hasWebsite: z.enum(['yes', 'no']).optional().describe('Whether the user currently has a website or app.'),
  websiteUrl: z.string().optional().describe('The URL of the current website, if applicable.'),
  digitalSolution: z.enum(['website', 'pwa', 'dashboard', 'analytics', 'internal-tools']).optional().describe('The type of digital solution needed.'),
  goals: z.string().optional().describe('A brief description of the project goals and challenges.'),
  timeline: z.string().optional().describe('The project timeline or deadline.'),
  budget: z.enum(['<5k', '5k-10k', '10k-25k', '25k+', 'discuss']).optional().describe('The estimated budget range for the project.'),
  isRegulated: z.enum(['yes', 'no']).optional().describe('Whether the business is in a regulated industry.'),
  regulatedIndustry: z.string().optional().describe('The specific regulated industry, if applicable.'),
  isUrgent: z.enum(['yes', 'no']).optional().describe('Whether the request is time-sensitive or urgent.'),
  referralSource: z.enum(['referral', 'search', 'social', 'event', 'other']).optional().describe('How the user heard about the service.'),
  additionalNotes: z.string().optional().describe('Any additional notes or requirements.'),
});

export type GenerateAboutUsSectionInput = z.infer<typeof GenerateAboutUsSectionInputSchema>;

const GenerateAboutUsSectionOutputSchema = z.object({
  aboutUsSection: z.string().describe('The formatted summary of the quote request.'),
});
export type GenerateAboutUsSectionOutput = z.infer<typeof GenerateAboutUsSectionOutputSchema>;

export async function generateAboutUsSection(input: GenerateAboutUsSectionInput): Promise<GenerateAboutUsSectionOutput> {
  return generateAboutUsSectionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAboutUsSectionPrompt',
  input: {schema: GenerateAboutUsSectionInputSchema},
  output: {schema: GenerateAboutUsSectionOutputSchema},
  prompt: `You are an expert administrative assistant. Your task is to take the following details from a quote request form and format them into a clean, well-organized summary. Use markdown for formatting, with headings for each section.

  **Contact Information**
  - Full Name: {{{fullName}}}
  - Email: {{{email}}}
  {{#if companyName}}- Company: {{{companyName}}}{{/if}}
  {{#if phone}}- Phone: {{{phone}}}{{/if}}
  {{#if preferredContact}}- Preferred Contact: {{{preferredContact}}}{{/if}}
  {{#if location}}- Location: {{{location}}}{{/if}}

  **Business Overview**
  {{#if industry}}- Industry: {{{industry}}}{{/if}}
  {{#if businessStage}}- Stage: {{{businessStage}}}{{/if}}
  {{#if employees}}- Employees: {{{employees}}}{{/if}}

  **Services of Interest**
  {{#if services}}
  {{#each services}}
  - {{{this}}}
  {{/each}}
  {{else}}
  - Not specified
  {{/if}}

  **Technology & Digital Needs**
  {{#if hasWebsite}}- Has Website/App: {{{hasWebsite}}}{{/if}}
  {{#if websiteUrl}}- URL: {{{websiteUrl}}}{{/if}}
  {{#if digitalSolution}}- Desired Solution: {{{digitalSolution}}}{{/if}}

  **Project Details**
  {{#if goals}}- Goals/Challenges: {{{goals}}}{{/if}}
  {{#if timeline}}- Timeline: {{{timeline}}}{{/if}}
  {{#if budget}}- Budget: {{{budget}}}{{/if}}

  **Compliance & Urgency**
  {{#if isRegulated}}- Regulated Industry: {{{isRegulated}}}
    {{#if regulatedIndustry}} ({{{regulatedIndustry}}}){{/if}}
  {{/if}}
  {{#if isUrgent}}- Urgent: {{{isUrgent}}}{{/if}}

  **Additional Information**
  {{#if referralSource}}- Referral Source: {{{referralSource}}}{{/if}}
  {{#if additionalNotes}}- Notes: {{{additionalNotes}}}{{/if}}

  Format the output as a single string for the 'aboutUsSection' field. Ensure it is readable and easy to scan.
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
