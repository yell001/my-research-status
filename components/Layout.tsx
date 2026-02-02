import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { NavItem } from '../types';

export const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  const renderNavItem = (item: NavItem, depth = 0) => {
    const active = isActive(item.path);
    const hasSubItems = item.subItems && item.subItems.length > 0;
    // Expanded if active or if one of its children is active/part of the path
    const isExpanded = active || location.pathname.includes(item.path);

    // Dynamic styles based on depth
    const paddingLeft = 16 + (depth * 16); // 16px base + 16px per level
    const fontSize = depth === 0 ? 'text-sm' : 'text-xs';
    
    return (
      <div key={item.id} className="w-full">
        <Link
          to={item.path}
          style={{ paddingLeft: `${paddingLeft}px` }}
          className={`group flex items-center gap-3 py-2.5 ${fontSize} font-medium transition-all duration-200 rounded-lg mx-3 my-1 pr-3
            ${active && depth === 0
              ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
              : active && depth > 0
                ? 'text-blue-700 bg-blue-50 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }
          `}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          {item.icon && (
            <item.icon 
              size={depth === 0 ? 18 : 16} 
              className={`transition-colors shrink-0 ${
                active && depth === 0 ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
              }`} 
            />
          )}
          <span className="flex-1 truncate">{item.label}</span>
          {hasSubItems && (
            isExpanded 
              ? <ChevronDown size={14} className={active && depth === 0 ? 'text-blue-200' : 'text-slate-400'} /> 
              : <ChevronRight size={14} className="text-slate-400" />
          )}
        </Link>
        
        {hasSubItems && isExpanded && (
          <div className="mt-1 space-y-0.5 mb-2 relative">
             {/* Guide line logic could be more complex for deep nesting, simplifying here */}
             {depth === 0 && <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200" />}
            {item.subItems?.map(sub => renderNavItem(sub, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  // Breadcrumb logic
  const getBreadcrumbs = () => {
    const path = location.pathname;
    const parts = path.split('/').filter(Boolean);
    
    let currentPath = '';
    const breadcrumbs = parts.map((part, index) => {
      currentPath += `/${part}`;
      // Basic formatting: Capitalize and remove dashes
      let name = part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' ');
      // Special case replacement for "aect" -> "AECT"
      if (name.toLowerCase().includes('aect')) name = name.replace(/Aect/i, 'AECT');

      const isLast = index === parts.length - 1;
      
      return (
        <React.Fragment key={currentPath}>
           <ChevronRight size={14} className="text-slate-300 mx-2" />
           <Link 
            to={currentPath}
            className={`transition-colors hover:underline decoration-blue-300 underline-offset-4
              ${isLast ? 'font-semibold text-slate-800' : 'text-slate-500 hover:text-blue-600'}`}
           >
             {name}
           </Link>
        </React.Fragment>
      );
    });

    return (
      <div className="flex items-center text-sm mb-8 px-1">
        <Link to="/" className="text-slate-500 hover:text-blue-600 font-medium hover:underline decoration-blue-300 underline-offset-4">Home</Link>
        {breadcrumbs}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 font-sans">
      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-100 shadow-[2px_0_20px_-10px_rgba(0,0,0,0.05)]
        transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
          <div className="p-6 pb-4 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-blue-600 tracking-wider uppercase mb-1">Advisor Meeting</span>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">Research Status</h1>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden p-1 text-slate-400 hover:bg-slate-100 rounded-md transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          <nav className="flex-1 py-4 space-y-1 overflow-y-auto scrollbar-hide">
            {NAV_ITEMS.map(item => renderNavItem(item))}
          </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 lg:hidden flex items-center justify-between shadow-sm">
          <h2 className="font-semibold text-slate-900">My Status</h2>
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 -mr-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Menu size={20} />
          </button>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
          {location.pathname !== '/' && getBreadcrumbs()}
          <Outlet />
        </div>
      </main>
    </div>
  );
};