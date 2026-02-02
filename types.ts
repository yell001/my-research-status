import { LucideIcon } from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon?: LucideIcon;
  subItems?: NavItem[];
}

export enum PageSection {
  RESEARCH_OVERVIEW = 'overview',
  RESEARCH_UPDATE = 'update',
  RESEARCH_IDEAS = 'ideas',
}
