"use client";

import Link from 'next/link';
import { Heart, X, ArrowRight } from 'lucide-react';

export default function WishlistPage() {
  const wishlistItems = [
    {
      id: 1,
      name: "Cloud Cashmere Crew",
      category: "Knitwear",
      price: "$420",
      image: "/assets/product-knit-HR-BaLA5.jpg",
      status: "In Stock"
    },
    {
      id: 2,
      name: "Soie Bias Dress",
      category: "Dresses",
      price: "$690",
      image: "/assets/product-dress-UJ1uiyDF.jpg",
      status: "Low Stock"
    }
  ];

  return (
    <div className="mx-auto max-w-[1600px] px-4 sm:px-6 py-8 md:py-12 lg:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3 md:mb-4">Curated by you</p>
          <h1 className="font-display text-4xl lg:text-6xl tracking-tight">Your Wishlist</h1>
        </div>
        <p className="text-foreground/70 text-sm md:text-base max-w-sm animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          Pieces you've saved for later. These items will remain here across all your devices when signed in.
        </p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 md:gap-y-14">
        {wishlistItems.map((item, index) => (
          <article key={item.id} className="group relative animate-slide-up" style={{ animationDelay: `${0.3 + index * 0.1}s`, animationFillMode: 'both' }}>
            <Link href={`/products/${item.name.toLowerCase().replace(/ /g, '-')}`} className="block overflow-hidden rounded-[24px] transition-transform duration-300 active:scale-[0.98]">
              <div className="relative aspect-[4/5] overflow-hidden bg-accent">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  loading="lazy" 
                  className="size-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"></div>
                
                <button 
                  aria-label="Remove from wishlist" 
                  className="absolute right-3 top-3 md:right-4 md:top-4 grid size-10 place-items-center rounded-full bg-background/90 text-foreground backdrop-blur transition-all duration-300 hover:bg-background hover:scale-110 active:scale-95 z-10 shadow-sm" 
                  onClick={(e) => e.preventDefault()}
                >
                  <X size={16} />
                </button>
                
                {/* On mobile, make Add to Bag always visible. On md+ reveal on hover */}
                <div className="absolute inset-x-4 bottom-4 translate-y-0 opacity-100 md:translate-y-3 md:opacity-0 transition-all duration-500 ease-out md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <button className="w-full relative overflow-hidden rounded-full bg-foreground/95 backdrop-blur-sm py-3 md:py-4 text-center text-[10px] md:text-xs uppercase tracking-[0.2em] text-background transition-all hover:bg-primary active:scale-[0.98] group/btn shadow-lg">
                    <span className="relative z-10 transition-transform duration-300 inline-block group-hover/btn:scale-105">Add to Bag</span>
                    <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-full"></div>
                  </button>
                </div>
              </div>
            </Link>
            
            <div className="mt-5 px-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-foreground">{item.category}</p>
                  <h3 className="mt-1 font-display text-xl leading-tight transition-colors">{item.name}</h3>
                </div>
                <p className="whitespace-nowrap text-sm font-medium">{item.price}</p>
              </div>
              <p className={`mt-2 text-xs flex items-center gap-2 ${item.status === 'Low Stock' ? 'text-amber-700' : 'text-emerald-700'}`}>
                <span className={`size-1.5 rounded-full animate-pulse ${item.status === 'Low Stock' ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                {item.status}
              </p>
            </div>
          </article>
        ))}
      </div>
      
      <div className="mt-20 md:mt-24 border-t border-border pt-12 md:pt-16 flex flex-col items-center text-center animate-slide-up" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
        <Heart className="text-muted-foreground mb-4 opacity-50 animate-pulse" size={32} strokeWidth={1} style={{ animationDuration: '3s' }} />
        <h3 className="font-display text-2xl md:text-3xl mb-2">Discover More</h3>
        <p className="text-foreground/70 mb-8 max-w-md mx-auto text-sm md:text-base px-4">Explore our latest arrivals and timeless classics to add to your collection.</p>
        <Link href="/shop" className="group/explore relative overflow-hidden inline-flex items-center gap-3 rounded-full border border-border px-8 py-4 text-[10px] md:text-xs uppercase tracking-[0.22em] text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-background active:scale-[0.98]">
          <span className="relative z-10 flex items-center gap-3">
            Explore the shop
            <ArrowRight size={16} className="transition-transform duration-300 group-hover/explore:translate-x-1" />
          </span>
          <div className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-[800ms] ease-out group-hover/explore:translate-x-full z-0"></div>
        </Link>
      </div>
    </div>
  );
}
