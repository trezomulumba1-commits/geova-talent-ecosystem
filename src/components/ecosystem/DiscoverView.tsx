import React, { useState } from 'react';
import { Student, Project, Company, Opportunity, EcosystemView } from '../../types';
import { GeovaLogo } from '../GeovaLogo';
import { 
  Search, 
  Filter, 
  CheckCircle2, 
  Users, 
  Briefcase, 
  Building2, 
  Code2, 
  ExternalLink,
  MapPin,
  Clock,
  DollarSign,
  Plus
} from 'lucide-react';

interface DiscoverViewProps {
  initialTab?: 'students' | 'projects' | 'companies' | 'opportunities';
  students: Student[];
  projects: Project[];
  companies: Company[];
  opportunities: Opportunity[];
  onOpenStudent: (studentId: string) => void;
  onOpenProject: (projectId: string) => void;
  onOpenCompany: (companyId: string) => void;
  onOpenOpportunity: (opportunityId: string) => void;
  onConnectStudent: (student: Student) => void;
  onOpenCreateProject?: () => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  initialTab = 'projects',
  students,
  projects,
  companies,
  opportunities,
  onOpenStudent,
  onOpenProject,
  onOpenCompany,
  onOpenOpportunity,
  onConnectStudent,
  onOpenCreateProject
}) => {
  const [activeTab, setActiveTab] = useState<'students' | 'projects' | 'companies' | 'opportunities'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  // Filter lists based on tab
  const getFilterOptions = () => {
    switch (activeTab) {
      case 'students':
        return ['All', 'Frontend', 'Product Designer', 'Full-stack', 'Data Scientist', 'Growth'];
      case 'projects':
        return ['All', 'Web', 'Mobile', 'AI/ML', 'Validated'];
      case 'companies':
        return ['All', 'Artificial Intelligence', 'Financial Services', 'Healthtech', 'Verified'];
      case 'opportunities':
        return ['All', 'Internship', 'Full-time', 'Remote'];
    }
  };

  const filterOptions = getFilterOptions();

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.skills.some(sk => sk.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedFilter === 'All') return matchesSearch;
    return matchesSearch && (s.role.toLowerCase().includes(selectedFilter.toLowerCase()) || s.skills.some(sk => sk.toLowerCase().includes(selectedFilter.toLowerCase())));
  });

  // Filtered Projects
  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedFilter === 'All') return matchesSearch;
    if (selectedFilter === 'Validated') return matchesSearch && p.status === 'Validated';
    return matchesSearch && (p.category === selectedFilter || p.tags.some(t => t.toLowerCase().includes(selectedFilter.toLowerCase())));
  });

  // Filtered Companies
  const filteredCompanies = companies.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'All') return matchesSearch;
    if (selectedFilter === 'Verified') return matchesSearch && c.verified;
    return matchesSearch && c.industry.toLowerCase().includes(selectedFilter.toLowerCase());
  });

  // Filtered Opportunities
  const filteredOpportunities = opportunities.filter(o => {
    const matchesSearch = o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (selectedFilter === 'All') return matchesSearch;
    if (selectedFilter === 'Remote') return matchesSearch && o.location.toLowerCase().includes('remote');
    return matchesSearch && o.type === selectedFilter;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
            Explore
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Browse projects, student builders, companies, and open opportunities.
          </p>
        </div>

        {onOpenCreateProject && (
          <button
            onClick={onOpenCreateProject}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-900 text-xs font-bold rounded-xl shadow-xs transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Project
          </button>
        )}
      </div>

      {/* Tabs Row */}
      <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => { setActiveTab('projects'); setSelectedFilter('All'); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
            activeTab === 'projects'
              ? 'bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:bg-zinc-800'
          }`}
        >
          <Code2 className="w-4 h-4" />
          Projects ({projects.length})
        </button>

        <button
          onClick={() => { setActiveTab('students'); setSelectedFilter('All'); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
            activeTab === 'students'
              ? 'bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:bg-zinc-800'
          }`}
        >
          <Users className="w-4 h-4" />
          Students / Talent ({students.length})
        </button>

        <button
          onClick={() => { setActiveTab('companies'); setSelectedFilter('All'); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
            activeTab === 'companies'
              ? 'bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:bg-zinc-800'
          }`}
        >
          <Building2 className="w-4 h-4" />
          Companies ({companies.length})
        </button>

        <button
          onClick={() => { setActiveTab('opportunities'); setSelectedFilter('All'); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all ${
            activeTab === 'opportunities'
              ? 'bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white shadow-xs'
              : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:bg-zinc-800'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          Opportunities ({opportunities.length})
        </button>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-zinc-200 dark:border-zinc-800 focus:border-[#3525cd] focus:ring-1 focus:ring-[#3525cd] rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder-[#777587] outline-hidden shadow-2xs transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {filterOptions.map(opt => (
            <button
              key={opt}
              onClick={() => setSelectedFilter(opt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === opt
                  ? 'bg-zinc-900 dark:bg-white dark:text-zinc-900 text-white'
                  : 'bg-white border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:bg-indigo-50 dark:bg-indigo-950/60'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: PROJECTS */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <div
              key={project.id}
              onClick={() => onOpenProject(project.id)}
              className="bg-white border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-full h-44 rounded-xl overflow-hidden mb-4 bg-indigo-50 dark:bg-indigo-950/60 relative border border-zinc-200 dark:border-zinc-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-xs text-zinc-900 dark:text-zinc-100 text-xs font-bold px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1.5 border border-zinc-200 dark:border-zinc-800">
                    <GeovaLogo size="xs" />
                    <span>{project.status}</span>
                  </div>
                  <span className="absolute top-2.5 right-2.5 bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-xs">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:text-indigo-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 mb-4 line-clamp-2 leading-relaxed">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0, 4).map(t => (
                    <span key={t} className="text-[11px] bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-medium px-2 py-0.5 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#eceef3]">
                <div className="flex items-center gap-2">
                  <img
                    src={project.creator.avatar}
                    alt={project.creator.name}
                    className="w-7 h-7 rounded-full object-cover border border-[#c7c4d8]"
                  />
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{project.creator.name}</span>
                </div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                  View Specs →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: STUDENTS / TALENT */}
      {activeTab === 'students' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudents.map(student => (
            <div
              key={student.id}
              className="bg-white border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={student.avatar}
                        alt={student.name}
                        className="w-14 h-14 rounded-2xl object-cover border border-[#eceef3]"
                      />
                      {student.verified && (
                        <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 bg-white rounded-full absolute -bottom-1 -right-1" />
                      )}
                    </div>
                    <div>
                      <h3 
                        onClick={() => onOpenStudent(student.id)}
                        className="font-display font-bold text-base text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:text-indigo-400 cursor-pointer"
                      >
                        {student.name}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">{student.role}</p>
                      <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full mt-1 ${
                        student.available ? 'bg-[#e8f5e9] text-[#2e7d32]' : 'bg-[#eceef3] text-zinc-500 dark:text-zinc-400'
                      }`}>
                        {student.statusText || (student.available ? 'Available' : 'Busy')}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                  {student.about}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {student.skills.slice(0, 5).map(skill => (
                    <span key={skill} className="text-[11px] bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-[#eceef3]">
                <button
                  onClick={() => onOpenStudent(student.id)}
                  className="flex-1 text-center py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 hover:bg-zinc-900 dark:bg-white dark:text-zinc-900 hover:text-white text-xs font-semibold transition-all"
                >
                  View Profile
                </button>
                <button
                  onClick={() => onConnectStudent(student)}
                  className="px-4 py-2 rounded-xl bg-white border border-[#c7c4d8]/70 hover:bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs font-semibold transition-colors"
                >
                  Connect
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: COMPANIES */}
      {activeTab === 'companies' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map(company => (
            <div
              key={company.id}
              onClick={() => onOpenCompany(company.id)}
              className="bg-white border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#eceef3] p-1.5 shrink-0 shadow-xs flex items-center justify-center">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display font-bold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:text-indigo-400 transition-colors">
                        {company.name}
                      </h3>
                      {company.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      )}
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">{company.industry}</p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {company.location}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 mb-4 leading-relaxed">
                  {company.about}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#eceef3] text-xs">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-full">
                  {company.activeRolesCount} Active Roles
                </span>
                <span className="font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                  Company Specs →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: OPPORTUNITIES */}
      {activeTab === 'opportunities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredOpportunities.map(opp => (
            <div
              key={opp.id}
              onClick={() => onOpenOpportunity(opp.id)}
              className="bg-white border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={opp.companyLogo}
                      alt={opp.companyName}
                      className="w-12 h-12 rounded-xl object-contain border border-[#eceef3] p-1 shadow-2xs"
                    />
                    <div>
                      <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:text-indigo-400 transition-colors">
                        {opp.title}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">{opp.companyName}</p>
                    </div>
                  </div>

                  <span className="text-xs font-bold px-3 py-1 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-full shrink-0">
                    {opp.type}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-xl mb-4 text-xs text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span className="truncate">{opp.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span className="truncate">{opp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-zinc-900 dark:text-zinc-100">
                    <DollarSign className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span className="truncate">{opp.stipend.split('/')[0]}</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-4 leading-relaxed">
                  {opp.overview}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {opp.tags.map(tag => (
                    <span key={tag} className="text-[11px] bg-white border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#eceef3]">
                <div className="flex items-center gap-2">
                  <img
                    src={opp.hiringManager.avatar}
                    alt={opp.hiringManager.name}
                    className="w-6 h-6 rounded-full object-cover border border-[#c7c4d8]"
                  />
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">Hiring: <strong className="text-zinc-900 dark:text-zinc-100">{opp.hiringManager.name}</strong></span>
                </div>
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline">
                  Apply Now →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

