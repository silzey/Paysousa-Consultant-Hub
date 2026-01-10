
'use client';

import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { heroSlides } from "@/lib/data";
import Autoplay from "embla-carousel-autoplay";
import React from 'react';

export function Hero() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section className="w-full">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          loop: true,
        }}
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent>
          {heroSlides.map((slide) => {
            const image = PlaceHolderImages.find((img) => img.id === slide.id);
            return (
              <CarouselItem key={slide.id}>
                <div className="relative h-[60vh] md:h-[80vh] w-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                      priority={slide.id === "hero-1"}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/0" />
                  <div className="absolute inset-0 flex items-end p-8 md:p-12 lg:p-16">
                    <div className="max-w-2xl text-white">
                      <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                        {slide.headline}
                      </h1>
                      <p className="mt-4 text-lg md:text-xl text-white/90">
                        {slide.description}
                      </p>
                      <Button asChild className="mt-6" size="lg">
                        <Link href="#contact">Request a Consultation</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex" />
      </Carousel>
    </section>
  );
}
