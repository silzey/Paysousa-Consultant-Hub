import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { pricingTiers } from "@/lib/data";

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
        <Card className="max-w-4xl mx-auto">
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
      </div>
    </section>
  );
}
