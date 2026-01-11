
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { pricingTiers, whiteLabelServices } from "@/lib/data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { DollarSign } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-12 lg:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Our Pricing Options
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Transparent pricing for our range of expert consulting services.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto mb-12">
            <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1" className="border-b-0">
                        <AccordionTrigger className="text-xl font-bold hover:no-underline font-headline">
                          <div className="flex items-center gap-4">
                              <div className="bg-primary/10 p-3 rounded-full">
                                <DollarSign className="w-6 h-6 text-primary" />
                              </div>
                              Market Pricing Guide
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4 space-y-4">
                           <p className="text-muted-foreground">Transparent pricing for our range of expert consulting services.</p>
                            {pricingTiers.map((tier, index) => {
                                const Icon = tier.icon;
                                return (
                                <Accordion key={index} type="single" collapsible className="w-full border rounded-lg px-4">
                                    <AccordionItem value={`sub-item-${index}`} className="border-b-0">
                                        <AccordionTrigger className="text-lg font-medium hover:no-underline">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-primary/10 p-3 rounded-full">
                                                    <Icon className="w-6 h-6 text-primary" />
                                                </div>
                                                <div className="text-left">
                                                    {tier.service}
                                                    <p className="text-sm font-normal text-primary">{tier.price}</p>
                                                </div>
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="pt-2 text-muted-foreground">
                                           <p className="mb-4">{tier.description}</p>
                                        </AccordionContent>
                                    </AccordionItem>
                                </Accordion>
                                )
                            })}
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>

        <Card className="max-w-4xl mx-auto">
            <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1" className="border-b-0">
                        <AccordionTrigger className="text-xl font-bold hover:no-underline font-headline">
                          <div className="flex items-center gap-4">
                              <div className="bg-primary/10 p-3 rounded-full">
                                <DollarSign className="w-6 h-6 text-primary" />
                              </div>
                              White Label Packages
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pt-4">
                            <p className="text-muted-foreground mb-6">Expand your service offerings under your own brand with our white-label solutions.</p>
                             <div className="space-y-4">
                                {whiteLabelServices.map((service, index) => {
                                     const Icon = service.icon;
                                     return(
                                        <Accordion key={index} type="single" collapsible className="w-full border rounded-lg px-4">
                                            <AccordionItem value={`sub-item-${index}`} className="border-b-0">
                                                <AccordionTrigger className="text-lg font-medium hover:no-underline">
                                                  <div className="flex items-center gap-4">
                                                     <div className="bg-primary/10 p-3 rounded-full">
                                                        <Icon className="w-6 h-6 text-primary" />
                                                    </div>
                                                    {service.title}
                                                  </div>
                                                </AccordionTrigger>
                                                <AccordionContent className="pt-2 text-muted-foreground">
                                                   <p className="mb-4">{service.description}</p>
                                                   <Badge variant="secondary">Discounted Rates Available</Badge>
                                                </AccordionContent>
                                            </AccordionItem>
                                        </Accordion>
                                    )
                                })}
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>

      </div>
    </section>
  );
}
