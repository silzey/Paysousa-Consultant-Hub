
'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';
import { iconMap } from './IconMap';

interface Category {
  name: string;
  slug: string;
  icon?: string;
}

interface CategoryScrollerProps {
  categories: Category[];
  currentSlug?: string;
}

export function CategoryScroller({ categories, currentSlug }: CategoryScrollerProps) {
  return (
    <div className="relative">
      <div className="category-scroller py-4">
        <div className="flex gap-6 px-4 md:px-6">
          <Link href="/blog" passHref>
            <div className="flex flex-col items-center gap-2 flex-shrink-0 w-24">
              <div
                className={cn(
                  'w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300',
                  !currentSlug ? 'bg-primary text-primary-foreground scale-110' : 'bg-muted text-muted-foreground'
                )}
              >
                All
              </div>
              <p className="text-xs text-center font-medium truncate w-full">All Posts</p>
            </div>
          </Link>
          {categories.map((category) => {
            const Icon = category.icon ? iconMap[category.icon] : null;
            return (
              <Link key={category.slug} href={`/blog/category/${category.slug}`} passHref>
                <div className="flex flex-col items-center gap-2 flex-shrink-0 w-24">
                  <div
                    className={cn(
                      'w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300',
                       currentSlug === category.slug ? 'bg-primary text-primary-foreground scale-110' : 'bg-muted text-muted-foreground'
                    )}
                  >
                    {Icon && <Icon className="w-8 h-8" />}
                  </div>
                  <p className="text-xs text-center font-medium truncate w-full">{category.name}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
