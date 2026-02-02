import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS } from '../constants';
import { ArrowRight, Sparkles, Globe, FileText, ExternalLink, MessageCircleQuestion } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-10 animate-fade-in pb-10">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-blue-500 p-10 text-white shadow-xl shadow-blue-200">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
                <span className="bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                    Monthly Report
                </span>
                <span className="bg-amber-400/20 text-amber-50 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm border border-amber-400/30 flex items-center gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-amber-300"></span>
                   Advisor: Dr. Ozogul
                </span>
            </div>
            <h1 className="text-4xl font-bold mb-4 tracking-tight">Yeil's February 2026 Update Report</h1>
            <p className="text-lg text-blue-100 max-w-2xl leading-relaxed font-light">
                Overview of research progress, coursework, and personal well-being.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
                <a 
                    href="https://bit.ly/YEIL" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-medium text-blue-100 hover:text-white transition-colors bg-white/10 px-3 py-2 rounded-lg border border-white/10 hover:bg-white/20"
                >
                    <Globe size={14} />
                    <span>Personal Website</span>
                    <ExternalLink size={10} className="opacity-70" />
                </a>
                <a 
                    href="https://drive.google.com/file/d/1wWdbkpLss9UzJNJxhOOjBnq5boTUbPjt/view?usp=sharing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-medium text-blue-100 hover:text-white transition-colors bg-white/10 px-3 py-2 rounded-lg border border-white/10 hover:bg-white/20"
                >
                    <FileText size={14} />
                    <span>Curriculum Vitae</span>
                    <ExternalLink size={10} className="opacity-70" />
                </a>
            </div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-6 flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            <span>Dashboard Overview</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
            {NAV_ITEMS.filter(item => item.id !== 'home').map((item) => (
            <Link 
                key={item.id} 
                to={item.path}
                className="group relative bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                
                <div className="relative">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors
                        ${item.id === 'research' ? 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white' : ''}
                        ${item.id === 'coursework' ? 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white' : ''}
                        ${item.id === 'life' ? 'bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white' : ''}
                    `}>
                        {item.icon && <item.icon className="w-6 h-6" />}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.label}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed mb-6">
                        {item.id === 'research' && 'Detailed overview of research progress, recent updates, and new ideas for AECT.'}
                        {item.id === 'coursework' && 'Tracking current semester grades, attendance, and assignment submissions.'}
                        {item.id === 'life' && 'Personal updates including GIST activities, English practice, and health.'}
                    </p>

                    <div className="flex items-center text-sm font-medium text-slate-400 group-hover:text-slate-900 transition-colors">
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
            </Link>
            ))}
        </div>
      </div>

      {/* Requests & Questions Link - Compact Version */}
      <Link to="/requests" className="block group">
        <div className="bg-gradient-to-r from-slate-50 to-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-indigo-300 hover:shadow-md transition-all duration-300">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    <MessageCircleQuestion size={20} />
                </div>
                <div>
                    <h2 className="text-base font-bold text-slate-900">Requests & Questions</h2>
                    <p className="text-sm text-slate-500 hidden sm:block">Specific items for discussion</p>
                </div>
            </div>
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 border border-slate-100 shadow-sm group-hover:text-indigo-600 group-hover:border-indigo-100 transition-colors">
                View <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
        </div>
      </Link>
    </div>
  );
};