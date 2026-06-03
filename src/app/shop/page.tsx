"use client";

import Link from 'next/link';
import { Heart, SlidersHorizontal, ChevronDown } from 'lucide-react';

export default function ShopPage() {
  const products = [
    {
      id: 1,
      name: "Atelier Wool Coat",
      category: "Outerwear",
      price: "$1,480",
      image: "/assets/product-coat-CbX9j69x.jpg",
      isNew: true
    },
    {
      id: 2,
      name: "Soie Bias Dress",
      category: "Dresses",
      price: "$690",
      image: "/assets/product-dress-UJ1uiyDF.jpg",
      isNew: true
    },
    {
      id: 3,
      name: "Cloud Cashmere Crew",
      category: "Knitwear",
      price: "$420",
      image: "/assets/product-knit-HR-BaLA5.jpg",
      isNew: false
    },
    {
      id: 4,
      name: "Luna Calfskin Tote",
      category: "Bags",
      price: "$1,190",
      image: "/assets/product-bag-v0QxxaPH.jpg",
      isNew: true
    },
    {
      id: 5,
      name: "Silk Twill Scarf",
      category: "Accessories",
      price: "$240",
      image: "/assets/product-scarf-B6IthS9n.jpg",
      isNew: false
    },
    {
      id: 6,
      name: "Derby Lace Up",
      category: "Shoes",
      price: "$890",
      image: "/assets/product-shoes-p6JogUyQ.jpg",
      isNew: false
    }
  ];

  return (
    <div className="mx-auto max-w-[1600px] px-4 sm:px-6 py-8 md:py-12 lg:px-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
        <div className="animate-slide-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3 md:mb-4">Collection</p>
          <h1 className="font-display text-4xl lg:text-6xl tracking-tight">The Maison Shop</h1>
        </div>
        
        <div className="flex items-center gap-4 border-b border-border pb-2 animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <button className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:text-primary active:scale-95">
            <SlidersHorizontal size={14} />
            Filters
          </button>
          <span className="w-px h-4 bg-border mx-2"></span>
          <button className="flex items-center gap-2 text-[10px] md:text-xs uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:text-primary active:scale-95">
            Sort by
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 md:gap-y-14">
        {products.map((product, index) => (
          <article key={product.id} className="group relative animate-slide-up" style={{ animationDelay: `${0.3 + index * 0.1}s`, animationFillMode: 'both' }}>
            <Link href={`/products/${product.name.toLowerCase().replace(/ /g, '-')}`} className="block overflow-hidden rounded-[24px] transition-transform duration-300 active:scale-[0.98]">
              <div className="relative aspect-[4/5] overflow-hidden bg-accent">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  loading="lazy" 
                  className="size-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"></div>
                
                {product.isNew && (
                  <span className="absolute left-3 top-3 md:left-4 md:top-4 rounded-full bg-background/90 px-3 py-1.5 text-[9px] md:text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur shadow-sm z-10">
                    New
                  </span>
                )}
                
                <button 
                  aria-label="Add to wishlist" 
                  className="absolute right-3 top-3 md:right-4 md:top-4 grid size-10 place-items-center rounded-full bg-background/90 text-foreground backdrop-blur transition-all duration-300 hover:bg-background hover:scale-110 active:scale-95 z-10 shadow-sm" 
                  onClick={(e) => e.preventDefault()}
                >
                  <Heart size={16} />
                </button>
                
                <div className="absolute inset-x-4 bottom-4 translate-y-0 opacity-100 md:translate-y-3 md:opacity-0 transition-all duration-500 ease-out md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <button className="w-full relative overflow-hidden rounded-full bg-foreground/95 backdrop-blur-sm py-3 md:py-4 text-center text-[10px] md:text-xs uppercase tracking-[0.2em] text-background transition-all hover:bg-primary active:scale-[0.98] group/btn shadow-lg">
                    <span className="relative z-10 transition-transform duration-300 inline-block group-hover/btn:scale-105">Quick View</span>
                    <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-full"></div>
                  </button>
                </div>
              </div>
            </Link>
            
            <div className="mt-5 px-1 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted-foreground transition-colors group-hover:text-foreground">{product.category}</p>
                <h3 className="mt-1 font-display text-xl leading-tight transition-colors">{product.name}</h3>
              </div>
              <p className="whitespace-nowrap text-sm font-medium">{product.price}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
