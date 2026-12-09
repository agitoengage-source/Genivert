import React from 'react';
import {
  ClipboardCheck,
  Building2,
  FolderCheck,
  Wrench,
  Lock
} from 'lucide-react';
import { PageRoute } from '../types';

interface ProjectsSubNavProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

export const ProjectsSubNav: React.FC<ProjectsSubNavProps> = ({
  activeRoute,
  onNavigate
}) => {
  const items: {
    route: PageRoute;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      route: 'current-contracts',
      label: 'Current Contracts',
      Icon: ClipboardCheck
    },
    {
      route: 'institutional-experience',
      label: 'Selected Institutional Experience',
      Icon: Building2
    },
    {
      route: 'projects',
      label: 'Completed Projects',
      Icon: FolderCheck
    },
    {
      route: 'engineering-capabilities',
      label: 'Engineering Capabilities',
      Icon: Wrench
    }
  ];

  return (
    <div className="bg-[#F3F5F6] border-b border-[#E5E7E9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {items.map(({ route, label, Icon }) => {
            const isActive = activeRoute === route;
            return (
              <button
                key={route}
                onClick={() => onNavigate(route)}
                className={`px-3.5 py-2 rounded-[6px] text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#171A1D] text-white shadow-sm'
                    : 'bg-white text-[#171A1D] border border-[#E5E7E9] hover:border-[#C8102E] hover:text-[#C8102E]'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#F57C00]' : 'text-[#C8102E]'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onNavigate('projects-admin')}
          className={`px-3 py-2 rounded-[6px] text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
            activeRoute === 'projects-admin'
              ? 'bg-[#C8102E] text-white'
              : 'bg-white text-[#4B535A] border border-[#E5E7E9] hover:text-[#171A1D] hover:border-slate-400'
          }`}
          title="Authorised administrator contract management and protected evidence register"
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Contract Admin</span>
        </button>
      </div>
    </div>
  );
};
