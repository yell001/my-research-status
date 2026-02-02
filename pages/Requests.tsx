import React, { useState, useEffect } from 'react';
import { MessageCircleQuestion, PenTool, CheckCircle2, FileText, AlertCircle, ExternalLink } from 'lucide-react';

export const Requests: React.FC = () => {
  // Local state for replies, initialized from localStorage if available
  const [replies, setReplies] = useState<Record<string, string>>({});
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('advisor_replies');
      if (saved) {
        setReplies(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load replies", e);
    }
  }, []);

  const handleReplyChange = (id: string, value: string) => {
    const newReplies = { ...replies, [id]: value };
    setReplies(newReplies);
    localStorage.setItem('advisor_replies', JSON.stringify(newReplies));
    setLastSaved(new Date().toLocaleTimeString());
  };

  const items = [
    {
        id: 'req-1',
        title: 'Coursework in Research Methodology',
        type: 'Inquiry Requirement',
        content: (
            <div className="space-y-4">
                <p className="text-slate-800 font-medium text-lg leading-relaxed">
                    Is it required to take <span className="font-bold text-indigo-700 bg-indigo-50 px-1 rounded">Y521, Y502, and Y611</span> for the Inquiry requirement? 
                    Also, can the <span className="font-bold text-indigo-700 bg-indigo-50 px-1 rounded">Y520</span> course you recommended be approved as a substitute for <span className="font-bold text-indigo-700 bg-indigo-50 px-1 rounded">Y521</span>?
                </p>
                
                <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/60 text-sm">
                    <div className="flex items-center gap-2 mb-3 text-slate-500 font-bold text-xs uppercase tracking-wider">
                        <FileText size={14} /> Source Context
                    </div>
                    <div className="pl-3 border-l-2 border-slate-300 space-y-2">
                        <p className="font-serif italic text-slate-700 font-medium">
                            PhD Information 2023.doc
                        </p>
                        <ul className="space-y-1.5 text-slate-600">
                            <li className="flex gap-2">
                                <span className="text-slate-400 mt-1.5 w-1 h-1 bg-slate-400 rounded-full shrink-0"></span>
                                <span>Ph.D. Advising Checklist for IST Majors WITH a previous Master's degree in the field</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="text-slate-400 mt-1.5 w-1 h-1 bg-slate-400 rounded-full shrink-0"></span>
                                <span>Inquiry – 1) Survey of Methods</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: 'req-2',
        title: 'Master’s Credit Substitution Approval',
        type: 'Administrative',
        content: (
            <div className="space-y-4">
                 <p className="text-slate-800 text-lg leading-relaxed">
                    I would like to request a substitution approval for the master’s-level course(s) you previously approved.
                </p>
                <div className="bg-amber-50 p-5 rounded-xl border border-amber-100 text-amber-900 text-sm leading-relaxed space-y-3">
                    <div className="flex items-start gap-3">
                        <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-600" />
                        <p>
                            The approval process is currently underway, and everything seems fine, but I was informed that the request was submitted in the wrong place.
                        </p>
                    </div>
                    <div className="pl-8">
                        <a 
                            href="https://drive.google.com/file/d/1d2c76fqWpE7euGREVIml_k9VdwZCXDn3/view?usp=sharing" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-bold text-amber-700 hover:text-amber-900 transition-colors border-b border-amber-300 hover:border-amber-600 pb-0.5"
                        >
                            View Error Message Details <ExternalLink size={12} />
                        </a>
                    </div>
                </div>
            </div>
        )
    }
  ];

  return (
    <div className="space-y-10 animate-fade-in pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
                <MessageCircleQuestion size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Requests & Questions</h2>
                <p className="text-slate-500">Items requiring discussion or approval</p>
            </div>
        </div>
        {lastSaved && (
            <div className="text-xs text-emerald-600 font-medium bg-emerald-50 px-3 py-1.5 rounded-lg flex items-center gap-2 border border-emerald-100 animate-fade-in">
                <CheckCircle2 size={12} />
                Last saved at {lastSaved}
            </div>
        )}
      </div>

      <div className="grid gap-8">
        {items.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group hover:border-indigo-200 transition-colors">
                <div className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase rounded-md tracking-wide border border-slate-200">
                            {item.type}
                        </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                    <div className="mb-2">
                        {item.content}
                    </div>
                </div>
                
                <div className="bg-amber-50/30 p-6 border-t border-slate-100">
                    <div className="flex items-start gap-4">
                        <div className="mt-1 p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0 shadow-sm">
                            <PenTool size={18} />
                        </div>
                        <div className="flex-1">
                            <label htmlFor={`reply-${item.id}`} className="block text-xs font-bold text-amber-800 uppercase tracking-wide mb-2">
                                Advisor's Comments
                            </label>
                            <textarea
                                id={`reply-${item.id}`}
                                value={replies[item.id] || ''}
                                onChange={(e) => handleReplyChange(item.id, e.target.value)}
                                placeholder="Click here to type your reply... (Automatically saved)"
                                className="w-full p-4 rounded-xl border border-amber-200/60 bg-white text-slate-800 text-base focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-300 transition-all min-h-[120px] resize-y placeholder:text-slate-400 shadow-sm"
                            />
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};