import Link from 'next/link';
import { ArrowRight, Minus, Plus, X } from 'lucide-react';

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 md:py-12 lg:px-12 animate-fade-in">
      <div className="animate-slide-up" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
        <h1 className="font-display text-4xl lg:text-5xl tracking-tight mb-8 md:mb-12">Your Shopping Bag</h1>
      </div>
      
      <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
        <div className="lg:col-span-2 space-y-8 md:space-y-10">
          {/* Item 1 */}
          <div className="border-t border-border pt-8 animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            <div className="flex justify-between items-start">
              <div className="flex gap-4 md:gap-6">
                <div className="w-20 md:w-24 h-28 md:h-32 bg-accent rounded-xl overflow-hidden shrink-0 group">
                  <img src="/assets/product-coat-CbX9j69x.jpg" alt="Atelier Wool Coat" className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1 md:mb-1.5 transition-colors group-hover:text-foreground">Outerwear</p>
                    <h3 className="font-display text-lg md:text-xl transition-colors">Atelier Wool Coat</h3>
                    <p className="text-xs md:text-sm text-foreground/70 mt-1">Midnight Blue / Size M</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 border border-border rounded-full px-3 py-1 md:py-1.5 w-max transition-colors hover:border-foreground/50">
                    <button className="text-foreground/50 hover:text-foreground transition-transform active:scale-90"><Minus size={14} /></button>
                    <span className="text-xs md:text-sm font-medium w-3 text-center">1</span>
                    <button className="text-foreground/50 hover:text-foreground transition-transform active:scale-90"><Plus size={14} /></button>
                  </div>
                </div>
              </div>
              <div className="text-right flex flex-col justify-between h-28 md:h-32">
                <p className="text-sm font-medium">$1,480</p>
                <button className="text-[10px] md:text-xs uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground underline underline-offset-4 transition-all duration-300 active:scale-95">Remove</button>
              </div>
            </div>
          </div>

          {/* Item 2 */}
          <div className="border-t border-b border-border py-8 animate-slide-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <div className="flex justify-between items-start">
              <div className="flex gap-4 md:gap-6">
                <div className="w-20 md:w-24 h-28 md:h-32 bg-accent rounded-xl overflow-hidden shrink-0 group">
                  <img src="/assets/product-bag-v0QxxaPH.jpg" alt="Luna Calfskin Tote" className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-105" />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1 md:mb-1.5 transition-colors group-hover:text-foreground">Leather Goods</p>
                    <h3 className="font-display text-lg md:text-xl transition-colors">Luna Calfskin Tote</h3>
                    <p className="text-xs md:text-sm text-foreground/70 mt-1">Cognac / One Size</p>
                  </div>
                  <div className="flex items-center gap-4 mt-4 border border-border rounded-full px-3 py-1 md:py-1.5 w-max transition-colors hover:border-foreground/50">
                    <button className="text-foreground/50 hover:text-foreground transition-transform active:scale-90"><Minus size={14} /></button>
                    <span className="text-xs md:text-sm font-medium w-3 text-center">1</span>
                    <button className="text-foreground/50 hover:text-foreground transition-transform active:scale-90"><Plus size={14} /></button>
                  </div>
                </div>
              </div>
              <div className="text-right flex flex-col justify-between h-28 md:h-32">
                <p className="text-sm font-medium">$1,190</p>
                <button className="text-[10px] md:text-xs uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground underline underline-offset-4 transition-all duration-300 active:scale-95">Remove</button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-surface rounded-[1.5rem] md:rounded-[24px] p-6 md:p-8 border border-border sticky top-32 shadow-[0_8px_30px_rgb(0,0,0,0.04)] animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            <h3 className="font-display text-2xl mb-6">Order Summary</h3>
            <div className="space-y-4 mb-8 text-sm">
              <div className="flex justify-between">
                <span className="text-foreground/70">Subtotal</span>
                <span>$2,670</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Shipping</span>
                <span>Complimentary</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Taxes</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t border-border pt-4 flex justify-between font-medium text-base">
                <span>Total</span>
                <span>$2,670</span>
              </div>
            </div>
            
            <button className="w-full relative overflow-hidden bg-foreground text-background py-4 md:py-4.5 rounded-full text-[10px] md:text-xs uppercase tracking-[0.22em] transition-transform duration-300 active:scale-[0.98] group/btn">
              <span className="relative z-10 flex items-center justify-center gap-3 transition-transform duration-300 group-hover/btn:scale-105">
                Proceed to Checkout
                <ArrowRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </span>
              <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-full"></div>
            </button>

            <p className="mt-6 text-center text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Complimentary shipping & returns
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
