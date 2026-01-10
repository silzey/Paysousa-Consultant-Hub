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
  prompt: `You are an expert business consultant tasked with creating a professional summary of a client's quote request. Format the output as a clean, polished, and well-organized document suitable for internal review. Use markdown for elegant formatting, structuring the summary like a client intake brief or a professional resume.

### QUOTE REQUEST SUMMARY

---

**CLIENT & CONTACT INFORMATION**
- **Name:** {{{fullName}}}
- **Company:** {{#if companyName}}{{{companyName}}}{{else}}N/A{{/if}}
- **Email:** {{{email}}}
- **Phone:** {{#if phone}}{{{phone}}}{{else}}N/A{{/if}}
- **Preferred Contact:** {{#if preferredContact}}{{{preferredContact}}}{{else}}N/A{{/if}}
- **Location:** {{#if location}}{{{location}}}{{else}}N/A{{/if}}

---

**BUSINESS PROFILE**
- **Industry:** {{#if industry}}{{{industry}}}{{else}}Not specified{{/if}}
- **Business Stage:** {{#if businessStage}}{{{businessStage}}}{{else}}Not specified{{/if}}
- **Number of Employees:** {{#if employees}}{{{employees}}}{{else}}Not specified{{/if}}

---

**PROJECT SCOPE & SERVICES**

**Interested In:**
{{#if services}}
{{#each services}}
- {{{this}}}
{{/each}}
{{else}}
- No services specified.
{{/if}}

**Digital Needs:**
- **Current Website/App:** {{#if hasWebsite}}{{{hasWebsite}}}{{else}}Not specified{{/if}}
- **Website URL:** {{#if websiteUrl}}{{{websiteUrl}}}{{else}}N/A{{/if}}
- **Desired Solution:** {{#if digitalSolution}}{{{digitalSolution}}}{{else}}Not specified{{/if}}

---

**PROJECT DETAILS**
- **Goals & Challenges:** {{#if goals}}{{{goals}}}{{else}}Not specified{{/if}}
- **Timeline:** {{#if timeline}}{{{timeline}}}{{else}}Not specified{{/if}}
- **Budget:** {{#if budget}}{{{budget}}}{{else}}Not specified{{/if}}

---

**ADDITIONAL CONTEXT**
- **Regulated Industry:** {{#if isRegulated}}{{{isRegulated}}}{{#if regulatedIndustry}} ({{{regulatedIndustry}}}){{/if}}{{else}}No{{/if}}
- **Urgency:** {{#if isUrgent}}{{{isUrgent}}}{{else}}No{{/if}}
- **Referral Source:** {{#if referralSource}}{{{referralSource}}}{{else}}Not specified{{/if}}
- **Additional Notes:** {{#if additionalNotes}}{{{additionalNotes}}}{{else}}None{{/if}}

Format the output as a single string for the 'aboutUsSection' field. Ensure it is professional, readable, and easy to scan.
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
