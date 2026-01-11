import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { services } from "@/lib/data";
import { iconMap } from "./IconMap";

export function Services() {
  return (
    <section id="services" className="py-12 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Our Consulting Services
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            A comprehensive suite of services to build, stabilize, and grow your business.
          </p>
        </div>
        <div className="w-full max-w-4xl mx-auto">
           <Accordion type="single" collapsible className="w-full space-y-4">
              {services.map((service, index) => {
                  const Icon = iconMap[service.icon];
                  return(
                      <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg bg-card px-4">
                          <AccordionTrigger className="text-lg font-medium hover:no-underline">
                            <div className="flex items-center gap-4">
                               <div className="bg-primary/10 p-3 rounded-full">
                                  {Icon && <Icon className="w-6 h-6 text-primary" />}
                              </div>
                              {service.title}
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pt-2 text-muted-foreground">
                             <p>{service.description}</p>
                          </AccordionContent>
                      </AccordionItem>
                  )
              })}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
