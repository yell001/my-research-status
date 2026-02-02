import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
    FileText, Activity, Lightbulb, History, Sparkles, Target, 
    Cpu, GitMerge, Route, Users, LayoutTemplate, Bot, 
    HelpCircle, Brain, Scale, BarChart3, FlaskConical, ExternalLink,
    BookOpen, Presentation, Layers, ChevronDown, ChevronRight,
    FileCheck, MonitorPlay, AlertCircle, CheckCircle2, MessageSquare, Microscope, Unplug
} from 'lucide-react';

// --- Shared Components ---

const Header: React.FC<{
    title: string;
    subtitle: string;
    icon: React.ElementType;
    color: string;
    bg: string;
}> = ({ title, subtitle, icon: Icon, color, bg }) => (
    <div className="flex items-center gap-4 mb-8">
        <div className={`w-16 h-16 ${bg} ${color} rounded-2xl flex items-center justify-center shadow-sm`}>
            <Icon size={32} />
        </div>
        <div>
            <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
            <p className="text-slate-500 text-lg">{subtitle}</p>
        </div>
    </div>
);

const HighlightAuthor: React.FC<{ text: string }> = ({ text }) => {
    const parts = text.split(/(Jeong, Y\.)/g);
    return (
        <span className="text-slate-700 leading-relaxed">
            {parts.map((part, i) => 
                part === 'Jeong, Y.' ? (
                    <span key={i} className="font-bold text-slate-900 bg-amber-100 px-1 mx-0.5 rounded-md border border-amber-200">
                        {part}
                    </span>
                ) : (
                    part
                )
            )}
        </span>
    );
};

// --- Sub-Page Components ---

