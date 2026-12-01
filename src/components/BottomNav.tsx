import React, { useState } from 'react';
import { AppMode, EcosystemView, PrepView } from '../types';
import { VectorDrawIcon } from './common/VectorDrawIcon';

interface BottomNavProps {
  mode: AppMode;
  ecosystemView: EcosystemView;
  onSelectEcosystemView: (view: EcosystemView) => void;
  prepView: PrepView;
  onSelectPrepView: (view: PrepView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  mode,
  ecosystemView,
  onSelectEcosystemView,
  onSelectPrepView,
}) => {
  const [animTrigger, setAnimTrigger] = useState(0);

  const handleTap = (action: () => void) => {
    setAnimTrigger(prev => prev + 1);
    action();
  };

  const isHomeActive = mode === 'ecosystem' && (ecosystemView === 'home' || ecosystemView === 'landing');
  const isExploreActive =
    mode === 'ecosystem' &&
    (ecosystemView.startsWith('discover') ||
      ecosystemView === 'project-detail' ||
      ecosystemView === 'company-profile' ||
      ecosystemView === 'opportunity-detail' ||
      ecosystemView === 'collab');
  const isSquadActive = mode === 'ecosystem' && ecosystemView === 'squads-progress';
  const isLearnActive = mode === 'prep';

  const tabClass = (active: boolean) =>
    `flex flex-col items-center justify-center px-3.5 py-1 rounded-xl transition-all duration-200 cursor-pointer ${
      active
        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 -translate-y-1 shadow-md font-bold'
        : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
    }`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-2 pb-safe bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-200 dark:border-zinc-800 shadow-md">
      <button onClick={() => handleTap(() => onSelectEcosystemView('home'))} className={tabClass(isHomeActive)}>
        <VectorDrawIcon
          name="home"
          size="xs"
          badge={false}
          active={isHomeActive}
          triggerKey={`bottom-home-${animTrigger}`}
          className="mb-0.5"
        />
        <span className="text-[11px] font-semibold">Home</span>
      </button>

      <button onClick={() => handleTap(() => onSelectEcosystemView('discover-projects'))} className={tabClass(isExploreActive)}>
        <VectorDrawIcon
          name="discover"
          size="xs"
          badge={false}
          active={isExploreActive}
          triggerKey={`bottom-explore-${animTrigger}`}
          className="mb-0.5"
        />
        <span className="text-[11px] font-semibold">Explore</span>
      </button>

      <button onClick={() => handleTap(() => onSelectEcosystemView('squads-progress'))} className={tabClass(isSquadActive)}>
        <VectorDrawIcon
          name="target"
          size="xs"
          badge={false}
          active={isSquadActive}
          triggerKey={`bottom-squad-${animTrigger}`}
          className="mb-0.5"
        />
        <span className="text-[11px] font-semibold">Squad</span>
      </button>

      <button onClick={() => handleTap(() => onSelectPrepView('hub'))} className={tabClass(isLearnActive)}>
        <VectorDrawIcon
          name="library"
          size="xs"
          badge={false}
          active={isLearnActive}
          triggerKey={`bottom-learn-${animTrigger}`}
          className="mb-0.5"
        />
        <span className="text-[11px] font-semibold">Learn</span>
      </button>
    </nav>
  );
};
