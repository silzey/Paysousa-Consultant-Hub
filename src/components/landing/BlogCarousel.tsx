'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { blogPosts as BlogPostsType } from '@/lib/blog-data';
import { ArrowRight } from 'lucide-react';

type BlogPost = (typeof BlogPostsType)[number];

const PostCard = ({ post }: { post: BlogPost }) => {
  const image = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <div className="news-card">
        <Link href={`/blog/${post.slug}`} className="news-card__card-link"></Link>
        {image && (
             <Image
                src={image.imageUrl}
                alt={post.title}
                fill
                className="news-card__image"
                data-ai-hint={image.imageHint}
            />
        )}
        <div className="news-card__text-wrapper">
            <h2 className="news-card__title">{post.title}</h2>
            <div className="news-card__post-date">
                {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    timeZone: 'UTC',
                })}
            </div>
            <div className="news-card__details-wrapper">
                <p className="news-card__excerpt">{post.summary}</p>
                <Link href={`/blog/${post.slug}`} className="news-card__read-more">
                    Read more <ArrowRight className="inline-block w-4 h-4" />
                </Link>
            </div>
        </div>
    </div>
  );
};

export function BlogGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <div className="content-wrapper">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