const ResearchOverview: React.FC = () => {
  const [isAgendaExpanded, setIsAgendaExpanded] = useState(false);

  return (
  <div className="animate-fade-in space-y-8">
    <Header 
        title="Research Overview" 
        subtitle="Mission, approach, and core interests"
        icon={FileText}
        color="text-blue-600"
        bg="bg-blue-50"
    />

    {/* Research Purpose - Hero Section */}
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3 text-blue-100 font-medium uppercase tracking-wide text-sm">
                <Target size={16} />
                <span>Research Purpose</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold leading-relaxed">
                "To help people become the best versions of themselves."
            </h3>
        </div>
    </div>

    {/* Context & Approach Grid */}
    <div className="grid md:grid-cols-2 gap-6">
        {/* Context */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-slate-600">
                    <Cpu size={20} />
                </div>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Research Context</h4>
            </div>
            <p className="text-xl font-bold text-slate-900">Era of AI & Technology Communicator</p>
        </div>

        {/* Approach */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600">
                    <GitMerge size={20} />
                </div>
                <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Research Approach</h4>
            </div>
            <p className="text-xl font-bold text-slate-900">Pedagogical Alignment</p>
        </div>
    </div>

    {/* Research Agenda - Collapsible Detailed Section */}
    <div className="bg-white rounded-2xl border border-slate-200 shadow-soft overflow-hidden transition-all duration-300">
        <div 
            className="p-8 border-b border-slate-100 bg-amber-50/50 cursor-pointer hover:bg-amber-50 transition-colors"
            onClick={() => setIsAgendaExpanded(!isAgendaExpanded)}
        >
             <div className="flex justify-between items-start gap-4">
                 <div className="flex-1">
                     <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-amber-100 text-amber-700 rounded-lg shadow-sm">
                            <Route size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-amber-800 uppercase tracking-wide">Research Agenda</h3>
                     </div>
                     <h4 className="text-2xl md:text-3xl font-bold text-slate-900 leading-tight">
                        From <span className="text-slate-500 decoration-slate-300 line-through decoration-2">Learn to Do</span> <span className="mx-2 text-slate-400">→</span> <span className="text-amber-600">Learn to Decide (with AI)</span>
                     </h4>
                     
                     {!isAgendaExpanded && (
                        <p className="mt-4 text-slate-500 font-medium text-sm flex items-center gap-2 animate-pulse">
                            Click to expand details <ChevronDown size={14} />
                        </p>
                     )}
                 </div>
                 <div className={`text-slate-400 transition-transform duration-300 mt-2 ${isAgendaExpanded ? 'rotate-180' : ''}`}>
                     <ChevronDown size={28} />
                 </div>
             </div>
        </div>
        
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isAgendaExpanded ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="p-8 space-y-10 border-t border-slate-100">
                {/* Why this agenda */}
                <section className="prose max-w-none">
                    <h5 className="flex items-center gap-2 text-lg font-bold text-slate-900 mb-3">
                        <HelpCircle size={20} className="text-blue-500" />
                        Why this agenda?
                    </h5>
                    <p className="text-slate-600 leading-relaxed mb-4">
                        For a long time, education has focused on helping learners do things well—solve problems, complete tasks, and demonstrate skills.
                        However, in the era of generative AI, the central challenge is shifting: learners now need to decide well—what to do, why to do it, how to evaluate it, and how to act responsibly with AI.
                    </p>
                    <div className="pl-4 border-l-4 border-amber-200 py-1">
                        <p className="text-slate-800 font-medium italic">
                            My research agenda proposes a transition from Learn to Do toward Learn to Decide (with AI): an educational paradigm that emphasizes human judgment, critical decision-making, and ethical agency in AI-supported learning environments.
                        </p>
                    </div>
                </section>
                
                {/* Core Idea */}
                <section className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                    <h5 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <Brain size={20} className="text-indigo-500" />
                        Core idea: Learn to Decide (with AI)
                    </h5>
                    <p className="text-slate-600 mb-4">
                        Learn to Decide (with AI) is a framework that positions AI not as a shortcut for performance, but as a cognitive partner that supports learners in:
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-3">
                        {[
                            "Making informed decisions under uncertainty",
                            "Evaluating information quality and bias",
                            "Reflecting on goals, values, and consequences",
                            "Developing agency and responsibility in learning"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-700 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                <span className="w-1.5 h-1.5 mt-2 rounded-full bg-indigo-500 shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Key Research Questions */}
                <section>
                    <h5 className="text-lg font-bold text-slate-900 mb-6">Key research questions</h5>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-5 rounded-xl border border-slate-200 hover:border-blue-200 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-blue-700 font-semibold">
                                <Brain size={18} />
                                <span>Decision-making with AI</span>
                            </div>
                            <p className="text-sm text-slate-600">How do learners develop decision competence when AI can generate answers instantly?</p>
                        </div>
                        <div className="p-5 rounded-xl border border-slate-200 hover:border-purple-200 hover:bg-purple-50/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-purple-700 font-semibold">
                                <LayoutTemplate size={18} />
                                <span>AI-supported learning design</span>
                            </div>
                            <p className="text-sm text-slate-600">What instructional designs promote reflection, metacognition, and responsible use of AI?</p>
                        </div>
                        <div className="p-5 rounded-xl border border-slate-200 hover:border-green-200 hover:bg-green-50/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-green-700 font-semibold">
                                <BarChart3 size={18} />
                                <span>Assessment & analytics</span>
                            </div>
                            <p className="text-sm text-slate-600">How can we measure decision quality, reasoning processes, and learning growth—not just final answers?</p>
                        </div>
                        <div className="p-5 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2 text-rose-700 font-semibold">
                                <Scale size={18} />
                                <span>Equity & access</span>
                            </div>
                            <p className="text-sm text-slate-600">How can AI reduce educational inequality rather than amplify existing gaps?</p>
                        </div>
                    </div>
                </section>

                 {/* Directions & Contributions */}
                <div className="grid md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
                     <div className="space-y-4">
                         <h5 className="font-bold text-slate-900 flex items-center gap-2">
                            <FlaskConical size={18} className="text-slate-400" />
                            Research directions & methods
                         </h5>
                         <ul className="space-y-2 text-sm text-slate-600">
                            <li className="flex gap-2">
                                <span className="text-slate-300">•</span> 
                                AI-enhanced simulations for professional learning (e.g., preservice teachers)
                            </li>
                            <li className="flex gap-2">
                                <span className="text-slate-300">•</span> 
                                Domain-specific LLM-based learning partners (e.g., debate partner, coaching agents)
                            </li>
                            <li className="flex gap-2">
                                <span className="text-slate-300">•</span> 
                                Immersive learning environments for authentic decision practice
                            </li>
                            <li className="flex gap-2">
                                <span className="text-slate-300">•</span> 
                                Learning analytics & multimodal data to capture decision processes
                            </li>
                         </ul>
                         <p className="text-xs text-slate-500 mt-4 pt-2 border-t border-slate-50 uppercase tracking-wide">
                            Methods: design-based research, experiments, learning analytics, mixed-method approaches.
                         </p>
                     </div>
                     <div className="space-y-4">
                         <h5 className="font-bold text-slate-900 flex items-center gap-2">
                            <Target size={18} className="text-slate-400" />
                            Expected contributions
                         </h5>
                         <ul className="space-y-2 text-sm text-slate-600">
                            <li className="flex gap-2">
                                <span className="text-green-500 font-bold">✓</span> 
                                A clearer educational framework for the AI era (Learn to Decide with AI)
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500 font-bold">✓</span> 
                                Practical design principles for AI-integrated learning environments
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500 font-bold">✓</span> 
                                New assessment approaches that value judgment, agency, and reflection
                            </li>
                            <li className="flex gap-2">
                                <span className="text-green-500 font-bold">✓</span> 
                                Scalable models that support equitable learning opportunities
                            </li>
                         </ul>
                     </div>
                </div>
                
                {/* One sentence summary */}
                <div className="mt-8 pt-8 border-t border-slate-100 text-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Summary</span>
                    <p className="text-lg text-slate-700 font-serif italic max-w-3xl mx-auto">
                        "My research focuses on helping learners move beyond <span className="not-italic font-semibold text-slate-900 bg-slate-100 px-1 rounded">doing</span> toward <span className="not-italic font-semibold text-amber-700 bg-amber-50 px-1 rounded">deciding</span>—by designing AI-supported learning environments that cultivate judgment, agency, and equity."
                    </p>
                </div>
            </div>
        </div>
    </div>

    {/* Research Interests */}
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50">
            <h3 className="text-xl font-bold text-slate-900">Research Interests</h3>
        </div>
        <div className="p-8">
            <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-blue-50 hover:border-blue-100 group">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-400 shadow-sm group-hover:text-blue-600 transition-colors mb-3">
                        <Users size={20} />
                    </div>
                    <span className="text-base font-semibold text-slate-700 group-hover:text-slate-900 block">1. Understanding the Learners</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-blue-50 hover:border-blue-100 group">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-400 shadow-sm group-hover:text-blue-600 transition-colors mb-3">
                        <LayoutTemplate size={20} />
                    </div>
                    <span className="text-base font-semibold text-slate-700 group-hover:text-slate-900 block">2. Instructional Systems Design</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-blue-50 hover:border-blue-100 group">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-slate-400 shadow-sm group-hover:text-blue-600 transition-colors mb-3">
                        <Bot size={20} />
                    </div>
                    <span className="text-base font-semibold text-slate-700 group-hover:text-slate-900 block">3. LLMs and Learning Environment</span>
                </div>
            </div>
        </div>
  </div>
  </div>
  );
};

// --- Update Component ---

const ResearchUpdate: React.FC = () => {
    const publications = [
        {
            year: '2025',
            type: 'Journal',
            citation: 'Lim, C., Lee, D., Jeong, Y., Lim, M., & Byun, G. (2025). Development of an instructional design model for shared use of experimental and practical facilities across universities. Journal of Educational Technology, 41(4), 1499-1535.',
            link: 'http://dx.doi.org/10.17232/KSET.41.4.1499',
            tag: 'Published'
        },
        {
            year: 'n.d.',
            type: 'Journal',
            citation: 'Lee, U., Jeong, Y., Lee, C., Byun, G., Lee, Y., & Jeon, M. (n.d.). Llama-Polya: Instruction tuning with large language model to support mathematical problem solving. IEEE Transaction on Education.',
            tag: 'In Review'
        },
        {
            year: '2025',
            type: 'Conference',
            citation: 'Lee, U., Lee, J., Bae, J., Jeong, Y., Koh, J., Lee, G., Ahn, T., & Kim, H. (2025, November). Pedagogy-R1: Pedagogical large reasoning model and well-balanced educational benchmark. In Proceedings of the 34th ACM International Conference on Information and Knowledge Management (CIKM ’25) (pp. 1–11). Association for Computing Machinery.',
            link: 'https://doi.org/10.1145/3746252.3761133',
            tag: 'Proceedings'
        },
        {
            year: '2026',
            type: 'Manuscript',
            citation: 'Lee, U., Lee, S., Choi, H., Lee, J., Park, H., Jeon, Y., Cho, S., Kang, M., Koh, J., Bae, J., Nam, M., Eun, J., Jung, Y., & Jeong, Y. (2026). OpenLearnLM benchmark: A unified framework for evaluating knowledge, competency, and attitude in educational large language models. Manuscript submitted to the 35th International Joint Conference on Artificial Intelligence (IJCAI-ECAI 2026). Preprint: arXiv. (Corresponding author)',
            link: 'https://doi.org/10.48550/arXiv.2601.13882',
            tag: 'Submitted'
        },
        {
            year: '2026',
            type: 'Manuscript',
            citation: 'Lee, U., Bae, J., Park, J., Park, H., Park, T., Jeon, Y., Cho, S., Koh, J., Jeong, Y., & Lee, G. (2026). Rewarding how models think pedagogically: Integrating pedagogical reasoning and thinking rewards for LLMs in education. Manuscript submitted to the 35th International Joint Conference on Artificial Intelligence (IJCAI-ECAI 2026). Preprint: arXiv.',
            link: 'https://doi.org/10.48550/arXiv.2601.14560',
            tag: 'Submitted'
        },
        {
            year: '2026',
            type: 'Manuscript',
            citation: 'Jeon, Y., Kim, S., Son, H., Lee, S., Jeong, Y., & Lee, U. (2026). ISD-Agent-Bench: A benchmark and theory-driven agents for instructional systems design. Manuscript submitted to the 32nd ACM SIGKDD Conference on Knowledge Discovery and Data Mining (KDD 2026).',
            tag: 'Submitted'
        },
        {
            year: '2026',
            type: 'Conference',
            citation: 'Moon, J., Lim, J., Lee, Y., Byun, G., Jeong, Y., & Kim, C. (2026, April). From turns to trajectories: Sequential analytics of AI-generated student discourse and teacher feedback in a 3D teacher simulation [Poster presentation]. 2026 Annual Meeting of the American Educational Research Association (AERA), Los Angeles, CA, United States.',
            tag: 'Poster'
        },
        {
            year: '2026',
            type: 'Conference',
            citation: 'Moon, J., Lim, J., Lee, Y., Byun, G., Jeong, Y., & Kim, C. (2026, April). From Strategy Uniformity to Dialogic Diversity: How AI-Agent Design Shapes Teacher Feedback Entropy in Educational Simulations [Poster presentation]. 2026 Annual Meeting of the American Educational Research Association (AERA), Los Angeles, CA, United States.',
            tag: 'Poster'
        },
        {
            year: '2026',
            type: 'Conference',
            citation: 'Moon, J., Lim, J., Lee, Y., Byun, G., Jeong, Y., & Kim, C. (2026, April). AI Agent Persona Effects on Pre-service Teachers’ Pedagogical Response Strategies: A Mixed-Methods Analysis for Educational Simulation Design [Poster presentation]. 2026 Annual Meeting of the American Educational Research Association (AERA), Los Angeles, CA, United States.',
            tag: 'Poster'
        },
        {
            year: '2026',
            type: 'Conference',
            citation: 'Esiason, J., Min, W., Lee, S., Ozogul, G., Zheng, X., Jeong, Y., & Lester, J. (2026, February). Topic-level feedback summarization for an explanation-based classroom response system [Poster presentation]. SIGCSE TS 2026: ACM Technical Symposium on Computer Science Education, St. Louis, MO, United States.',
            tag: 'Poster'
        }
    ];

    const getBadgeColor = (type: string, tag?: string) => {
        if (type === 'Journal') return 'bg-blue-100 text-blue-700';
        if (tag === 'Poster') return 'bg-purple-100 text-purple-700';
        if (tag === 'Proceedings') return 'bg-indigo-100 text-indigo-700';
        if (tag === 'Submitted') return 'bg-amber-100 text-amber-700';
        return 'bg-slate-100 text-slate-700';
    };

    return (
        <div className="animate-fade-in">
            <Header 
                title="Recent Updates" 
                subtitle="Publications, submissions, and conference presentations"
                icon={Activity}
                color="text-emerald-600"
                bg="bg-emerald-50"
            />
            
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-soft">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                                <th className="px-6 py-4 w-24">Year</th>
                                <th className="px-6 py-4 w-40">Type</th>
                                <th className="px-6 py-4">Citation</th>
                                <th className="px-6 py-4 w-16">Link</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {publications.map((pub, index) => (
                                <tr key={index} className="hover:bg-slate-50 transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-slate-900 align-top">
                                        {pub.year}
                                    </td>
                                    <td className="px-6 py-5 align-top">
                                        <div className="flex flex-col gap-2 items-start">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getBadgeColor(pub.type, pub.tag)}`}>
                                                {pub.tag || pub.type}
                                            </span>
                                            <span className="text-xs text-slate-400 font-medium ml-1">{pub.type}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm align-top">
                                        <HighlightAuthor text={pub.citation} />
                                    </td>
                                    <td className="px-6 py-5 align-top">
                                        {pub.link ? (
                                            <a 
                                                href={pub.link} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all"
                                                title="View Source"
                                            >
                                                <ExternalLink size={16} />
                                            </a>
                                        ) : (
                                            <span className="inline-flex items-center justify-center w-8 h-8 text-slate-200 cursor-not-allowed">
                                                <ExternalLink size={16} />
                                            </span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

// --- AECT Components ---

const AectPast: React.FC = () => {
    const presentations = [
        {
            citation: 'Lim, C., Han, H., Chae, J., Li, Z., Jeong, Y., Park, S., & Lee, E. (2023, October). Developing a curriculum framework for artificial intelligence competency of secondary school pre-service teachers [Conference presentation]. 2023 AECT International Convention, Orlando, FL, United States.',
            title: 'Developing a curriculum framework for AI competency',
            pptLink: 'https://docs.google.com/presentation/d/1Pq_KdJU_IXQ1N3naCD46nDppUmy1Xl0N/edit?usp=sharing&ouid=105872592282969944958&rtpof=true&sd=true'
        },
        {
            citation: 'Lim, C., Park, J., Park, S., Eom, T., Hong, S., Kim, H., & Jeong, Y. (2023, October). An exploration of design principles for blended learning considering the four quadrants of blended learning types [Conference presentation]. 2023 AECT International Convention, Orlando, FL, United States.',
            title: 'Design principles for blended learning',
            pptLink: 'https://docs.google.com/presentation/d/1bEAqI2QM5MAt8l1EWaEzf7-NqJYMWdSa/edit?usp=sharing&ouid=105872592282969944958&rtpof=true&sd=true'
        }
    ];

    return (
      <div className="animate-fade-in">
        <Header 
            title="Past AECT Presentations" 
            subtitle="Archive of previous conference contributions"
            icon={History}
            color="text-purple-600"
            bg="bg-purple-50"
        />
        <div className="grid gap-6">
            {presentations.map((pres, index) => (
                <a 
                    key={index}
                    href={pres.pptLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md hover:border-purple-200 transition-all cursor-pointer"
                >
                    <div className="flex gap-4">
                        <div className="shrink-0 w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                            <Presentation size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors mb-2">
                                {pres.title}
                            </h3>
                            <div className="text-sm text-slate-600 mb-3 leading-relaxed">
                                <HighlightAuthor text={pres.citation} />
                            </div>
                            <span className="inline-flex items-center text-xs font-bold text-purple-600 uppercase tracking-wide gap-1">
                                View Presentation PPT <ExternalLink size={12} />
                            </span>
                        </div>
                    </div>
                </a>
            ))}
        </div>
      </div>
    );
};

const Aect2026: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const proposals = [
    {
        title: "Framework: Learn to Decide with AI",
        icon: Route,
        color: "text-blue-600",
        bg: "bg-blue-50",
        content: (
            <div className="space-y-6 pt-2 animate-fade-in">
                <div className="h-px bg-slate-100 w-full my-4"></div>
                
                {/* Background */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <History size={16} className="text-slate-400" /> 
                        Background & Rationale
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        For decades, education emphasized <strong>"Learn to Do"</strong> (skills & knowledge). 
                        In the Generative AI era, where AI automates "doing", the focus must shift to 
                        <span className="text-blue-700 font-semibold bg-blue-50 px-1 rounded mx-1">"Learn to Decide (with AI)"</span> 
                        — cultivating judgment, evaluation, and responsibility.
                    </p>
                </section>

                {/* Framework */}
                <section className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <Layers size={16} className="text-indigo-500" /> 
                        Framework Components
                    </h4>
                    <ul className="space-y-3 text-sm text-slate-700">
                         <li className="flex gap-3">
                            <span className="w-1.5 h-1.5 mt-2 bg-indigo-500 rounded-full shrink-0"></span>
                            <span><strong>Goal Framing:</strong> Defining success and actionable questions from vague tasks.</span>
                         </li>
                         <li className="flex gap-3">
                            <span className="w-1.5 h-1.5 mt-2 bg-indigo-500 rounded-full shrink-0"></span>
                            <span><strong>Option Exploration:</strong> Using AI to expand perspectives, not just get answers.</span>
                         </li>
                         <li className="flex gap-3">
                            <span className="w-1.5 h-1.5 mt-2 bg-indigo-500 rounded-full shrink-0"></span>
                            <span><strong>Critical Evaluation:</strong> Identifying hallucinations, bias, and logic gaps.</span>
                         </li>
                         <li className="flex gap-3">
                            <span className="w-1.5 h-1.5 mt-2 bg-indigo-500 rounded-full shrink-0"></span>
                            <span><strong>Ethical Judgment:</strong> Weighing fairness, integrity, and social impact.</span>
                         </li>
                         <li className="flex gap-3">
                            <span className="w-1.5 h-1.5 mt-2 bg-indigo-500 rounded-full shrink-0"></span>
                            <span><strong>Decision Ownership:</strong> Taking responsibility and reflecting on choices.</span>
                         </li>
                    </ul>
                </section>

                <div className="grid sm:grid-cols-2 gap-6">
                    {/* Research Questions */}
                    <section>
                         <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2 flex items-center gap-2">
                            <HelpCircle size={16} className="text-amber-500" /> 
                            Key Questions
                        </h4>
                        <ul className="space-y-1.5 text-sm text-slate-600">
                            <li className="flex gap-2"><span className="text-amber-400">•</span> Competencies for AI decision-making</li>
                            <li className="flex gap-2"><span className="text-amber-400">•</span> Learner-AI interaction patterns</li>
                            <li className="flex gap-2"><span className="text-amber-400">•</span> Impact on agency & quality</li>
                        </ul>
                    </section>
                    
                    {/* Methods */}
                    <section>
                         <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2 flex items-center gap-2">
                            <FlaskConical size={16} className="text-emerald-500" /> 
                            Methods
                        </h4>
                        <ul className="space-y-1.5 text-sm text-slate-600">
                            <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong>Phase 1:</strong> Concept & Expert Review</li>
                            <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong>Phase 2:</strong> Pilot (Debate/Scenarios)</li>
                            <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong>Phase 3:</strong> Mixed-method Analysis</li>
                        </ul>
                    </section>
                </div>
                
                {/* Expected Contributions */}
                 <section className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                    <Target size={20} className="text-blue-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-800">
                        <strong>Expected Contribution:</strong> Establishing a shift from "task completion" to "decision capability", providing a practical framework for educators and evidence for responsible AI integration.
                    </div>
                 </section>
            </div>
        )
    },
    {
        title: "Instructional Model: Learn to Decide",
        icon: FileCheck,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        tag: "IRB Required",
        content: (
            <div className="space-y-6 pt-2 animate-fade-in">
                <div className="h-px bg-slate-100 w-full my-4"></div>

                {/* Background */}
                <section>
                     <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-2 flex items-center gap-2">
                        <History size={16} className="text-slate-400" />
                        Background & Rationale
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                        Generative AI tools are rapidly entering education, but preservice teachers often struggle with shallow decision-making and over-reliance.
                        There is a growing need for an <strong>instructional model</strong> that supports informed, responsible, and pedagogically sound decisions with AI.
                    </p>
                </section>

                {/* Purpose */}
                <section className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <HelpCircle size={16} className="text-indigo-500" />
                        Research Purpose & Questions
                    </h4>
                    <p className="text-sm text-slate-700 mb-3">
                        To develop a "Learn to Decide (with AI)" instructional model and design principles for teacher education.
                    </p>
                    <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex gap-2 items-start"><span className="text-indigo-500 font-bold shrink-0">Q1.</span> <span>Core components and instructional phases of the model.</span></li>
                        <li className="flex gap-2 items-start"><span className="text-indigo-500 font-bold shrink-0">Q2.</span> <span>Design principles for effective decision-making with AI.</span></li>
                        <li className="flex gap-2 items-start"><span className="text-indigo-500 font-bold shrink-0">Q3.</span> <span>Perceived feasibility and utility by preservice teachers.</span></li>
                    </ul>
                </section>

                {/* Methods (DBR) */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <FlaskConical size={16} className="text-emerald-500" />
                        Methodology: Design-Based Research
                    </h4>
                    <div className="relative pl-4 border-l-2 border-emerald-100 space-y-6">
                        <div className="relative">
                            <span className="absolute -left-[21px] top-0 w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold ring-4 ring-white">1</span>
                            <h5 className="text-sm font-bold text-slate-800">Model Drafting</h5>
                            <p className="text-xs text-slate-500 mt-1">Literature review, expert feedback, and creation of pilot materials (activity sheets, reflection guides).</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[21px] top-0 w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold ring-4 ring-white">2</span>
                            <h5 className="text-sm font-bold text-slate-800">Pilot Implementation (March 2026)</h5>
                            <div className="text-xs text-slate-600 mt-1 bg-emerald-50/50 p-2 rounded border border-emerald-100">
                                <strong>Context:</strong> SNU Preservice Teachers (3 classes, ~20-30 students each).<br/>
                                <strong>Format:</strong> 1-3 sessions (60-90m) integrated into coursework.<br/>
                                <strong>Activities:</strong> Goal ID, AI generation, Evaluation, Justification.
                            </div>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[21px] top-0 w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-[10px] font-bold ring-4 ring-white">3</span>
                            <h5 className="text-sm font-bold text-slate-800">Analysis & Refinement</h5>
                            <p className="text-xs text-slate-500 mt-1">Data: Artifacts, Surveys, Observations. Analysis: Qualitative coding & descriptive stats.</p>
                        </div>
                    </div>
                </section>

                {/* Outcomes */}
                 <section className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <Target size={16} className="text-amber-500" />
                        Expected Outcomes & Significance
                    </h4>
                     <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-emerald-500 shrink-0"/> <span>Actionable instructional model (phases & supports)</span></li>
                        <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-emerald-500 shrink-0"/> <span>Practical design principles for classroom use</span></li>
                        <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-emerald-500 shrink-0"/> <span>Pilot-tested learning materials</span></li>
                        <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-emerald-500 shrink-0"/> <span>Emphasis on decision-making over tool use</span></li>
                    </ul>
                 </section>
            </div>
        )
    },
    {
        title: "LLM Agents for Instructional Design",
        icon: Bot,
        color: "text-purple-600",
        bg: "bg-purple-50",
        tag: "IRB Required",
        content: (
            <div className="space-y-6 pt-2 animate-fade-in">
                <div className="h-px bg-slate-100 w-full my-4"></div>

                {/* Purpose */}
                <section className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <div className="flex items-start gap-4">
                        <div className="p-2 bg-purple-100 text-purple-600 rounded-lg shrink-0">
                            <Bot size={20} />
                        </div>
                        <div>
                             <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-1">
                                Design-Based Research Plan
                            </h4>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                To design, develop, and evaluate an LLM-based agent that supports instructional designers, testing its impact on performance and generating design principles.
                            </p>
                        </div>
                    </div>
                </section>

                 {/* RQs */}
                 <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <HelpCircle size={16} className="text-indigo-500" />
                        Research Questions
                    </h4>
                    <ul className="space-y-3">
                         <li className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-sm text-slate-700">
                            <strong className="text-indigo-600 block text-xs uppercase mb-1">RQ 1. Impact</strong>
                            To what extent does the agent improve quality and efficiency?
                         </li>
                         <li className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-sm text-slate-700">
                            <strong className="text-indigo-600 block text-xs uppercase mb-1">RQ 2. Design Elements</strong>
                            Which agent affordances most influence effectiveness?
                         </li>
                         <li className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-sm text-slate-700">
                            <strong className="text-indigo-600 block text-xs uppercase mb-1">RQ 3. Group Differences</strong>
                            Are there differences between with-agent vs. without-agent groups?
                         </li>
                    </ul>
                </section>

                {/* Methods */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4 flex items-center gap-2">
                        <GitMerge size={16} className="text-slate-400" />
                        DBR Iterations
                    </h4>
                    <div className="relative border-l-2 border-slate-200 pl-6 space-y-8 ml-2">
                        <div className="relative">
                            <span className="absolute -left-[31px] top-0 w-6 h-6 rounded-full bg-white border-2 border-slate-300 text-slate-400 flex items-center justify-center text-xs font-bold">0</span>
                            <h5 className="font-bold text-slate-800 text-sm">Phase 0: Needs Analysis</h5>
                            <p className="text-xs text-slate-500 mt-1">Interviews with ID professionals & artifact analysis to define scenarios and rubrics.</p>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[31px] top-0 w-6 h-6 rounded-full bg-purple-100 border-2 border-purple-500 text-purple-600 flex items-center justify-center text-xs font-bold">1</span>
                            <h5 className="font-bold text-slate-800 text-sm">Iteration 1</h5>
                            <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] font-medium text-center text-slate-600">
                                <span className="bg-slate-100 p-1 rounded">Design & Dev</span>
                                <span className="bg-purple-50 p-1 rounded text-purple-700">Test (Pilot)</span>
                                <span className="bg-slate-100 p-1 rounded">Revision</span>
                            </div>
                        </div>
                        <div className="relative">
                            <span className="absolute -left-[31px] top-0 w-6 h-6 rounded-full bg-white border-2 border-slate-300 text-slate-400 flex items-center justify-center text-xs font-bold">2</span>
                            <h5 className="font-bold text-slate-800 text-sm">Iteration 2</h5>
                             <p className="text-xs text-slate-500 mt-1">Refine agent, compare outcomes, and identify key drivers of effectiveness.</p>
                        </div>
                    </div>
                </section>

                {/* Data Collection */}
                <section className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                        <div className="flex items-center gap-2 mb-2 text-blue-700 font-bold text-xs uppercase">
                            <BarChart3 size={14} /> Quantitative
                        </div>
                        <ul className="space-y-1 text-xs text-slate-600">
                            <li>• Output quality scores</li>
                            <li>• Time-on-task</li>
                            <li>• Efficiency metrics</li>
                        </ul>
                    </div>
                    <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                        <div className="flex items-center gap-2 mb-2 text-amber-700 font-bold text-xs uppercase">
                            <MessageSquare size={14} /> Qualitative
                        </div>
                        <ul className="space-y-1 text-xs text-slate-600">
                            <li>• Interviews (Trust/Load)</li>
                            <li>• Interaction logs</li>
                            <li>• Case-based analysis</li>
                        </ul>
                    </div>
                </section>

                 {/* Outcomes */}
                 <section className="bg-slate-900 text-slate-300 p-5 rounded-xl shadow-lg">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wide mb-3 flex items-center gap-2">
                        <Sparkles size={16} className="text-purple-400" />
                        Expected Outcomes
                    </h4>
                    <div className="space-y-2 text-sm">
                        <p className="flex gap-2"><span className="text-purple-400">1.</span> LLM Agent Design Framework for ID support.</p>
                        <p className="flex gap-2"><span className="text-purple-400">2.</span> Empirical evidence on quality & efficiency.</p>
                        <p className="flex gap-2"><span className="text-purple-400">3.</span> Practical design principles (affordances).</p>
                    </div>
                 </section>
            </div>
        )
    },
    {
        title: "Rubric-Based LLM Feedback",
        icon: FileText,
        color: "text-amber-600",
        bg: "bg-amber-50",
        content: (
            <div className="space-y-6 pt-2 animate-fade-in">
                <div className="h-px bg-slate-100 w-full my-4"></div>

                {/* Meta Info */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-sm mb-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2">
                         <div><span className="text-slate-500">Title:</span> <span className="font-semibold text-slate-800">Enhancing Pedagogical Alignment through Rubric-Based LLM Feedback</span></div>
                         <div><span className="text-slate-500">Project:</span> <span className="font-semibold text-amber-600">ExplainIt</span></div>
                         <div><span className="text-slate-500">Author:</span> <span className="font-semibold text-slate-800">Yeil Jeong</span></div>
                    </div>
                </div>

                {/* Research Gap */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <Unplug size={16} className="text-red-500" />
                        Research Gap
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                             <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Empirical Gap</h5>
                             <p className="text-sm text-slate-600 leading-relaxed">
                                Previous studies focused on clicker/MCQ formats without addressing qualitative reasoning changes. Initial ExplainIt studies missed how feedback aligned with instructional objectives.
                             </p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border border-slate-200">
                             <h5 className="text-xs font-bold text-slate-500 uppercase mb-2">Theoretical Gap</h5>
                             <p className="text-sm text-slate-600 leading-relaxed">
                                LLM feedback is often answer-centric and lacks pedagogical alignment. Limited discussion in CS education on achieving this alignment.
                             </p>
                        </div>
                    </div>
                </section>

                {/* Research Design */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <HelpCircle size={16} className="text-indigo-500" />
                        Research Questions (Tentative)
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700 list-disc list-inside bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <li>How does rubric-based LLM feedback influence response quality vs. simple correctness feedback?</li>
                        <li>How does feedback reflecting rubric dimensions (accuracy, reasoning, communication) promote learning progression?</li>
                        <li>What are the qualitative/structural differences between human and LLM feedback?</li>
                    </ul>
                </section>

                {/* Experimental Conditions */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <FlaskConical size={16} className="text-emerald-500" />
                        Experimental Conditions
                    </h4>
                    <div className="overflow-hidden rounded-xl border border-slate-200">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-semibold">
                                <tr>
                                    <th className="px-4 py-2 border-r border-slate-200 w-16 text-center">#</th>
                                    <th className="px-4 py-2">Condition Description</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white">
                                <tr>
                                    <td className="px-4 py-3 text-center font-bold text-emerald-600 bg-emerald-50/30 border-r border-slate-100">1</td>
                                    <td className="px-4 py-3 text-slate-600">Simple result feedback (Correct / Partially Correct / Incorrect)</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-center font-bold text-emerald-600 bg-emerald-50/30 border-r border-slate-100">2</td>
                                    <td className="px-4 py-3 text-slate-600">Result + Generic adaptive feedback generated by LLM</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 text-center font-bold text-emerald-600 bg-emerald-50/30 border-r border-slate-100">3</td>
                                    <td className="px-4 py-3 text-slate-800 font-medium">Rubric-based LLM feedback reflecting Concept Accuracy, Reasoning Quality, and Scientific Communication</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                 {/* Rubric Dimensions */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <Scale size={16} className="text-blue-500" />
                        Rubric Dimensions
                    </h4>
                     <div className="grid sm:grid-cols-2 gap-3">
                        {[
                            { title: "Concept Accuracy", desc: "Correct understanding and application of key concepts" },
                            { title: "Reasoning Quality", desc: "Logical justification, causal coherence, and consistency" },
                            { title: "Scientific Communication", desc: "Appropriate language, clarity, and structural coherence" },
                            { title: "Ethical & Societal Awareness", desc: "Recognition of ethical risks (Supplemented)" }
                        ].map((item, i) => (
                            <div key={i} className="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                                <h5 className="text-xs font-bold text-blue-700 uppercase mb-1">{item.title}</h5>
                                <p className="text-xs text-slate-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Discussion Points */}
                <section className="bg-amber-50 rounded-xl p-5 border border-amber-100">
                    <h4 className="text-sm font-bold text-amber-800 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <MessageSquare size={16} className="text-amber-600" />
                        Discussion Points
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700">
                        <li className="flex gap-2">
                            <span className="text-amber-400 font-bold">•</span>
                            <span><strong>Focus:</strong> Perceptions vs. Empirical effectiveness?</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-amber-400 font-bold">•</span>
                            <span><strong>Novelty:</strong> Embedding student personas? Comparing Human vs. LLM feedback reliability?</span>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-amber-400 font-bold">•</span>
                            <span><strong>Format:</strong> Fixed response format vs. Flexible natural feedback?</span>
                        </li>
                    </ul>
                </section>
            </div>
        )
    },
    {
        title: "Platform Studies of GenAI Tools",
        icon: MonitorPlay,
        color: "text-rose-600",
        bg: "bg-rose-50",
        content: (
            <div className="space-y-6 pt-2 animate-fade-in">
                <div className="h-px bg-slate-100 w-full my-4"></div>

                {/* Title & Context */}
                <section className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                     <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Research Title</h4>
                     <p className="text-sm font-bold text-slate-900 mb-4 leading-relaxed">
                        Generative AI in Education Through the Lens of Platform Studies: A Systematic Literature Review
                     </p>
                     
                     <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 bg-white px-2 py-1 rounded border border-slate-200">
                            <MonitorPlay size={14} className="text-rose-500" />
                            Context: Higher Education
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 bg-white px-2 py-1 rounded border border-slate-200">
                             <Layers size={14} className="text-rose-500" />
                             Framework: Platform Studies (Bogost & Montfort, 2009)
                        </div>
                     </div>
                </section>

                {/* Purpose */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <Target size={16} className="text-indigo-500" />
                        Research Purpose
                    </h4>
                     <ul className="space-y-2 text-sm text-slate-600">
                        <li className="flex gap-2"><span className="text-indigo-400 font-bold">1.</span> <span>Analyze trends and biases in GenAI educational tool development.</span></li>
                        <li className="flex gap-2"><span className="text-indigo-400 font-bold">2.</span> <span>Identify missing areas across technological, social, and political axes.</span></li>
                        <li className="flex gap-2"><span className="text-indigo-400 font-bold">3.</span> <span>Propose a balanced framework for tool development.</span></li>
                    </ul>
                </section>

                {/* RQs */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <HelpCircle size={16} className="text-amber-500" />
                        Research Questions
                    </h4>
                    <div className="space-y-3">
                        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-sm text-slate-700">
                            <strong className="text-amber-600 block text-xs uppercase mb-1">RQ 1. Conceptualization</strong>
                            How are generative AI–based educational tools conceptualized and developed through the lens of platform studies?
                        </div>
                        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm text-sm text-slate-700">
                             <strong className="text-amber-600 block text-xs uppercase mb-1">RQ 2. User Studies</strong>
                            To what extent are these conceptual dimensions (the three platform axes) reflected in actual user studies?
                        </div>
                    </div>
                </section>

                {/* Procedure */}
                <section>
                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                        <GitMerge size={16} className="text-slate-400" />
                        Review Procedure
                    </h4>
                    <div className="flex flex-col gap-2">
                        {[
                            "Protocol Establishment",
                            "Literature Search",
                            "Screening & Deduping",
                            "Codebook Development (3 Axes)",
                            "Data Extraction",
                            "Analysis",
                            "Synthesis"
                        ].map((step, i) => (
                             <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                                <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-[10px] font-bold shrink-0">{i+1}</span>
                                <span>{step}</span>
                             </div>
                        ))}
                    </div>
                </section>
                
                {/* Criteria */}
                <section className="grid sm:grid-cols-2 gap-4">
                     <div className="border border-emerald-100 bg-emerald-50/30 rounded-xl p-4">
                        <h5 className="text-xs font-bold text-emerald-700 uppercase mb-3 flex items-center gap-2">
                            <CheckCircle2 size={14} /> Inclusion Criteria
                        </h5>
                        <ul className="space-y-2 text-xs text-slate-600">
                            <li className="flex gap-2">▪ Focused on GenAI tool development</li>
                            <li className="flex gap-2">▪ Includes user study/evaluation</li>
                            <li className="flex gap-2">▪ Higher education context</li>
                            <li className="flex gap-2">▪ English, Published ≥ 2022</li>
                        </ul>
                     </div>
                     <div className="border border-rose-100 bg-rose-50/30 rounded-xl p-4">
                        <h5 className="text-xs font-bold text-rose-700 uppercase mb-3 flex items-center gap-2">
                            <AlertCircle size={14} /> Exclusion Criteria
                        </h5>
                        <ul className="space-y-2 text-xs text-slate-600">
                            <li className="flex gap-2">▪ Simple application/use reports</li>
                            <li className="flex gap-2">▪ Performance benchmarking only</li>
                            <li className="flex gap-2">▪ Non-formal education</li>
                            <li className="flex gap-2">▪ Reviews, editorials, essays</li>
                        </ul>
                     </div>
                </section>
            </div>
        )
    }
  ];

  return (
    <div className="animate-fade-in">
        <Header 
            title="2026 AECT Proposals" 
            subtitle="Brainstorming and concepts for the upcoming conference"
            icon={Sparkles}
            color="text-amber-600"
            bg="bg-amber-50"
        />
        
        <div className="grid md:grid-cols-2 gap-6 items-start">
            {proposals.map((item, index) => {
                const isExpanded = expandedIndex === index;
                
                return (
                <div 
                    key={index} 
                    className={`bg-white rounded-2xl p-6 border transition-all duration-300 cursor-pointer
                        ${isExpanded 
                            ? 'border-amber-300 shadow-lg ring-1 ring-amber-100 md:col-span-2' 
                            : 'border-slate-200 shadow-sm hover:shadow-lg hover:border-amber-200'
                        }
                    `}
                    onClick={() => toggleExpand(index)}
                >
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                             <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-xl flex items-center justify-center shrink-0`}>
                                <item.icon size={24} />
                             </div>
                             <div>
                                <h3 className={`text-lg font-bold leading-snug pr-8 ${isExpanded ? 'text-slate-900' : 'text-slate-800'}`}>
                                    {item.title}
                                </h3>
                                {item.tag && !isExpanded && (
                                     <span className="inline-flex items-center gap-1.5 px-2 py-0.5 mt-2 bg-red-50 text-red-600 rounded-full text-[10px] font-bold border border-red-100 uppercase tracking-wide">
                                        <AlertCircle size={10} />
                                        {item.tag}
                                     </span>
                                )}
                             </div>
                        </div>
                        <div className={`text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-amber-500' : ''}`}>
                            <ChevronDown size={20} />
                        </div>
                    </div>
                    
                    {/* Tag when expanded */}
                     {item.tag && isExpanded && (
                         <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold border border-red-100 uppercase tracking-wide">
                            <AlertCircle size={12} />
                            {item.tag}
                         </div>
                    )}

                    <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                        {item.content || (
                             <div className="pt-6 pb-2 text-center text-slate-400 italic text-sm">
                                Content details coming soon...
                             </div>
                        )}
                    </div>
                </div>
            )})}
            
            {/* Add New Placeholder - Only show if not expanding a full width item covering this slot */}
            <button className="bg-slate-50 rounded-2xl p-6 border border-dashed border-slate-300 hover:bg-slate-100 hover:border-slate-400 transition-all flex flex-col items-center justify-center text-center group min-h-[160px]">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-slate-400 group-hover:text-blue-600 shadow-sm mb-3 transition-colors">
                    <Sparkles size={18} />
                </div>
                <span className="text-sm font-semibold text-slate-500 group-hover:text-slate-700">Add New Idea</span>
            </button>
        </div>
    </div>
  );
};

const AectMenu: React.FC = () => {
    return (
        <div className="animate-fade-in space-y-8">
            <Header 
                title="AECT Ideas" 
                subtitle="Manage conference presentations and proposals"
                icon={Lightbulb}
                color="text-amber-600"
                bg="bg-amber-50"
            />
            <div className="grid md:grid-cols-2 gap-8">
                <Link to="/research/ideas/past" className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-xl hover:shadow-purple-100/50 hover:border-purple-200 transition-all duration-300 relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-40 h-40 bg-purple-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                     <div className="relative z-10">
                        <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                            <History size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Past AECT Presentations</h3>
                        <p className="text-slate-500 mb-8">Archive of previous conference contributions and slide decks.</p>
                        <span className="inline-flex items-center text-sm font-bold text-purple-600 group-hover:translate-x-1 transition-transform">
                            View Archive <ChevronRight size={16} className="ml-1" />
                        </span>
                     </div>
                </Link>

                <Link to="/research/ideas/2026" className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-xl hover:shadow-amber-100/50 hover:border-amber-200 transition-all duration-300 relative overflow-hidden">
                     <div className="absolute top-0 right-0 w-40 h-40 bg-amber-50 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                     <div className="relative z-10">
                        <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                            <Sparkles size={32} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">2026 AECT Proposals</h3>
                        <p className="text-slate-500 mb-8">Brainstorming, frameworks, and upcoming study proposals.</p>
                        <span className="inline-flex items-center text-sm font-bold text-amber-600 group-hover:translate-x-1 transition-transform">
                            View Proposals <ChevronRight size={16} className="ml-1" />
                        </span>
                     </div>
                </Link>
            </div>
        </div>
    );
};

const ResearchMenu: React.FC = () => {
  const menuItems = [
    {
      title: 'Overview',
      description: 'Mission, approach, and core interests',
      icon: FileText,
      path: '/research/overview',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      hoverBorder: 'hover:border-blue-200'
    },
    {
      title: 'Recent Update',
      description: 'Publications and conference presentations',
      icon: Activity,
      path: '/research/update',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      hoverBorder: 'hover:border-emerald-200'
    },
    {
      title: 'AECT Ideas',
      description: 'Brainstorming and past presentations',
      icon: Lightbulb,
      path: '/research/ideas',
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      hoverBorder: 'hover:border-amber-200'
    }
  ];

  return (
    <div className="animate-fade-in space-y-8">
       <Header 
        title="Research" 
        subtitle="Select a section to view details"
        icon={BookOpen}
        color="text-slate-600"
        bg="bg-slate-100"
      />
      <div className="grid md:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <Link 
            key={item.title}
            to={item.path}
            className={`group bg-white rounded-2xl p-8 border border-slate-200 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${item.hoverBorder}`}
          >
             <div className={`w-14 h-14 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
                <item.icon size={28} />
             </div>
             <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-slate-700">{item.title}</h3>
             <p className="text-slate-500 leading-relaxed">
                {item.description}
             </p>
             <div className="mt-6 flex items-center text-sm font-semibold text-slate-400 group-hover:text-slate-900 transition-colors">
                <span>Enter Section</span>
                <ChevronRight size={16} className="ml-1" />
             </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// --- Main Export ---

export const Research: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  if (path.includes('overview')) return <ResearchOverview />;
  if (path.includes('update')) return <ResearchUpdate />;
  
  // Logic for AECT Ideas sub-pages
  if (path.includes('ideas/past')) return <AectPast />;
  if (path.includes('ideas/2026')) return <Aect2026 />;
  
  // If exact match for ideas, show the menu
  if (path === '/research/ideas' || path === '/research/ideas/') return <AectMenu />;

  return <ResearchMenu />;
};