import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { processStages } from "@/lib/data";

export function Process() {
  return (
    <section id="process" className="py-12 lg:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Our Process</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A structured approach to deliver consistent results and measurable impact.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {processStages.map((stage) => (
            <Card key={stage.title} className="text-center">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{stage.title}</CardTitle>
                <CardDescription>{stage.subtitle}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{stage.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
