import { Lightbulb, ArrowRight, Sparkles, Activity, Droplet, Pill, Calendar, CheckCircle2, ChevronRight, Plus } from 'lucide-react';

export default function HomeView() {
  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <p className="text-primary font-bold tracking-wider text-sm font-label uppercase">Welcome back, Elena</p>
        <h1 className="text-4xl font-extrabold text-on-surface tracking-tight leading-tight">
          Your daily <br/><span className="text-primary">equilibrium.</span>
        </h1>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2 bg-secondary-container p-6 rounded-3xl relative overflow-hidden shadow-sm group">
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2 text-on-secondary-container">
              <Lightbulb size={16} />
              <span className="font-bold text-xs font-label uppercase">Daily Hygiene Tip</span>
            </div>
            <p className="text-on-secondary-container text-xl font-headline font-bold leading-snug">
              Cotton-rich fabrics allow your skin to breathe, maintaining natural balance throughout the day.
            </p>
            <button className="text-xs font-bold font-label flex items-center gap-1 group-hover:gap-2 transition-all text-on-secondary-container/80">
              Learn why <ArrowRight size={16} />
            </button>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        </div>

        <div className="bg-primary p-5 rounded-3xl flex flex-col justify-between aspect-square shadow-sm text-on-primary">
          <Sparkles size={32} />
          <div>
            <h3 className="font-headline font-bold text-lg">Routine</h3>
            <p className="text-on-primary/70 text-sm">3 steps completed today</p>
          </div>
        </div>

        <div className="bg-surface-container-high p-5 rounded-3xl flex flex-col justify-between aspect-square shadow-sm">
          <div className="flex justify-between items-start">
            <Activity size={32} className="text-primary" />
            <span className="bg-primary/10 text-primary text-[10px] px-2 py-1 rounded-full font-bold">STABLE</span>
          </div>
          <div>
            <h3 className="font-headline font-bold text-lg text-on-surface">Vitals</h3>
            <p className="text-on-surface-variant text-sm">Last check: 2h ago</p>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-bold font-headline tracking-tight">Reminders</h2>
          <button className="text-primary font-bold text-sm font-label">See calendar</button>
        </div>
        
        <div className="space-y-3">
          <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer">
            <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center shadow-sm">
              <Droplet className="text-secondary" size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">Hydration Goal</h4>
              <p className="text-sm text-on-surface-variant">Next: 12:30 PM</p>
            </div>
            <ChevronRight className="text-stone-400" size={20} />
          </div>

          <div className="bg-surface p-4 rounded-2xl flex items-center gap-4 border-2 border-primary/5 hover:bg-surface-container-low transition-colors cursor-pointer">
            <div className="w-12 h-12 bg-primary-fixed rounded-xl flex items-center justify-center shadow-sm">
              <Pill className="text-primary" size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">Vitamin Cycle</h4>
              <p className="text-sm text-on-surface-variant">Scheduled for tonight</p>
            </div>
            <ChevronRight className="text-stone-400" size={20} />
          </div>

          <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-4 hover:bg-surface-container-high transition-colors cursor-pointer opacity-70">
            <div className="w-12 h-12 bg-surface-container-lowest rounded-xl flex items-center justify-center shadow-sm">
              <Calendar className="text-stone-400" size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">Dermatology Sync</h4>
              <p className="text-sm text-on-surface-variant">Completed 08:00 AM</p>
            </div>
            <CheckCircle2 className="text-primary" size={24} />
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-primary to-primary-container p-8 rounded-[2.5rem] shadow-xl text-center space-y-4">
        <h3 className="text-2xl font-bold font-headline text-on-primary">Personalize your care</h3>
        <p className="text-on-primary-container text-sm leading-relaxed px-4">
          Complete your health profile to unlock tailored recommendations and routine optimizations.
        </p>
        <button className="bg-secondary-fixed text-on-secondary-fixed px-8 py-3.5 rounded-full font-bold font-label text-sm shadow-lg active:scale-95 transition-transform">
          Start Assessment
        </button>
      </section>

      <button className="fixed bottom-28 right-6 w-14 h-14 bg-primary rounded-2xl shadow-xl flex items-center justify-center text-white active:scale-95 transition-transform z-40">
        <Plus size={24} />
      </button>
    </div>
  );
}
