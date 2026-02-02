import React from 'react';
import { MapPin, Users, Dumbbell, Coffee, Instagram, Search, Activity, Languages, ExternalLink } from 'lucide-react';

const LifeCard: React.FC<{
    title: string;
    icon: React.ElementType;
    colorClass: string;
    bgClass: string;
    borderColor: string;
    children: React.ReactNode;
    action?: React.ReactNode;
}> = ({ title, icon: Icon, colorClass, bgClass, borderColor, children, action }) => (
    <div className={`group bg-white rounded-2xl border ${borderColor} p-6 shadow-sm hover:shadow-xl hover:shadow-slate-100 transition-all duration-300 hover:-translate-y-1 h-full flex flex-col`}>
        <div className="flex items-start justify-between mb-6">
            <div className={`w-14 h-14 ${bgClass} rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110`}>
                <Icon className={`w-7 h-7 ${colorClass}`} />
            </div>
            <div className="h-2 w-2 rounded-full bg-slate-200 group-hover:bg-green-400 transition-colors"></div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>

        <div className="flex-1 text-slate-600 leading-relaxed mb-6">
             {children}
        </div>

        {action && (
            <div className="mt-auto pt-4 border-t border-slate-50">
                {action}
            </div>
        )}
    </div>
);

export const Life: React.FC = () => {
  return (
    <div className="space-y-10 animate-fade-in">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
            <Coffee size={28} />
        </div>
        <div>
            <h2 className="text-3xl font-bold text-slate-900">Life Updates</h2>
            <p className="text-slate-500">Personal well-being and extra-curriculars</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* GIST */}
        <LifeCard
            title="GIST"
            icon={Instagram}
            colorClass="text-pink-600"
            bgClass="bg-pink-50"
            borderColor="border-pink-100"
            action={
                <a
                    href="https://www.instagram.com/ldae_soe_iu/?g=5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium shadow-md shadow-pink-200 hover:shadow-lg hover:opacity-90 transition-all"
                >
                    <Instagram size={18} className="mr-2" />
                    Visit Instagram Page
                </a>
            }
        >
            <p className="mb-4">
                Stay updated with my lab life and daily activities at GIST through our Instagram page.
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-400 bg-slate-50 p-2 rounded-lg justify-center border border-slate-100">
                <ExternalLink size={14} />
                <span>@ldae_soe_iu</span>
            </div>
        </LifeCard>

        {/* English Partner */}
        <LifeCard
            title="English Partner"
            icon={Languages}
            colorClass="text-indigo-600"
            bgClass="bg-indigo-50"
            borderColor="border-indigo-100"
            action={
                <div className="flex items-center justify-center gap-2 py-2 px-3 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium">
                    <Search size={16} />
                    <span>Status: Searching</span>
                </div>
            }
        >
            <p>
                I am actively looking for an English conversation partner using the school's matching service.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-500">
                <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                    Aiming to improve fluency
                </li>
                <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></span>
                    Weekly conversation practice
                </li>
            </ul>
        </LifeCard>

        {/* Working out */}
        <LifeCard
            title="Working out at SRSC"
            icon={Dumbbell}
            colorClass="text-teal-600"
            bgClass="bg-teal-50"
            borderColor="border-teal-100"
            action={
                 <div className="flex items-center justify-center gap-2 py-2 px-3 bg-teal-50 text-teal-700 rounded-lg text-sm font-medium">
                    <Activity size={16} />
                    <span>Regular Routine</span>
                </div>
            }
        >
            <p className="mb-4">
                I regularly exercise at the SRSC (Sports & Recreation Center) to stay fit and active.
            </p>
            <div className="space-y-3">
                 <div className="flex items-center justify-between p-2 bg-teal-50/50 rounded-lg border border-teal-100/50">
                    <span className="text-sm font-semibold text-teal-800 flex items-center gap-2">
                        🏃‍♂️ Running
                    </span>
                 </div>
                 <div className="flex items-center justify-between p-2 bg-orange-50/50 rounded-lg border border-orange-100/50">
                    <span className="text-sm font-semibold text-orange-800 flex items-center gap-2">
                        🏀 Basketball
                    </span>
                 </div>
            </div>
        </LifeCard>
      </div>
    </div>
  );
};