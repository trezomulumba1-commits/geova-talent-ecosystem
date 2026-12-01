import React from 'react';
import {
  Student,
  Project,
  CollabPost,
  Company,
  Opportunity,
  EcosystemView,
  ProjectSquad,
  LibraryResource,
} from '../../types';
import {
  Plus,
  ArrowRight,
  CheckCircle2,
  Circle,
  Users,
  BookOpen,
  Briefcase,
  FolderGit2,
  MessageSquare,
  Play,
  MapPin,
} from 'lucide-react';

interface HomeDashboardViewProps {
  currentUser: Student;
  projects: Project[];
  collabs: CollabPost[];
  students: Student[];
  companies?: Company[];
  opportunities?: Opportunity[];
  squads?: ProjectSquad[];
  resources?: LibraryResource[];
  readinessScore?: number;
  onNavigate: (view: EcosystemView | any) => void;
  onOpenProject: (projectId: string) => void;
  onOpenStudent: (studentId: string) => void;
  onOpenCompany?: (companyId: string) => void;
  onOpenOpportunity?: (opportunityId: string) => void;
  onConnectStudent: (student: Student) => void;
  onToggleCollabInterest: (collabId: string) => void;
  onStartArena?: () => void;
  onUpdateTaskStatus?: (squadId: string, taskId: string, status: 'todo' | 'in-progress' | 'completed') => void;
  onOpenCreateProject?: () => void;
}

export const HomeDashboardView: React.FC<HomeDashboardViewProps> = ({
  currentUser,
  projects,
  opportunities = [],
  squads = [],
  resources = [],
  onNavigate,
  onOpenProject,
  onOpenOpportunity,
  onStartArena,
  onUpdateTaskStatus,
  onOpenCreateProject,
}) => {
  const firstName = currentUser.name?.split(' ')[0] || 'there';

  // Real counts derived strictly from live database state
  const activeSquad = squads[0];
  const squadTasks = activeSquad?.tasks || [];
  const openTasksCount = squadTasks.filter(t => t.status !== 'completed').length;
  const completedGuidesCount = resources.filter(r => r.completed).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Simple Welcome Card */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
              Your Workspace
            </span>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
              Welcome, {firstName}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              Track what your team is building, add your real projects, and work through beginner study guides at your own pace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenCreateProject && (
              <button
                onClick={onOpenCreateProject}
                className="px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-bold rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            )}
            <button
              onClick={() => onNavigate('squads-progress')}
              className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              Open Squad
            </button>
          </div>
        </div>
      </div>

      {/* 3 Simple Live Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => onNavigate('squads-progress')}
          className="text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-2xl p-5 shadow-xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
            <span className="text-xs font-semibold">Team Tasks</span>
            <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {openTasksCount} {openTasksCount === 1 ? 'task left' : 'tasks left'}
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
            {activeSquad ? activeSquad.projectTitle : 'Create your first squad'} <ArrowRight className="w-3 h-3" />
          </p>
        </button>

        <button
          onClick={() => onNavigate('library')}
          className="text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-2xl p-5 shadow-xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
            <span className="text-xs font-semibold">Study Checklist</span>
            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {completedGuidesCount} / {resources.length} guides
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
            Continue learning <ArrowRight className="w-3 h-3" />
          </p>
        </button>

        <button
          onClick={() => onNavigate('discover-projects')}
          className="text-left bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-2xl p-5 shadow-xs transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 mb-2">
            <span className="text-xs font-semibold">Projects & Roles</span>
            <FolderGit2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
            {projects.length} projects
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1 group-hover:text-purple-600 dark:group-hover:text-purple-400">
            {opportunities.length} open opportunities <ArrowRight className="w-3 h-3" />
          </p>
        </button>
      </div>

      {/* Main 2-Column Minimalist Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live Team Squad Tasks (Real DB persistence) */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100">
                {activeSquad ? activeSquad.projectTitle : 'Your Tasks'}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Click any task to mark it done — saved directly to the database.
              </p>
            </div>
            <button
              onClick={() => onNavigate('squads-progress')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer shrink-0"
            >
              Manage all →
            </button>
          </div>

          {squadTasks.length === 0 ? (
            <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-dashed border-zinc-200 dark:border-zinc-700 text-center space-y-2">
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">No tasks yet</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Add your first development or study task in the Squad tab.
              </p>
              <button
                onClick={() => onNavigate('squads-progress')}
                className="mt-2 px-4 py-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-bold rounded-xl cursor-pointer"
              >
                Go to Squad
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {squadTasks.slice(0, 5).map(task => {
                const isDone = task.status === 'completed';
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => {
                      if (activeSquad && onUpdateTaskStatus) {
                        onUpdateTaskStatus(activeSquad.id, task.id, isDone ? 'todo' : 'completed');
                      }
                    }}
                    className="w-full text-left flex items-start gap-3 p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 transition-all cursor-pointer"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          isDone
                            ? 'line-through text-zinc-400 dark:text-zinc-500'
                            : 'text-zinc-900 dark:text-zinc-100'
                        }`}
                      >
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                        <span>{task.assignedTo}</span>
                        <span>•</span>
                        <span>{task.dueDate}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Quick Tools (Notes, Practice, Collab) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-xs space-y-3">
            <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100">
              Quick Actions
            </h2>

            <button
              onClick={() => onNavigate('community-forum')}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Team Notes & Q&A</p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Post blockers, ideas, or feedback</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400" />
            </button>

            <button
              onClick={() => (onStartArena ? onStartArena() : onNavigate('hub'))}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Practice Explaining Projects</p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Simple warmup interview questions</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400" />
            </button>

            <button
              onClick={() => onNavigate('collab')}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700/70 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <div className="text-left">
                  <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Find Collaborators</p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Team up with other students</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Recent Projects (Real DB rows) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100">
            Projects
          </h2>
          <button
            onClick={() => onNavigate('discover-projects')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
          >
            Browse all →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.slice(0, 3).map(project => (
            <div
              key={project.id}
              onClick={() => onOpenProject(project.id)}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="h-36 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {project.category} • {project.status}
                  </span>
                  <h3 className="font-display font-bold text-sm text-zinc-900 dark:text-zinc-100 line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {project.tagline}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Open Opportunities (if any) */}
      {opportunities.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100">
              Open Roles & Internships
            </h2>
            <button
              onClick={() => onNavigate('discover-opportunities')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              See all →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {opportunities.slice(0, 2).map(opp => (
              <div
                key={opp.id}
                onClick={() => onOpenOpportunity && onOpenOpportunity(opp.id)}
                className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 shadow-xs hover:border-indigo-500/40 transition-all cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={opp.companyLogo}
                    alt={opp.companyName}
                    className="w-11 h-11 rounded-xl object-cover shrink-0 bg-zinc-100 dark:bg-zinc-800"
                  />
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">
                      {opp.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 mt-0.5">
                      <span>{opp.companyName}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-0.5">
                        <MapPin className="w-3 h-3" /> {opp.location}
                      </span>
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 shrink-0">
                  <Briefcase className="w-3 h-3 inline mr-1" />
                  {opp.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
