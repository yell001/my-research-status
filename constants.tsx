import { BookOpen, GraduationCap, Coffee, Home, Activity, FileText, Lightbulb, History, Sparkles } from 'lucide-react';
import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    icon: Home,
  },
  {
    id: 'research',
    label: 'Research',
    path: '/research',
    icon: BookOpen,
    subItems: [
      { id: 'res-overview', label: 'Overview', path: '/research/overview', icon: FileText },
      { id: 'res-update', label: 'Recent Update', path: '/research/update', icon: Activity },
      { 
        id: 'res-ideas', 
        label: 'AECT Ideas', 
        path: '/research/ideas', 
        icon: Lightbulb,
        subItems: [
            { id: 'aect-past', label: 'Past Presentations', path: '/research/ideas/past', icon: History },
            { id: 'aect-2026', label: '2026 Proposals', path: '/research/ideas/2026', icon: Sparkles },
        ]
      },
    ]
  },
  {
    id: 'coursework',
    label: 'Coursework',
    path: '/coursework',
    icon: GraduationCap,
  },
  {
    id: 'life',
    label: 'Life',
    path: '/life',
    icon: Coffee,
  },
];