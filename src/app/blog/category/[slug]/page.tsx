import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Button } from '@/components/ui/button';
import { Hero } from '@/components/landing/Hero';
import { BlogGrid } from '@/components/landing/BlogCarousel';
import { CategoryScroller } from '@/components/landing/CategoryScroller';
import { services } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';

export function generateStaticParams() {
  const categories = [...new Set(blogPosts.map((post) => post.categorySlug))];
  return categories.map((slug) => ({
    slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const postsForCategory = blogPosts.filter((post) => post.categorySlug === slug);

  if (postsForCategory.length === 0) {
    notFound();
  }
  
  const categoryName = postsForCategory[0].category;
  
  const categories = [...new Set(blogPosts.map(post => {
    const service = services.find(s => s.title === post.category);
    return { 
      name: post.category, 
      slug: post.categorySlug,
      icon: service?.icon
    };
  }))];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-secondary">
        <Hero />
        <div className="py-12 lg:py-24">
            <div className="container mx-auto px-4 md:px-6">
            <Button asChild variant="outline" className="mb-8">
                <Link href="/blog" className="flex items-center gap-2">
                    <ArrowLeft />
                    Back to all posts
                </Link>
            </Button>
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                {categoryName}
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore articles on {categoryName.toLowerCase()}.
                </p>
                <div className="mt-8">
                  <CategoryScroller categories={categories} currentSlug={slug} />
                </div>
            </div>
            <BlogGrid posts={postsForCategory} />
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
