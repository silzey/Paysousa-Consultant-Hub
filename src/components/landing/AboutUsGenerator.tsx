'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect, useState } from 'react';
import { handleGenerateAboutUs, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Send, Mail } from 'lucide-react';
import Link from 'next/link';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
      Submit Request
    </Button>
  );
}

export function AboutUsGenerator() {
  const [state, formAction] = useActionState(handleGenerateAboutUs, initialState);
  const { toast } = useToast();
  const [hasWebsite, setHasWebsite] = useState(false);

  useEffect(() => {
    if (state.message && !state.data) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.message + (state.issues ? `: ${state.issues.join(', ')}` : ''),
      });
    }
  }, [state, toast]);

  return (
    <section id="about" className="py-12 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Craft Your Quote Request</h2>
           <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Use our AI-powered tool to generate a quote for you. Just fill out the info correctly, scroll down, push submit, and a compelling quote request for your brand will be submitted.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card className="h-full">
            <form action={formAction} className="flex flex-col h-full">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>The AI will draft a neat form in the generated story box.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" name="fullName" placeholder="John Doe" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company / Organization Name</Label>
                    <Input id="companyName" name="companyName" placeholder="Acme Inc." />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" placeholder="john@acme.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" />
                  </div>
                </div>
                 <div className="space-y-2">
                  <Label>Preferred Method of Contact</Label>
                  <RadioGroup name="preferredContact" defaultValue="email" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="email" id="c-email" />
                      <Label htmlFor="c-email">Email</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="phone" id="c-phone" />
                      <Label htmlFor="c-phone">Phone</Label>
                    </div>
                     <div className="flex items-center space-x-2">
                      <RadioGroupItem value="video" id="c-video" />
                      <Label htmlFor="c-video">Video Call</Label>
                    </div>
                  </RadioGroup>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="location">Business Location (City & State)</Label>
                    <Input id="location" name="location" placeholder="San Francisco, CA" />
                  </div>
                
                <h3 className="font-semibold text-lg pt-4">Business Overview</h3>
                 <div className="space-y-2">
                    <Label htmlFor="industry">Industry / Business Type</Label>
                    <Input id="industry" name="industry" placeholder="e.g., Technology, Retail, Healthcare" />
                  </div>
                  <div className="space-y-2">
                     <Label>Stage of Business</Label>
                     <RadioGroup name="businessStage" className="flex flex-wrap gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="pre-launch" id="s-pre-launch" /><Label htmlFor="s-pre-launch">Idea / Pre-Launch</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="newly-launched" id="s-newly-launched" /><Label htmlFor="s-newly-launched">Newly Launched</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="operating" id="s-operating" /><Label htmlFor="s-operating">Operating (1–3 years)</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="scaling" id="s-scaling" /><Label htmlFor="s-scaling">Scaling / Expansion</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="restructuring" id="s-restructuring" /><Label htmlFor="s-restructuring">Turnaround / Restructuring</Label></div>
                     </RadioGroup>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="employees">Number of Employees</Label>
                    <Input id="employees" name="employees" placeholder="e.g., 1-10" />
                  </div>

                 <h3 className="font-semibold text-lg pt-4">Services You’re Interested In</h3>
                 <p className="text-sm text-muted-foreground">Select all that apply.</p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      'Location & Build-Out Consulting', 'Product Strategy & Vendor Sourcing',
                      'Business Setup & Operations', 'Licensing & Compliance Support',
                      'Paralegal Services (Business, Corporate, Family, Contracts)', 'Financial, Risk Management & Tax Preparation',
                      'Turnaround & Growth Consulting', 'Staffing & Training',
                      'Marketing, Advertising & SEO', 'Data Analytics, KPIs & Dashboards',
                      'Website, Progressive Web App, or App Development'
                    ].map(service => {
                       const id = service.toLowerCase().replace(/[^a-z0-9]/g, '-');
                       return (<div key={id} className="flex items-center space-x-2"><Checkbox id={id} name="services" value={service} /><Label htmlFor={id} className="font-normal">{service}</Label></div>)
                    })}
                 </div>

                <h3 className="font-semibold text-lg pt-4">Technology & Digital Needs</h3>
                <div className="space-y-2">
                   <Label>Do you currently have a website or app?</Label>
                   <RadioGroup name="hasWebsite" onValueChange={(val) => setHasWebsite(val === 'yes')} className="flex gap-4">
                      <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="w-yes" /><Label htmlFor="w-yes">Yes</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="w-no" /><Label htmlFor="w-no">No</Label></div>
                   </RadioGroup>
                </div>
                {hasWebsite && (
                  <div className="space-y-2">
                    <Label htmlFor="websiteUrl">If yes, please provide the URL:</Label>
                    <Input id="websiteUrl" name="websiteUrl" placeholder="https://example.com" />
                  </div>
                )}
                 <div className="space-y-2">
                     <Label>What type of digital solution do you need?</Label>
                     <RadioGroup name="digitalSolution" className="space-y-1">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="website" id="ds-website" /><Label htmlFor="ds-website">Business Website</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="pwa" id="ds-pwa" /><Label htmlFor="ds-pwa">Progressive Web App (PWA)</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="dashboard" id="ds-dashboard" /><Label htmlFor="ds-dashboard">Client or Admin Dashboard</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="analytics" id="ds-analytics" /><Label htmlFor="ds-analytics">KPI & Analytics System</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="internal-tools" id="ds-internal-tools" /><Label htmlFor="ds-internal-tools">Custom Internal Tools</Label></div>
                     </RadioGroup>
                  </div>
                
                 <h3 className="font-semibold text-lg pt-4">Project Details</h3>
                 <div className="space-y-2">
                    <Label htmlFor="goals">Briefly describe your goals and challenges</Label>
                    <Textarea id="goals" name="goals" placeholder="We need to..." />
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="timeline">Do you have a timeline or deadline?</Label>
                    <Input id="timeline" name="timeline" placeholder="e.g., 3 months" />
                 </div>
                 <div className="space-y-2">
                    <Label>Estimated Budget Range (Optional)</Label>
                    <RadioGroup name="budget" className="flex flex-wrap gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="<5k" id="b-5k" /><Label htmlFor="b-5k">Under $5,000</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="5k-10k" id="b-10k" /><Label htmlFor="b-10k">$5,000 – $10,000</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="10k-25k" id="b-25k" /><Label htmlFor="b-25k">$10,000 – $25,000</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="25k+" id="b-25k+" /><Label htmlFor="b-25k+">$25,000+</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="discuss" id="b-discuss" /><Label htmlFor="b-discuss">Prefer to discuss</Label></div>
                    </RadioGroup>
                 </div>

                <h3 className="font-semibold text-lg pt-4">Compliance & Urgency</h3>
                <div className="space-y-2">
                   <Label>Is your business in a regulated industry?</Label>
                   <RadioGroup name="isRegulated" className="flex gap-4">
                      <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="r-yes" /><Label htmlFor="r-yes">Yes</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="r-no" /><Label htmlFor="r-no">No</Label></div>
                   </RadioGroup>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="regulatedIndustry">If yes, please specify:</Label>
                    <Input id="regulatedIndustry" name="regulatedIndustry" placeholder="e.g., Cannabis, Finance, Healthcare" />
                 </div>
                 <div className="space-y-2">
                   <Label>Is this a time-sensitive or urgent request?</Label>
                   <RadioGroup name="isUrgent" className="flex gap-4">
                      <div className="flex items-center space-x-2"><RadioGroupItem value="yes" id="u-yes" /><Label htmlFor="u-yes">Yes</Label></div>
                      <div className="flex items-center space-x-2"><RadioGroupItem value="no" id="u-no" /><Label htmlFor="u-no">No</Label></div>
                   </RadioGroup>
                </div>
                
                 <h3 className="font-semibold text-lg pt-4">Additional Information</h3>
                 <div className="space-y-2">
                    <Label>How did you hear about us?</Label>
                     <RadioGroup name="referralSource" className="flex flex-wrap gap-4">
                        <div className="flex items-center space-x-2"><RadioGroupItem value="referral" id="ref-referral" /><Label htmlFor="ref-referral">Referral</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="search" id="ref-search" /><Label htmlFor="ref-search">Online Search</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="social" id="ref-social" /><Label htmlFor="ref-social">Social Media</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="event" id="ref-event" /><Label htmlFor="ref-event">Event / Conference</Label></div>
                        <div className="flex items-center space-x-2"><RadioGroupItem value="other" id="ref-other" /><Label htmlFor="ref-other">Other</Label></div>
                    </RadioGroup>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="additionalNotes">Additional Notes or Requirements</Label>
                    <Textarea id="additionalNotes" name="additionalNotes" placeholder="Anything else we should know?" />
                 </div>

              </CardContent>
              <CardFooter className="flex-col items-start gap-4">
                <p className="text-xs text-muted-foreground">By submitting this form, you acknowledge that Paysousa provides consulting, administrative, paralegal, and technology services and does not offer legal representation unless otherwise stated in a written agreement.</p>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>
          
          <Card className="bg-background h-full flex flex-col">
             <CardHeader>
              <CardTitle>Generated Quote</CardTitle>
              <CardDescription>Your AI-crafted quote summary will appear here.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              {state.data ? (
                 <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-line">{state.data}</div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center p-8 border-dashed border-2 rounded-lg">
                  <Bot className="w-12 h-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your quote request summary is waiting.</p>
                </div>
              )}
            </CardContent>
            {state.data && (
              <CardFooter>
                <Button asChild size="lg">
                    <Link href={`mailto:info@paysousa.com?subject=Quote Request&body=${encodeURIComponent(state.data)}`}>
                        <Mail className="mr-2 h-4 w-4" />
                        Send
                    </Link>
                </Button>
              </CardFooter>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}
