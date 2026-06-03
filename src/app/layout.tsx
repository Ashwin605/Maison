import './globals.css';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Maison — Considered Luxury, Quietly Made',
  description: 'An atelier of timeless ready-to-wear.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="fixed inset-x-0 top-0 z-50 transition-all duration-500 bg-background/80 backdrop-blur border-b border-border/40">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-4 lg:px-12">
            <Link className="font-display text-2xl tracking-tight text-ink" href="/">
              Maison<span className="text-primary">.</span>
            </Link>
            <nav className="hidden items-center gap-10 lg:flex">
              <Link href="/" className="group relative text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 transition hover:text-foreground">
                Maison
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full"></span>
              </Link>
              <Link href="/shop" className="group relative text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 transition hover:text-foreground">
                Shop
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full"></span>
              </Link>
              <Link href="/shop" className="group relative text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 transition hover:text-foreground">
                Women
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full"></span>
              </Link>
              <Link href="/shop" className="group relative text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 transition hover:text-foreground">
                Men
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full"></span>
              </Link>
              <Link href="/wishlist" className="group relative text-sm font-medium uppercase tracking-[0.18em] text-foreground/80 transition hover:text-foreground">
                Wishlist
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full"></span>
              </Link>
            </nav>
            <div className="flex items-center gap-1">
              <button aria-label="Search" className="grid size-10 place-items-center rounded-full text-foreground/80 transition hover:bg-accent hover:text-foreground">
                <Search size={18} />
              </button>
              <Link href="/auth" aria-label="Account" className="grid size-10 place-items-center rounded-full text-foreground/80 transition hover:bg-accent hover:text-foreground">
                <User size={18} />
              </Link>
              <Link href="/wishlist" aria-label="Wishlist" className="grid size-10 place-items-center rounded-full text-foreground/80 transition hover:bg-accent hover:text-foreground">
                <Heart size={18} />
              </Link>
              <Link href="/cart" aria-label="Cart" className="grid size-10 place-items-center rounded-full text-foreground/80 transition hover:bg-accent hover:text-foreground">
                <ShoppingBag size={18} />
              </Link>
              <button className="ml-1 grid size-10 place-items-center rounded-full text-foreground hover:bg-accent lg:hidden" aria-label="Open menu">
                <Menu size={20} />
              </button>
            </div>
          </div>
        </header>

        <main className="min-h-dvh pt-24">
          {children}
        </main>

        <footer className="relative mt-32 overflow-hidden border-t border-border/60 bg-background">
          <div className="mx-auto max-w-[1600px] px-6 pb-12 pt-24 lg:px-12">
            <h2 className="font-display text-[clamp(3rem,9vw,9.5rem)] leading-[0.9] tracking-tight">Maison<span className="text-primary">.</span></h2>
            <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Newsletter</p>
                <p className="mt-4 text-pretty text-sm text-foreground/80">Receive private previews of new collections, atelier stories and invitations.</p>
                <form className="mt-6 flex items-center border-b border-foreground/40 pb-2">
                  <input type="email" placeholder="your@email.com" className="flex-1 bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none" />
                  <button className="text-xs uppercase tracking-[0.2em] text-foreground/80 hover:text-primary">Subscribe</button>
                </form>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Shop</p>
                <ul className="mt-4 space-y-3">
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">New Arrivals</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Outerwear</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Knitwear</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Dresses</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Accessories</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Maison</p>
                <ul className="mt-4 space-y-3">
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Our Story</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Sustainability</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Ateliers</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Journal</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Careers</Link></li>
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Care</p>
                <ul className="mt-4 space-y-3">
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Contact</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Shipping &amp; Returns</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Size Guide</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">Repairs</Link></li>
                  <li><Link href="#" className="text-sm text-foreground/80 transition hover:text-primary">FAQ</Link></li>
                </ul>
              </div>
            </div>
            <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-center">
              <p className="text-xs text-muted-foreground">© 2026 Maison Atelier. All rights reserved.</p>
              <div className="flex items-center gap-4 text-muted-foreground">
                <Link aria-label="Instagram" href="#" className="hover:text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram size-4"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                </Link>
                <Link aria-label="Twitter" href="#" className="hover:text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter size-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                </Link>
                <Link aria-label="Youtube" href="#" className="hover:text-foreground">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube size-4"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>
                </Link>
              </div>
              <div className="flex gap-6 text-xs text-muted-foreground">
                <Link href="/">Privacy</Link>
                <Link href="/">Terms</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
