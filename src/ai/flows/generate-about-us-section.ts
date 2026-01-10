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
  prompt: `You are an expert business consultant creating a professional intake summary for a new client quote request. Format the output as a formal business letter or a high-end client brief. Use clear headings and bullet points for readability, but maintain a polished, professional tone. Avoid using markdown like '---'.

**CLIENT INTAKE BRIEF & QUOTE REQUEST**

**Date:** {currentDate}
**RE:** Project Inquiry from {{{fullName}}}

This document outlines the details of a new project inquiry received.

**I. Client Profile**
   - **Client Name:** {{{fullName}}}
   - **Company:** {{#if companyName}}{{{companyName}}}{{else}}N/A{{/if}}
   - **Contact Information:**
     - **Email:** {{{email}}}
     - **Phone:** {{#if phone}}{{{phone}}}{{else}}N/A{{/if}}
     - **Preferred Contact:** {{#if preferredContact}}{{{preferredContact}}}{{else}}Not specified{{/if}}
   - **Location:** {{#if location}}{{{location}}}{{else}}Not specified{{/if}}

**II. Business Overview**
   - **Industry:** {{#if industry}}{{{industry}}}{{else}}Not specified{{/if}}
   - **Business Stage:** {{#if businessStage}}{{{businessStage}}}{{else}}Not specified{{/if}}
   - **Team Size:** {{#if employees}}{{{employees}}} employees{{else}}Not specified{{/if}}

**III. Project Scope & Requirements**
   - **Services of Interest:**
     {{#if services}}
     {{#each services}}
     - {{{this}}}
     {{/each}}
     {{else}}
     - No specific services selected.
     {{/if}}
   - **Digital Solutions:**
     - **Current Digital Presence:** {{#if hasWebsite}}{{{hasWebsite}}}{{else}}Not specified{{/if}}
     - **Website URL:** {{#if websiteUrl}}{{{websiteUrl}}}{{else}}N/A{{/if}}
     - **Needs:** {{#if digitalSolution}}{{{digitalSolution}}}{{else}}Not specified{{/if}}

**IV. Project Details & Objectives**
   - **Primary Goals & Challenges:** {{#if goals}}{{{goals}}}{{else}}Not specified.{{/if}}
   - **Project Timeline:** {{#if timeline}}{{{timeline}}}{{else}}Not specified.{{/if}}
   - **Estimated Budget:** {{#if budget}}{{{budget}}}{{else}}Not specified.{{/if}}

**V. Additional Context & Notes**
   - **Regulatory Environment:** {{#if isRegulated}}{{{isRegulated}}}{{#if regulatedIndustry}} ({{{regulatedIndustry}}}){{/if}}{{else}}No{{/if}}
   - **Urgency Level:** {{#if isUrgent}}{{{isUrgent}}}{{else}}Standard{{/if}}
   - **Source:** {{#if referralSource}}Referred via {{{referralSource}}}{{else}}Not specified{{/if}}
   - **Additional Client Notes:** {{#if additionalNotes}}{{{additionalNotes}}}{{else}}None.{{/if}}

This summary serves as the basis for our initial assessment and proposal.
  `,
});

const generateAboutUsSectionFlow = ai.defineFlow(
  {
    name: 'generateAboutUsSectionFlow',
    inputSchema: GenerateAboutUsSectionInputSchema,
    outputSchema: GenerateAboutUsSectionOutputSchema,
  },
  async input => {
    const {output} = await prompt({...input, currentDate: new Date().toLocaleDateString()});
    return output!;
  }
);
