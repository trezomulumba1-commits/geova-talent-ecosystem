import React, { useState, useEffect } from 'react';
import { AppMode, EcosystemView, PrepView, Student, UserRole } from '../types';
import { GeovaLogo } from './GeovaLogo';
import { VectorDrawIcon } from './common/VectorDrawIcon';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, Sun, Moon, User } from 'lucide-react';

interface HeaderProps {
  mode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  ecosystemView: EcosystemView;
  onSelectEcosystemView: (view: EcosystemView) => void;
  prepView: PrepView;
  onSelectPrepView: (view: PrepView) => void;
  currentUser: Student;
  onOpenSettings: () => void;
  onOpenEditProfile?: () => void;
  onOpenPortalLogin?: () => void;
  userRole: UserRole;
  onSelectUserRole?: (role: UserRole) => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  onSelectMode,
  ecosystemView,
  onSelectEcosystemView,
  prepView,
  onSelectPrepView,
  currentUser,
  onOpenSettings,
  onOpenEditProfile,
  userRole,
}) => {
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navAnimKey, setNavAnimKey] = useState(0);

  const handleNavClick = (action: () => void) => {
    setNavAnimKey(prev => prev + 1);
    action();
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const firstName = currentUser.name?.split(' ')[0] || 'Account';

  const isHomeActive = mode === 'ecosystem' && (ecosystemView === 'home' || ecosystemView === 'landing');
  const isExploreActive =
    mode === 'ecosystem' &&
    (ecosystemView.startsWith('discover') ||
      ecosystemView === 'project-detail' ||
      ecosystemView === 'company-profile' ||
      ecosystemView === 'opportunity-detail' ||
      ecosystemView === 'collab');
  const isSquadActive = mode === 'ecosystem' && ecosystemView === 'squads-progress';
  const isNotesActive = mode === 'ecosystem' && ecosystemView === 'community-forum';
  const isLearnActive = mode === 'prep';
  const isPortalActive = mode === 'ecosystem' && ecosystemView === 'teacher-company-portal';

  const navBtnClass = (active: boolean) =>
    `flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-medium text-sm transition-all cursor-pointer ${
      active
        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-bold shadow-xs'
        : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800'
    }`;

  const mobileBtnClass = (active: boolean) =>
    `p-2.5 rounded-xl text-sm text-left flex items-center gap-2 cursor-pointer ${
      active
        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-semibold'
        : 'bg-zinc-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200'
    }`;

  return (
    <header
      className={`sticky top-0 w-full z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-xs border-b border-zinc-200 dark:border-zinc-800'
          : 'bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Mobile menu + Logo + Portal badge */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 -ml-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            onClick={() =>
              userRole === 'student'
                ? onSelectEcosystemView('home')
                : onSelectEcosystemView('teacher-company-portal')
            }
            className="flex items-center gap-2.5 group cursor-pointer"
            title="GEOVA Home"
          >
            <GeovaLogo size="sm" isScrolled={isScrolled} className="group-hover:scale-105" />
            <span className="font-display font-bold text-base tracking-tight text-zinc-900 dark:text-white hidden sm:inline">
              GEOVA
            </span>
          </button>

          <span
            className={`hidden lg:inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
              userRole === 'student'
                ? 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800'
                : userRole === 'company'
                ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800'
            }`}
          >
            {userRole === 'student' ? 'Student' : userRole === 'company' ? 'Company' : 'Educator'}
          </span>
        </div>

        {/* Center: Clean Unified Navigation */}
        <nav className="hidden md:flex items-center gap-1.5">
          {userRole === 'student' && (
            <>
              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('home'))}
                className={navBtnClass(isHomeActive)}
              >
                <VectorDrawIcon name="dashboard" size="xs" active={isHomeActive} triggerKey={`nav-home-${navAnimKey}`} />
                <span>Home</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('discover-projects'))}
                className={navBtnClass(isExploreActive)}
              >
                <VectorDrawIcon name="discover" size="xs" active={isExploreActive} triggerKey={`nav-exp-${navAnimKey}`} />
                <span>Explore</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('squads-progress'))}
                className={navBtnClass(isSquadActive)}
              >
                <VectorDrawIcon name="target" size="xs" active={isSquadActive} triggerKey={`nav-sq-${navAnimKey}`} />
                <span>Squad</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('community-forum'))}
                className={navBtnClass(isNotesActive)}
              >
                <VectorDrawIcon name="chat" size="xs" active={isNotesActive} triggerKey={`nav-notes-${navAnimKey}`} />
                <span>Notes</span>
              </button>

              <button
                onClick={() => handleNavClick(() => { onSelectMode('prep'); onSelectPrepView('hub'); })}
                className={navBtnClass(isLearnActive)}
              >
                <VectorDrawIcon name="library" size="xs" active={isLearnActive} triggerKey={`nav-learn-${navAnimKey}`} />
                <span>Learn</span>
              </button>
            </>
          )}

          {userRole === 'teacher' && (
            <>
              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('teacher-company-portal'))}
                className={navBtnClass(isPortalActive)}
              >
                <VectorDrawIcon name="briefcase" size="xs" active={isPortalActive} triggerKey={`nav-tp-${navAnimKey}`} />
                <span>Educator Portal</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('discover-projects'))}
                className={navBtnClass(isExploreActive)}
              >
                <VectorDrawIcon name="discover" size="xs" active={isExploreActive} triggerKey={`nav-tproj-${navAnimKey}`} />
                <span>Student Projects</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('community-forum'))}
                className={navBtnClass(isNotesActive)}
              >
                <VectorDrawIcon name="chat" size="xs" active={isNotesActive} triggerKey={`nav-tnotes-${navAnimKey}`} />
                <span>Notes</span>
              </button>
            </>
          )}

          {userRole === 'company' && (
            <>
              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('teacher-company-portal'))}
                className={navBtnClass(isPortalActive)}
              >
                <VectorDrawIcon name="briefcase" size="xs" active={isPortalActive} triggerKey={`nav-cp-${navAnimKey}`} />
                <span>Partner Portal</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('discover-talent'))}
                className={navBtnClass(mode === 'ecosystem' && ecosystemView === 'discover-talent')}
              >
                <VectorDrawIcon name="profile" size="xs" active={ecosystemView === 'discover-talent'} triggerKey={`nav-ct-${navAnimKey}`} />
                <span>Students</span>
              </button>

              <button
                onClick={() => handleNavClick(() => onSelectEcosystemView('discover-projects'))}
                className={navBtnClass(mode === 'ecosystem' && ecosystemView === 'discover-projects')}
              >
                <VectorDrawIcon name="discover" size="xs" active={ecosystemView === 'discover-projects'} triggerKey={`nav-cproj-${navAnimKey}`} />
                <span>Projects</span>
              </button>
            </>
          )}
        </nav>

        {/* Right Actions Cluster */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={toggleTheme}
            className="p-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 rounded-full transition-all cursor-pointer flex items-center justify-center"
            title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Light and Dark Mode"
          >
            {isDark ? <Sun className="w-4 h-4 text-zinc-100" /> : <Moon className="w-4 h-4 text-zinc-900" />}
          </button>

          <button
            onClick={onOpenSettings}
            className="p-2 text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer"
            title="Account & Settings"
          >
            <VectorDrawIcon name="settings" size="xs" />
          </button>

          <div className="flex items-center gap-1.5 ml-0.5">
            <button
              onClick={() => onSelectEcosystemView('student-profile')}
              className="w-8 h-8 rounded-full overflow-hidden border border-zinc-300 dark:border-zinc-700 hover:ring-2 hover:ring-indigo-500/40 transition-all cursor-pointer"
              title={`${currentUser.name} — View Profile`}
            >
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            </button>
            {onOpenEditProfile && (
              <button
                onClick={onOpenEditProfile}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 rounded-full text-xs font-semibold transition-all cursor-pointer"
                title="Edit your profile"
              >
                <User className="w-3 h-3" />
                <span className="max-w-[90px] truncate">{firstName}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 px-4 pt-2 pb-4 space-y-3 animate-in slide-in-from-top duration-200 shadow-md">
          <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-between border border-zinc-200 dark:border-zinc-700">
            <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Portal</span>
            <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
              {userRole === 'student' ? 'Student' : userRole === 'teacher' ? 'Educator' : 'Company Partner'}
            </span>
          </div>

          {userRole === 'student' && (
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { onSelectEcosystemView('home'); setMobileMenuOpen(false); }} className={mobileBtnClass(isHomeActive)}>
                <VectorDrawIcon name="dashboard" size="xs" active={isHomeActive} /> Home
              </button>
              <button onClick={() => { onSelectEcosystemView('discover-projects'); setMobileMenuOpen(false); }} className={mobileBtnClass(isExploreActive)}>
                <VectorDrawIcon name="discover" size="xs" active={isExploreActive} /> Explore
              </button>
              <button onClick={() => { onSelectEcosystemView('squads-progress'); setMobileMenuOpen(false); }} className={mobileBtnClass(isSquadActive)}>
                <VectorDrawIcon name="target" size="xs" active={isSquadActive} /> Squad
              </button>
              <button onClick={() => { onSelectEcosystemView('community-forum'); setMobileMenuOpen(false); }} className={mobileBtnClass(isNotesActive)}>
                <VectorDrawIcon name="chat" size="xs" active={isNotesActive} /> Notes
              </button>
              <button onClick={() => { onSelectMode('prep'); onSelectPrepView('hub'); setMobileMenuOpen(false); }} className={mobileBtnClass(isLearnActive)}>
                <VectorDrawIcon name="library" size="xs" active={isLearnActive} /> Learn
              </button>
              <button onClick={() => { onSelectEcosystemView('student-profile'); setMobileMenuOpen(false); }} className={mobileBtnClass(ecosystemView === 'student-profile')}>
                <VectorDrawIcon name="profile" size="xs" active={ecosystemView === 'student-profile'} /> {firstName}
              </button>
            </div>
          )}

          {userRole === 'teacher' && (
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { onSelectEcosystemView('teacher-company-portal'); setMobileMenuOpen(false); }} className={`${mobileBtnClass(isPortalActive)} col-span-2`}>
                <VectorDrawIcon name="briefcase" size="xs" active={isPortalActive} /> Educator Portal
              </button>
              <button onClick={() => { onSelectEcosystemView('discover-projects'); setMobileMenuOpen(false); }} className={mobileBtnClass(isExploreActive)}>
                <VectorDrawIcon name="discover" size="xs" active={isExploreActive} /> Projects
              </button>
              <button onClick={() => { onSelectEcosystemView('community-forum'); setMobileMenuOpen(false); }} className={mobileBtnClass(isNotesActive)}>
                <VectorDrawIcon name="chat" size="xs" active={isNotesActive} /> Notes
              </button>
            </div>
          )}

          {userRole === 'company' && (
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => { onSelectEcosystemView('teacher-company-portal'); setMobileMenuOpen(false); }} className={`${mobileBtnClass(isPortalActive)} col-span-2`}>
                <VectorDrawIcon name="briefcase" size="xs" active={isPortalActive} /> Partner Portal
              </button>
              <button onClick={() => { onSelectEcosystemView('discover-talent'); setMobileMenuOpen(false); }} className={mobileBtnClass(ecosystemView === 'discover-talent')}>
                <VectorDrawIcon name="profile" size="xs" active={ecosystemView === 'discover-talent'} /> Students
              </button>
              <button onClick={() => { onSelectEcosystemView('discover-projects'); setMobileMenuOpen(false); }} className={mobileBtnClass(ecosystemView === 'discover-projects')}>
                <VectorDrawIcon name="discover" size="xs" active={ecosystemView === 'discover-projects'} /> Projects
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
