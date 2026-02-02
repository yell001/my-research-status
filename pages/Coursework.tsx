import React from 'react';
import { BookCheck, GraduationCap, Calendar, User, Tag, Info, CheckCircle2, Clock, MapPin, Monitor } from 'lucide-react';

interface Course {
  id: number;
  semester: string;
  year: number;
  code: string;
  credits: number;
  status: string;
  title: string;
  mode: string;
  instructor: string;
  category: string;
  notes?: string;
}

const COURSES: Course[] = [
  { id: 1, semester: 'Fall', year: 2025, code: 'R621', credits: 3, status: 'A', title: 'Analysis for Instructional and Performance Improvement', mode: 'In-person', instructor: 'Dr. Brush', category: 'IST Major (24)', notes: 'The actual course was taken online.' },
  { id: 2, semester: 'Fall', year: 2025, code: 'R622', credits: 3, status: 'A+', title: 'Learning Environments Design', mode: 'Online', instructor: 'Dr. Bonk', category: 'IST Major (24)' },
  { id: 3, semester: 'Fall', year: 2025, code: 'R711', credits: 3, status: 'A', title: 'Readings in Instructional Technology', mode: 'In-person', instructor: 'Dr. Kale', category: 'Doctoral Core (18)' },
  { id: 4, semester: 'Spring', year: 2026, code: 'R561', credits: 3, status: 'In progress', title: 'Evaluation and Change in the Instructional Design & Development Process', mode: 'Online', instructor: 'Dr. Kale', category: 'IST Major (24)', notes: 'IST Major' },
  { id: 5, semester: 'Spring', year: 2026, code: 'R678', credits: 3, status: 'In progress', title: 'Emerging Learning Technologies', mode: 'In-person', instructor: 'Dr. Bonk', category: '? IST Major (24)' },
  { id: 6, semester: 'Spring', year: 2026, code: 'Y520', credits: 3, status: 'In progress', title: 'Strategies for Education Inquiry', mode: 'In-person', instructor: 'Prof. Weber', category: 'Inquiry' },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const isCompleted = status.includes('A');
    const colorClass = isCompleted 
        ? 'bg-emerald-100 text-emerald-700 border-emerald-200' 
        : 'bg-blue-100 text-blue-700 border-blue-200';
    
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${colorClass}`}>
            {isCompleted ? <CheckCircle2 size={12} /> : <Clock size={12} />}
            {status}
        </span>
    );
};

const ModeBadge: React.FC<{ mode: string }> = ({ mode }) => {
    const isOnline = mode.toLowerCase().includes('online');
    return (
        <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${isOnline ? 'bg-purple-50 text-purple-700' : 'bg-orange-50 text-orange-700'}`}>
            {isOnline ? <Monitor size={12} /> : <MapPin size={12} />}
            {mode}
        </span>
    );
};

export const Coursework: React.FC = () => {
  // Group courses by semester string (e.g., "Fall 2025")
  const semesters = [...new Set(COURSES.map(c => `${c.semester} ${c.year}`))];

  const completedCredits = COURSES.filter(c => c.status.includes('A')).reduce((sum, course) => sum + course.credits, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center shadow-sm">
                <GraduationCap size={28} />
            </div>
            <div>
                <h2 className="text-3xl font-bold text-slate-900">Coursework</h2>
                <p className="text-slate-500">Academic progress tracking</p>
            </div>
        </div>

        {/* Summary Stats */}
        <div className="flex gap-4">
             <div className="bg-white px-4 py-3 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center min-w-[100px]">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed</span>
                <span className="text-2xl font-bold text-emerald-600">{completedCredits}</span>
             </div>
        </div>
      </div>

      <div className="space-y-8">
        {semesters.map(semesterKey => {
            const semesterCourses = COURSES.filter(c => `${c.semester} ${c.year}` === semesterKey);
            const isCurrent = semesterKey.includes('2026'); // Simple logic for highlighting current

            return (
                <div key={semesterKey} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft">
                    <div className={`px-6 py-4 border-b border-slate-100 flex items-center justify-between ${isCurrent ? 'bg-blue-50/50' : 'bg-slate-50/50'}`}>
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <Calendar size={18} className="text-slate-400" />
                            {semesterKey}
                        </h3>
                        {isCurrent && (
                             <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
                                Current Semester
                             </span>
                        )}
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[1000px]">
                            <thead>
                                <tr className="bg-slate-50/30 text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                                    <th className="px-6 py-3 w-16">No.</th>
                                    <th className="px-6 py-3 w-24">Course</th>
                                    <th className="px-6 py-3">Title</th>
                                    <th className="px-6 py-3 w-20">Credits</th>
                                    <th className="px-6 py-3 w-28">Status</th>
                                    <th className="px-6 py-3 w-28">Mode</th>
                                    <th className="px-6 py-3 w-32">Instructor</th>
                                    <th className="px-6 py-3 w-32">Category</th>
                                    <th className="px-6 py-3 w-48">Notes</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {semesterCourses.map((course) => (
                                    <tr key={course.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 text-sm text-slate-400 font-medium">
                                            {course.id}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold text-slate-700 bg-slate-100 px-2 py-1 rounded text-sm">
                                                {course.code}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm font-semibold text-slate-900 leading-snug mb-1">
                                                {course.title}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-medium text-slate-600 text-center">
                                            {course.credits}
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={course.status} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <ModeBadge mode={course.mode} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1.5 text-sm text-slate-600">
                                                <User size={14} className="text-slate-400" />
                                                {course.instructor}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100 w-fit whitespace-nowrap">
                                                <Tag size={12} />
                                                {course.category}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {course.notes && (
                                                <div className="flex items-start gap-1.5 text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg border border-amber-100 leading-relaxed">
                                                    <Info size={14} className="shrink-0 mt-0.5" />
                                                    {course.notes}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            );
        })}
      </div>
    </div>
  );
};