import { Check, Droplet, Pill, SprayCan, Leaf, Brain, Moon, Lightbulb } from 'lucide-react';

export default function RoutineView() {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-sm font-medium text-primary uppercase tracking-widest opacity-80">Today's Routine</p>
          <h2 className="text-3xl font-bold tracking-tight text-on-background">Your Sanctuary</h2>
        </div>
        
        <div className="flex gap-3 overflow-x-auto hide-scrollbar py-2">
          {['Mon', 'Tue'].map((day) => (
            <div key={day} className="flex-shrink-0 w-12 h-20 rounded-2xl bg-surface-container flex flex-col items-center justify-center space-y-2">
              <span className="text-[10px] font-bold opacity-50 uppercase">{day}</span>
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <Check size={14} className="text-white" strokeWidth={3} />
              </div>
            </div>
          ))}
          
          <div className="flex-shrink-0 w-14 h-24 rounded-3xl bg-primary text-on-primary flex flex-col items-center justify-center space-y-2 -mt-2 shadow-lg shadow-primary/20">
            <span className="text-[10px] font-bold opacity-80 uppercase">Wed</span>
            <span className="text-lg font-bold">12</span>
            <div className="w-1.5 h-1.5 rounded-full bg-on-primary"></div>
          </div>

          {[13, 14, 15].map((date, i) => (
            <div key={date} className="flex-shrink-0 w-12 h-20 rounded-2xl bg-surface-container-low flex flex-col items-center justify-center space-y-2">
              <span className="text-[10px] font-bold opacity-50 uppercase">{['Thu', 'Fri', 'Sat'][i]}</span>
              <span className="text-xs font-bold">{date}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <div className="col-span-2 bg-surface-container rounded-3xl p-6 flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-lg font-bold">Daily Completion</h3>
            <p className="text-sm opacity-60">3 of 5 tasks finished</p>
          </div>
          <div className="relative w-16 h-16">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-primary-fixed" />
              <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="175.9" strokeDashoffset="70.36" strokeLinecap="round" className="text-primary" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-bold">60%</span>
            </div>
          </div>
        </div>

        <div className="bg-secondary-fixed p-5 rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-white/50 flex items-center justify-center">
            <Droplet className="text-secondary" size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase opacity-60">Hydration</p>
            <p className="text-xl font-bold text-on-secondary-fixed">1.2L <span className="text-sm font-normal opacity-60">/ 2L</span></p>
          </div>
        </div>

        <div className="bg-primary-fixed p-5 rounded-3xl space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-white/50 flex items-center justify-center">
            <Pill className="text-primary" size={20} />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase opacity-60">Vitamins</p>
            <p className="text-xl font-bold text-on-primary-fixed">Done</p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h3 className="text-xl font-bold">Today's Habits</h3>
          <button className="text-primary text-sm font-bold">Edit</button>
        </div>
        
        <div className="space-y-3">
          <div className="bg-surface-container-low p-4 rounded-2xl flex items-center justify-between group active:scale-95 transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <SprayCan className="text-primary" size={20} />
              </div>
              <div>
                <p className="font-bold text-on-background line-through opacity-40">Morning Wash</p>
                <p className="text-xs opacity-40">Completed at 8:15 AM</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-lg bg-primary flex items-center justify-center">
              <Check className="text-white" size={14} strokeWidth={3} />
            </div>
          </div>

          <div className="bg-surface-container-lowest shadow-sm p-4 rounded-2xl flex items-center justify-between group active:scale-95 transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-secondary-fixed/50 flex items-center justify-center">
                <Leaf className="text-secondary" size={20} />
              </div>
              <div>
                <p className="font-bold text-on-background">Product Change</p>
                <p className="text-xs opacity-60 italic">Due in 15 mins</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-lg border-2 border-outline-variant"></div>
          </div>

          <div className="bg-surface-container-lowest shadow-sm p-4 rounded-2xl flex items-center justify-between group active:scale-95 transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed/50 flex items-center justify-center">
                <Brain className="text-primary" size={20} />
              </div>
              <div>
                <p className="font-bold text-on-background">Mood Check-in</p>
                <p className="text-xs opacity-60">Log your afternoon feelings</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-lg border-2 border-outline-variant"></div>
          </div>

          <div className="bg-surface-container-lowest shadow-sm p-4 rounded-2xl flex items-center justify-between group active:scale-95 transition-transform">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-stone-100 flex items-center justify-center">
                <Moon className="text-stone-500" size={20} />
              </div>
              <div>
                <p className="font-bold text-on-background">Sleep Journal</p>
                <p className="text-xs opacity-60">Wind down at 10:00 PM</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-lg border-2 border-outline-variant"></div>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="bg-secondary-container rounded-[2rem] p-6 text-on-secondary-container relative overflow-hidden">
          <div className="relative z-10 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md">
              <Lightbulb size={14} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Expert Tip</span>
            </div>
            <h4 className="text-xl font-bold leading-tight">pH balance is the foundation of comfort.</h4>
            <p className="text-sm opacity-90 leading-relaxed">
              Consider switching to cotton-based products during your mid-cycle for maximum breathability and skin health.
            </p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </div>
      </section>
    </div>
  );
}
