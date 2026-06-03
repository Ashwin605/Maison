import Link from 'next/link';

export default function AuthPage() {
  return (
    <div className="min-h-[calc(100dvh-6rem)] md:min-h-[80vh] flex flex-col md:flex-row">
      {/* Image Side - Now visible on mobile with a parallax feel */}
      <div className="w-full h-[40vh] md:h-auto md:w-1/2 relative bg-surface overflow-hidden shrink-0 group">
        <img 
          src="/assets/hero-2-CWftv9TW.jpg" 
          alt="Maison Atelier" 
          className="absolute inset-0 size-full object-cover transition-transform duration-[2.5s] ease-out group-hover:scale-105 animate-fade-in"
          style={{ animationDuration: '1.5s' }}
        />
        <div className="absolute inset-0 bg-black/20 mix-blend-multiply transition-opacity duration-1000 group-hover:opacity-80"></div>
        <div className="absolute bottom-12 left-8 md:left-12 text-background animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
          <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] opacity-80 mb-3 md:mb-4">Membership</p>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl max-w-[280px] md:max-w-md leading-[1.1]">Join the inner circle of Maison.</h2>
        </div>
      </div>

      {/* Form Side - overlapping card on mobile */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-background z-10 relative -mt-8 md:mt-0 rounded-t-[2.5rem] md:rounded-none shadow-[0_-10px_40px_rgba(0,0,0,0.08)] md:shadow-none animate-slide-up" style={{ animationDuration: '0.8s' }}>
        <div className="w-full max-w-md">
          <div className="mb-10 md:mb-12 animate-slide-up" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            <h1 className="font-display text-4xl mb-4">Welcome back</h1>
            <p className="text-foreground/70 text-sm leading-relaxed">Sign in to access your wishlist, order history, and exclusive private clienteling services.</p>
          </div>

          <form className="space-y-8 animate-slide-up" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <div className="space-y-2 relative group">
              <label htmlFor="email" className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground block transition-colors group-focus-within:text-foreground">
                Email Address
              </label>
              <div className="relative">
                <input 
                  id="email"
                  type="email" 
                  className="w-full border-b border-border/60 bg-transparent py-3 text-base placeholder:text-muted-foreground/50 focus:outline-none transition-colors"
                  placeholder="Enter your email"
                  required
                />
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-foreground transition-all duration-500 ease-out group-focus-within:w-full"></div>
              </div>
            </div>
            
            <div className="space-y-2 relative group">
              <div className="flex justify-between items-baseline">
                <label htmlFor="password" className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground block transition-colors group-focus-within:text-foreground">
                  Password
                </label>
                <Link href="#" className="text-[10px] uppercase tracking-[0.1em] text-foreground/60 hover:text-foreground transition-colors">
                  Forgot?
                </Link>
              </div>
              <div className="relative">
                <input 
                  id="password"
                  type="password" 
                  className="w-full border-b border-border/60 bg-transparent py-3 text-base placeholder:text-muted-foreground/50 focus:outline-none transition-colors"
                  placeholder="Enter your password"
                  required
                />
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-foreground transition-all duration-500 ease-out group-focus-within:w-full"></div>
              </div>
            </div>

            <button className="w-full relative overflow-hidden bg-foreground text-background py-4 text-xs uppercase tracking-[0.2em] mt-10 transition-transform duration-300 active:scale-[0.98] group/btn">
              <span className="relative z-10 transition-transform duration-300 inline-block group-hover/btn:scale-105">Sign In</span>
              <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-full"></div>
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-border/60 text-center animate-slide-up" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
            <p className="text-sm text-foreground/70 mb-5">Don't have an account?</p>
            <button className="w-full border border-foreground text-foreground py-4 text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:bg-foreground hover:text-background active:scale-[0.98]">
              Create an Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
