import { Search, Flower2, Bath, Leaf, Droplet, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function RemediesView() {
  return (
    <div className="space-y-10">
      <section className="mt-4">
        <h2 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight leading-tight mb-2">Natural Relief</h2>
        <p className="text-on-surface-variant font-body mb-6">Empathetic, evidence-based home care for your intimate wellness.</p>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="text-outline" size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Search remedies..." 
            className="w-full bg-surface-container-highest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline focus:ring-2 focus:ring-primary/20 transition-all outline-none"
          />
        </div>
      </section>

      <section>
        <div className="relative overflow-hidden bg-secondary-container rounded-[2rem] p-6 shadow-sm">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold tracking-widest uppercase text-on-secondary-container mb-4">Daily Wisdom</span>
              <h3 className="font-headline text-2xl font-bold text-on-secondary-container leading-snug mb-2">The Power of Cotton</h3>
              <p className="text-on-secondary-container/80 text-sm leading-relaxed mb-4">
                Switching to 100% breathable cotton is often the first medical recommendation for persistent irritation.
              </p>
            </div>
            <button className="w-fit px-6 py-2.5 bg-primary text-on-primary rounded-full text-sm font-semibold shadow-lg active:scale-95 transition-transform mt-4">
              Read Protocol
            </button>
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Flower2 size={80} />
          </div>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-end mb-6">
          <h3 className="font-headline text-xl font-bold text-on-surface">Categories</h3>
          <span className="text-sm font-semibold text-primary">View All</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 bg-surface-container-low p-5 rounded-[1.5rem] flex items-center justify-between group">
            <div className="flex flex-col">
              <Bath className="text-primary mb-3" size={32} />
              <h4 className="font-headline font-bold text-lg text-on-surface">Soothing Baths</h4>
              <p className="text-xs text-on-surface-variant">Colloidal oatmeal & sits solutions</p>
            </div>
            <div className="w-20 h-20 bg-white rounded-2xl overflow-hidden shadow-sm">
              <img src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=200&h=200" alt="Oatmeal Bath" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-[1.5rem] flex flex-col justify-between">
            <Leaf className="text-secondary" size={24} />
            <div>
              <h4 className="font-headline font-bold text-base text-on-surface mt-4">ACV Rinses</h4>
              <p className="text-[11px] text-on-surface-variant leading-tight mt-1">Dilution guides & medical caveats</p>
            </div>
          </div>

          <div className="bg-surface-container-low p-5 rounded-[1.5rem] flex flex-col justify-between">
            <Droplet className="text-tertiary" size={24} />
            <div>
              <h4 className="font-headline font-bold text-base text-on-surface mt-4">Hydration</h4>
              <p className="text-[11px] text-on-surface-variant leading-tight mt-1">Alkaline diets & ph balance</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h3 className="font-headline text-xl font-bold text-on-surface mb-6">Recent Protocols</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-surface-container-lowest rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
            <div className="w-12 h-12 flex-shrink-0 bg-primary-fixed rounded-xl flex items-center justify-center">
              <CheckCircle2 className="text-primary" size={24} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h4 className="font-semibold text-on-surface">Managing Itch with Ice</h4>
                <span className="text-[10px] bg-surface-container px-2 py-0.5 rounded text-outline font-bold">5 MIN READ</span>
              </div>
              <p className="text-sm text-on-surface-variant mt-1">Safe ways to use cold compresses for immediate relief.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-surface-container-lowest rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
            <div className="w-12 h-12 flex-shrink-0 bg-secondary-fixed rounded-xl flex items-center justify-center">
              <AlertTriangle className="text-secondary" size={24} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h4 className="font-semibold text-on-surface">Home Remedies to Avoid</h4>
                <span className="text-[10px] bg-surface-container px-2 py-0.5 rounded text-outline font-bold">8 MIN READ</span>
              </div>
              <p className="text-sm text-on-surface-variant mt-1">A guide to myths that can worsen irritation.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
