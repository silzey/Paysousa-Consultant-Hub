import { Card, CardContent } from "@/components/ui/card";
import { blaqueMasque } from "@/lib/data";
import { BrainCircuitIcon } from "@/components/icons";

export function BlaqueMasque() {
  return (
    <section id="methodology" className="py-12 lg:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
                <BrainCircuitIcon className="w-64 h-64 text-primary/10" />
            </div>
            <div className="space-y-4">
                 <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                    {blaqueMasque.title}
                 </h2>
                 <p className="text-muted-foreground md:text-xl">
                    {blaqueMasque.description}
                 </p>
            </div>
        </div>
      </div>
    </section>
  );
}
