import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import HomeView from './views/HomeView';
import RoutineView from './views/RoutineView';
import LearnView from './views/LearnView';
import ConsultView from './views/ConsultView';
import RemediesView from './views/RemediesView';

export type Tab = 'home' | 'learn' | 'routine' | 'consult' | 'remedies';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const renderView = () => {
    switch (activeTab) {
      case 'home': return <HomeView />;
      case 'learn': return <LearnView />;
      case 'routine': return <RoutineView />;
      case 'consult': return <ConsultView />;
      case 'remedies': return <RemediesView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen pb-32 bg-surface text-on-surface">
      <TopBar />
      
      <main className="max-w-md mx-auto px-6 pt-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} />
    </div>
  );
}
