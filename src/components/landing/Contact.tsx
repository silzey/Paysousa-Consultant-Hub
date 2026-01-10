import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-12 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Ready to Grow Your Business?
            </h2>
            <p className="text-muted-foreground md:text-xl">
              Reach out to us for a consultation. Let's discuss how our expertise can be tailored to your unique business needs and goals. We're ready to build your success story together.
            </p>
             <p className="text-sm text-muted-foreground">For direct inquiries, email us at <a href="mailto:info@paysousa.com" className="underline hover:text-primary">info@paysousa.com</a>.</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Get a Quote</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you shortly.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Enter your name" />
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="Enter your email" />
                  </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Tell us about your project" className="min-h-[100px]" />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" size="lg">Send Message</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
