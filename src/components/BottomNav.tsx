import { Home, BookOpen, CalendarDays, MessageCircle, HeartPulse } from 'lucide-react';
import { Tab } from '../App';

interface BottomNavProps {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}

export default function BottomNav({ activeTab, onChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'learn', icon: BookOpen, label: 'Learn' },
    { id: 'routine', icon: CalendarDays, label: 'Routine' },
    { id: 'consult', icon: MessageCircle, label: 'Consult' },
    { id: 'remedies', icon: HeartPulse, label: 'Remedies' },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#faf9f6]/80 backdrop-blur-md rounded-t-[2rem] shadow-[0_-8px_24px_rgba(26,28,26,0.03)]">
      <div className="flex justify-around items-center px-4 pb-6 pt-3 w-full max-w-md mx-auto">
        {tabs.map(({ id, icon: Icon, label }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id as Tab)}
              className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-2xl transition-all duration-300 ease-out active:scale-90 ${
                isActive 
                  ? 'bg-[#2d7d7d]/10 text-primary' 
                  : 'text-stone-400 hover:text-primary'
              }`}
            >
              <Icon size={24} className="mb-1" strokeWidth={isActive ? 2.5 : 2} />
              <span className="font-label text-[11px] font-medium tracking-wide">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
