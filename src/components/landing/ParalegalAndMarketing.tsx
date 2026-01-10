import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { paralegalServices, marketingServices, marketingAndAnalysis, legalResearchServices, businessAndLegalConsulting } from "@/lib/data";

export function ParalegalAndMarketing() {
  return (
    <section id="paralegal-marketing" className="py-12 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Specialized Support Services
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Integrated paralegal and marketing expertise to support your business at every stage.
          </p>
        </div>
        
        <Tabs defaultValue="paralegal" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            <TabsTrigger value="paralegal">Paralegal</TabsTrigger>
            <TabsTrigger value="marketing">Marketing</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="legal-research">Legal Research</TabsTrigger>
            <TabsTrigger value="consulting">Consulting</TabsTrigger>
          </TabsList>
          <TabsContent value="paralegal">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {paralegalServices.map((service, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                        <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
             <p className="text-center text-sm text-muted-foreground mt-6">Known for fast turnaround times, helping clients meet deadlines without sacrificing accuracy.</p>
          </TabsContent>
          <TabsContent value="marketing">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {marketingServices.map((service, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                        <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6">Collaborating with marketing agencies to deliver cohesive and powerful campaigns.</p>
          </TabsContent>
          <TabsContent value="analysis">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {marketingAndAnalysis.map((service, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                        <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6">Data-driven insights to fuel your marketing and business strategy.</p>
          </TabsContent>
          <TabsContent value="legal-research">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {legalResearchServices.map((service, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                        <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6">Comprehensive research and investigative services to support your legal and business strategy.</p>
          </TabsContent>
          <TabsContent value="consulting">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {businessAndLegalConsulting.map((service, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                     <div className="bg-primary/10 p-3 rounded-full">
                        <service.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6">Strategic advice at the intersection of business operations and legal compliance.</p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}