import { Bell } from 'lucide-react';

export default function TopBar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#faf9f6]/80 backdrop-blur-md shadow-[0_12px_32px_rgba(26,28,26,0.05)]">
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-md mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container shadow-sm border border-white/20">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150" 
              alt="User profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-primary font-black italic font-headline text-xl tracking-tight">Serene Care</span>
        </div>
        <button className="w-10 h-10 flex items-center justify-center text-stone-500 hover:bg-stone-100/50 rounded-full transition-colors active:scale-95 duration-200">
          <Bell size={20} />
        </button>
      </div>
    </header>
  );
}
