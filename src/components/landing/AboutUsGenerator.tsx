'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { handleGenerateAboutUs, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2 } from 'lucide-react';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Generate Story
    </Button>
  );
}

export function AboutUsGenerator() {
  const [state, formAction] = useActionState(handleGenerateAboutUs, initialState);
  const { toast } = useToast();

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
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Craft Your "About Us" Story</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Use our AI-powered tool to generate a quote for you. Just fill out the info correctly, scroll down, push submit, and a compelling quote request for your brand will be submitted.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Card className="h-full">
            <form action={formAction} className="flex flex-col h-full">
              <CardHeader>
                <CardTitle>Provide Your Details</CardTitle>
                <CardDescription>Fill in the fields below to give the AI context about your business.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow">
                <div className="space-y-2">
                  <Label htmlFor="consultantBackground">Consultant Background</Label>
                  <Textarea id="consultantBackground" name="consultantBackground" placeholder="e.g., 15+ years in strategic consulting..." required defaultValue="Blending strategic insight, operational expertise, and compliance-driven execution." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="businessStory">Business Story</Label>
                  <Textarea id="businessStory" name="businessStory" placeholder="e.g., Founded in 2020 with a mission to..." required defaultValue="We don't just work with clients; we build websites, progressive sites, apps, and KPIs customized to your business and dashboards." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="uniqueSellingPoints">Unique Selling Points</Label>
                  <Textarea id="uniqueSellingPoints" name="uniqueSellingPoints" placeholder="e.g., We blend strategic insight with hands-on execution..." required defaultValue="Our fast turnaround times and expertise in both consulting and paralegal services set us apart." />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="philosophicalApproach">Philosophical Approach</Label>
                  <Textarea id="philosophicalApproach" name="philosophicalApproach" placeholder="e.g., Our philosophy is rooted in data-driven decisions..." required defaultValue="We believe in engineering success through a combination of 'black mapping', theoretical underpinnings, and data-driven principles."/>
                </div>
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>
          
          <Card className="bg-background h-full">
             <CardHeader>
              <CardTitle>Generated Story</CardTitle>
              <CardDescription>Your AI-crafted "About Us" section will appear here.</CardDescription>
            </CardHeader>
            <CardContent>
              {state.data ? (
                 <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-line">{state.data}</div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center p-8 border-dashed border-2 rounded-lg">
                  <Bot className="w-12 h-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your generated content is waiting.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
