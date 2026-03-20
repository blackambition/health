import { Search, Sparkles, Clock, Lightbulb, ChevronRight } from 'lucide-react';

export default function LearnView() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="font-headline text-3xl font-extrabold text-on-background tracking-tight mb-2">Education Hub</h2>
        <p className="text-on-surface-variant text-sm leading-relaxed">Expert-backed insights for your daily wellness and body confidence.</p>
      </section>

      <div>
        <div className="relative flex items-center bg-surface-container-highest rounded-xl px-4 py-3.5 focus-within:bg-primary-fixed transition-colors">
          <Search className="text-outline mr-3" size={20} />
          <input 
            type="text" 
            placeholder="Search topics or articles..." 
            className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline text-sm outline-none"
          />
        </div>
      </div>

      <section>
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-headline text-xl font-bold">Recommended</h3>
          <span className="text-primary text-xs font-bold uppercase tracking-widest">View All</span>
        </div>
        <div className="grid grid-cols-6 gap-4">
          <div className="col-span-4 h-48 bg-primary rounded-[2rem] p-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-container"></div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <span className="bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider">New Content</span>
              <h4 className="text-white font-headline text-xl font-bold leading-tight">Mastering Your Morning Routine</h4>
            </div>
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary-fixed opacity-20 rounded-full blur-2xl"></div>
          </div>
          <div className="col-span-2 h-48 bg-secondary-fixed rounded-[2rem] p-4 flex flex-col justify-center items-center text-center">
            <Sparkles className="text-on-secondary-fixed-variant mb-2" size={32} />
            <span className="text-[10px] font-bold text-on-secondary-fixed-variant uppercase tracking-tighter">Daily Tip</span>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h3 className="font-headline text-lg font-bold">Cleaning Methods</h3>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-6 px-6">
          <div className="min-w-[240px] bg-surface-container-low rounded-[1.5rem] overflow-hidden group">
            <div className="h-32 bg-surface-variant relative">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=400&h=300" alt="Cleaning Methods" className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <h4 className="font-bold text-on-surface leading-tight mb-2">The Gentle Guide to External Care</h4>
              <div className="flex items-center text-[10px] text-outline font-bold uppercase tracking-widest">
                <Clock size={12} className="mr-1" /> 4 min read
              </div>
            </div>
          </div>
          <div className="min-w-[240px] bg-surface-container-low rounded-[1.5rem] overflow-hidden group">
            <div className="h-32 bg-surface-variant relative">
              <img src="https://images.unsplash.com/photo-1615397323754-06d2011b0266?auto=format&fit=crop&q=80&w=400&h=300" alt="PH Balance" className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <h4 className="font-bold text-on-surface leading-tight mb-2">Understanding Your pH Balance</h4>
              <div className="flex items-center text-[10px] text-outline font-bold uppercase tracking-widest">
                <Clock size={12} className="mr-1" /> 6 min read
              </div>
            </div>
          </div>
        </div>
      </section>

      <div>
        <div className="bg-secondary-container rounded-[2rem] p-6 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="text-on-secondary-container" size={20} />
              <span className="text-xs font-bold uppercase tracking-wider text-on-secondary-container">Pro Tip</span>
            </div>
            <p className="text-on-secondary-container font-medium leading-relaxed">
              Avoid scented products during your routine maintenance to preserve your body's natural microbiome.
            </p>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-xl"></div>
        </div>
      </div>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h3 className="font-headline text-lg font-bold">Routine Maintenance</h3>
        </div>
        <div className="space-y-4">
          <div className="bg-surface-container rounded-2xl p-4 flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl bg-surface-variant flex-shrink-0 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=200&h=200" alt="Yoga" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-bold text-on-surface mb-1">Weekly Wellness Rituals</h4>
              <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">Simple habits to keep you feeling fresh and energized throughout your cycle.</p>
            </div>
          </div>
          <div className="bg-surface-container rounded-2xl p-4 flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl bg-surface-variant flex-shrink-0 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=200&h=200" alt="Skin care" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-bold text-on-surface mb-1">Fabric Choices & Skin Health</h4>
              <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">Why breathable materials like cotton are your best friend.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-1 h-6 bg-primary rounded-full"></div>
          <h3 className="font-headline text-lg font-bold">Myths vs. Facts</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low p-5 rounded-[1.5rem]">
            <span className="text-error font-bold text-[10px] uppercase tracking-widest mb-2 block">Myth</span>
            <h4 className="font-bold text-sm leading-tight mb-3">Strong fragrances are necessary for hygiene.</h4>
            <button className="text-primary text-[10px] font-black uppercase flex items-center gap-1">
              Read why <ChevronRight size={12} />
            </button>
          </div>
          <div className="bg-surface-container-low p-5 rounded-[1.5rem]">
            <span className="text-primary font-bold text-[10px] uppercase tracking-widest mb-2 block">Fact</span>
            <h4 className="font-bold text-sm leading-tight mb-3">Your body is naturally self-cleaning internally.</h4>
            <button className="text-primary text-[10px] font-black uppercase flex items-center gap-1">
              Science <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
