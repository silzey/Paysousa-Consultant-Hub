import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Hero } from '@/components/landing/Hero';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-secondary">
        <Hero />
        <article className="container mx-auto px-4 md:px-6 max-w-4xl py-12 lg:py-16">
          <Button asChild variant="outline" className="mb-8">
            <Link href="/blog" className="flex items-center gap-2">
                <ArrowLeft />
                Back to all posts
            </Link>
          </Button>
          <header className="mb-8 text-center">
            <Link href={`/blog/category/${post.categorySlug}`}>
                <Badge variant="secondary" className="mb-2">{post.category}</Badge>
            </Link>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline text-foreground">
              {post.title}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              By {post.author} on {new Date(post.date).toLocaleDateString('en-US', { timeZone: 'UTC' })}
            </p>
          </header>
          {image && (
            <div className="relative h-[40vh] w-full mb-8 rounded-lg overflow-hidden">
              <Image
                src={image.imageUrl}
                alt={post.title}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
                priority
              />
            </div>
          )}
          <div
            className="prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </main>
      <Footer />
    </div>
  );
}
