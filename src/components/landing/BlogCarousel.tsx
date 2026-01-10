'use client';

import React, { useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { blogPosts as BlogPostsType } from '@/lib/blog-data';
import { Clock, Link as LinkIcon, ChevronLeft, ChevronRight } from 'lucide-react';

type BlogPost = (typeof BlogPostsType)[number];

const PostCard = ({ post }: { post: BlogPost }) => {
  const image = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <div className="post-slide">
      <div className="post-img">
        {image && (
            <Image
                src={image.imageUrl}
                alt={post.title}
                width={500}
                height={300}
                className="object-cover"
                data-ai-hint={image.imageHint}
            />
        )}
        <Link href={`/blog/${post.slug}`} className="over-layer">
          <LinkIcon className="link-icon" />
        </Link>
      </div>
      <div className="post-content">
        <h3 className="post-title">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>
        <p className="post-description">{post.summary}</p>
        <span className="post-date">
          <Clock className="inline-block w-4 h-4 mr-1 date-icon" />
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </span>
        <Link href={`/blog/${post.slug}`} className="read-more">
          read more
        </Link>
      </div>
    </div>
  );
};

export function BlogCarousel({ posts }: { posts: BlogPost[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' }, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {posts.map((post) => (
            <div key={post.slug} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] min-w-0">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
       <div className="news-slider-controls">
        <div className="prev-btn" onClick={scrollPrev}>
          <ChevronLeft />
        </div>
        <div className="next-btn" onClick={scrollNext}>
          <ChevronRight />
        </div>
      </div>
    </div>
  );
}
