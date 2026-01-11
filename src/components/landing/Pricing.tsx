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

export function Pricing() {
  return (
    <section id="pricing" className="py-12 lg:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Market Pricing Guide
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Transparent pricing for our range of expert consulting services.
          </p>
        </div>
        <Card className="max-w-4xl mx-auto mb-12">
          <CardContent className="p-0">
             <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-headline">Service</TableHead>
                    <TableHead className="text-right font-headline">Starting Price</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pricingTiers.map((tier) => (
                    <TableRow key={tier.service}>
                      <TableCell className="font-medium">{tier.service}</TableCell>
                      <TableCell className="text-right text-muted-foreground">{tier.price}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
          </CardContent>
        </Card>

        <div className="text-center my-12 pt-8">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            White Label Packages
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Expand your service offerings under your own brand.
          </p>
        </div>
        <Card className="max-w-4xl mx-auto">
            <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                    {whiteLabelServices.map((service, index) => {
                         const Icon = service.icon;
                         return(
                            <AccordionItem value={`item-${index}`} key={index}>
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
                        )
                    })}
                </Accordion>
            </CardContent>
        </Card>

      </div>
    </section>
  );
}
