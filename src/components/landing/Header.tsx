import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MountainIcon } from '@/components/icons';
import { navLinks } from '@/lib/data';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center px-4 md:px-6">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <MountainIcon className="h-6 w-6" />
          <span className="font-bold">Paysousa</span>
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 ml-auto">
            <Button asChild>
              <Link href="#contact">Get a Quote</Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
