
import Link from 'next/link';
import { blogPosts } from '@/lib/blog-data';
import { Header } from '@/components/landing/Header';
import { Footer } from '@/components/landing/Footer';
import { Button } from '@/components/ui/button';
import { Hero } from '@/components/landing/Hero';
import { BlogGrid } from '@/components/landing/BlogCarousel';

export default function BlogPage() {
  const postsByDate = [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const categories = [...new Set(blogPosts.map(post => post.category))].map(category => {
    const post = blogPosts.find(p => p.category === category);
    return { name: category, slug: post!.categorySlug };
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="py-12 lg:py-24 bg-secondary">
            <div className="container mx-auto px-4 md:px-6">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
                Our Insights
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore articles on business strategy, operational excellence, and growth.
                </p>
                <div className="flex justify-center flex-wrap gap-2 mt-6">
                {categories.map((category) => (
                    <Button key={category.slug} asChild variant="outline">
                    <Link href={`/blog/category/${category.slug}`}>{category.name}</Link>
                    </Button>
                ))}
                </div>
            </div>
            <BlogGrid posts={postsByDate} />
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
