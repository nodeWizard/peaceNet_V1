import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, BookOpen, Video, FileText, ArrowRight, Play, CheckCircle, ChevronLeft, ChevronRight, Award, X, AlertCircle, Share2 } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { clsx } from 'clsx';
import { toast } from 'sonner';

// --- Types & Mock Data ---

type Resource = {
  id: number;
  type: 'Article' | 'Video' | 'Guide';
  title: string;
  author: string;
  readTime: string;
  category: string;
  image: string | null;
};

type Slide = {
  title: string;
  content: string;
  image?: string;
};

type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

type Chapter = {
  id: number;
  title: string;
  duration: string;
  slides: Slide[];
  quiz: QuizQuestion;
};

type Module = {
  id: number;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  progress: number;
  totalChapters: number;
  chapters: Chapter[];
  image: string;
};

const MODULES: Module[] = [
  {
    id: 1,
    title: 'Digital Citizenship 101',
    description: 'Learn the fundamentals of being a responsible and safe digital citizen.',
    level: 'Beginner',
    progress: 0,
    totalChapters: 3,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    chapters: [
      {
        id: 101,
        title: 'Understanding Digital Footprints',
        duration: '5 min',
        slides: [
          { title: 'What is a Digital Footprint?', content: 'Every interaction you have online leaves a trace. This includes posts, comments, likes, and even browsing history.' },
          { title: 'Active vs. Passive', content: 'Active footprints are what you intentionally share. Passive footprints are collected without your direct knowledge, like IP addresses.' },
          { title: 'Why it Matters', content: 'Your digital footprint can affect your reputation, future job prospects, and personal security.' },
          { title: 'Managing Your Trace', content: 'Regularly auditing your social media privacy settings and deleting unused accounts can help manage your footprint.' },
          { title: 'The Permanence of the Web', content: 'Once something is online, it can be archived or screenshotted. Thinking before you post is the best defense.' }
        ],
        quiz: {
          question: 'Which of the following is an example of an "Active" digital footprint?',
          options: ['Your IP address', 'A comment you posted on a video', 'Your search history', 'Cookies saved by a website'],
          correctIndex: 1
        }
      },
      {
        id: 102,
        title: 'The Psychology of Online Interactions',
        duration: '7 min',
        slides: [
          { title: 'The Disinhibition Effect', content: 'People often say things online they wouldn\'t say in person because they feel anonymous and detached.' },
          { title: 'Empathy Deficit', content: 'Without facial expressions and tone of voice, it is harder to empathize with others online.' },
          { title: 'Anonymity and Accountability', content: 'The feeling of being hidden can lead to both positive (sharing secrets) and negative (harassment) behaviors.' },
          { title: 'The Role of Social Cues', content: 'Digital communication lacks the subtle cues like body language that help us navigate social situations safely.' },
          { title: 'Building Digital Empathy', content: 'To counter the empathy deficit, try to visualize the person behind the screen before responding.' }
        ],
        quiz: {
          question: 'What is the "Online Disinhibition Effect"?',
          options: ['Feeling shy online', 'Acting with less restraint online than in person', 'Being addicted to social media', 'Forgetting passwords'],
          correctIndex: 1
        }
      },
      {
        id: 103,
        title: 'Responsible Content Sharing',
        duration: '6 min',
        slides: [
          { title: 'Verifying Information', content: 'Before sharing news or claims, check multiple sources to ensure they are accurate and not misinformation.' },
          { title: 'The Impact of Sharing', content: 'Sharing harmful content, even as a joke, can perpetuate hate speech and hurt individuals or groups.' },
          { title: 'Copyright and Ethics', content: 'Respect intellectual property by giving credit to original creators and not claiming their work as your own.' },
          { title: 'Positive Digital Presence', content: 'Use your platform to spread kindness, support causes you believe in, and build a positive community.' },
          { title: 'Identifying "Bait"', content: 'Learn to recognize clickbait and rage-bait designed to provoke emotional reactions and spread quickly.' }
        ],
        quiz: {
          question: 'What is the best way to prevent spreading misinformation?',
          options: ['Share everything you find interesting', 'Only read headlines', 'Verify info with multiple reliable sources', 'Believe everything your friends share'],
          correctIndex: 2
        }
      }
    ]
  },
  {
    id: 2,
    title: 'Countering Hate Speech',
    description: 'Strategies to identify, report, and de-escalate hateful content.',
    level: 'Intermediate',
    progress: 0,
    totalChapters: 4,
    image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800',
    chapters: [
      {
        id: 201,
        title: 'Identifying Hate Speech',
        duration: '8 min',
        slides: [
          { title: 'Legal vs. Ethical Definitions', content: 'While legal definitions vary, hate speech generally targets identity traits like race, religion, or gender.' },
          { title: 'Coded Language', content: 'Many online groups use dog whistles or coded language to hide hateful intent from automated filters.' },
          { title: 'Context Matters', content: 'The same words can be academic or hateful depending on who says them and why.' },
          { title: 'The Escalation Ladder', content: 'Bias often starts small and can escalate into dehumanization and violence if left unchecked.' },
          { title: 'Reporting Mechanisms', content: 'Most platforms have tools to report hate speech. Knowing how to use them is crucial for community safety.' }
        ],
        quiz: {
          question: 'What is "Coded Language" in the context of online hate?',
          options: ['Programming code', 'Encrypted messages', 'Words used to hide hateful intent', 'Special fonts'],
          correctIndex: 2
        }
      }
    ]
  }
];

const RESOURCES: Resource[] = [
  {
    id: 1,
    type: 'Article',
    title: 'Understanding Cyberbullying: A Guide for Parents and Teens',
    author: 'Dr. Sarah Jenkins',
    readTime: '5 min read',
    category: 'Research',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    type: 'Video',
    title: 'How to Respond to Hate Speech Online',
    author: 'Digital Peace Initiative',
    readTime: '10 min watch',
    category: 'Tutorial',
    image: 'https://images.unsplash.com/photo-1616133321649-d29ebc595799?auto=format&fit=crop&q=80&w=1080'
  },
  {
    id: 3,
    type: 'Guide',
    title: 'Setting Boundaries on Social Media',
    author: 'Wellness Collective',
    readTime: '3 min read',
    category: 'Self-Care',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    type: 'Article',
    title: 'The Impact of Online Hate on Mental Health',
    author: 'Euro-Med Health Forum',
    readTime: '8 min read',
    category: 'Research',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    type: 'Article',
    title: 'Digital Resilience in the Mediterranean Context',
    author: 'PeaceNet Research',
    readTime: '12 min read',
    category: 'Regional',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    type: 'Guide',
    title: 'The Psychology of Cyber-Victimization',
    author: 'Academic Journal of Tech',
    readTime: '20 min read',
    category: 'Scientific Paper',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 7,
    type: 'Article',
    title: 'My Journey Through Online Harassment',
    author: 'Elena Rossi',
    readTime: '4 min read',
    category: 'Blog',
    image: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&q=80&w=800'
  }
];

// --- Components ---

function Certificate({ module, userName, score, onShare, onClose }: { module: Module; userName: string; score: string; onShare: () => void; onClose: () => void }) {
   return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center bg-stone-900/80 backdrop-blur-sm p-4">
         <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white w-full max-w-2xl rounded-[2rem] overflow-hidden shadow-2xl relative"
         >
            <div className="absolute top-6 right-6">
               <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-stone-400" />
               </button>
            </div>

            <div className="p-12 text-center">
               <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
                  <Award className="w-12 h-12 text-emerald-600" />
               </div>
               
               <h3 className="text-emerald-600 font-bold tracking-widest uppercase text-sm mb-4">Certificate of Completion</h3>
               <h2 className="text-4xl font-serif font-bold text-stone-900 mb-6 italic">PeaceNet Academy</h2>
               
               <div className="space-y-6 mb-12">
                  <p className="text-stone-500 uppercase tracking-wide text-xs">This is to certify that</p>
                  <p className="text-3xl font-bold text-stone-800 border-b-2 border-emerald-100 inline-block px-8 pb-2">{userName}</p>
                  <p className="text-stone-500 leading-relaxed max-w-md mx-auto">
                     Has successfully completed all chapters of the <strong>"{module.title}"</strong> module, demonstrating commitment to digital peace and responsible citizenship.
                  </p>
               </div>

               <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
                  <div className="text-center">
                     <p className="text-[10px] text-stone-400 uppercase font-bold mb-1">Final Score</p>
                     <p className="text-2xl font-bold text-emerald-600">{score}</p>
                  </div>
                  <div className="h-8 w-px bg-stone-100 hidden md:block" />
                  <div className="text-center">
                     <p className="text-[10px] text-stone-400 uppercase font-bold mb-1">Date Issued</p>
                     <p className="text-xl font-bold text-stone-800">{new Date().toLocaleDateString()}</p>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                     onClick={onShare}
                     className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-200"
                  >
                     <Share2 className="w-5 h-5" /> Share Achievement
                  </button>
                  <button 
                     onClick={onClose}
                     className="flex-1 px-8 py-4 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold rounded-2xl transition-all"
                  >
                     Back to Modules
                  </button>
               </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-400 via-emerald-600 to-emerald-400" />
         </motion.div>
      </div>
   );
}

function ModuleCard({ module, onClick }: { module: Module; onClick: () => void }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white rounded-2xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="h-40 overflow-hidden relative">
        <ImageWithFallback src={module.image} alt={module.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-stone-900">
           {module.level}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-stone-900 mb-2">{module.title}</h3>
        <p className="text-sm text-stone-500 mb-4 line-clamp-2">{module.description}</p>
        <div className="flex items-center justify-between text-xs text-stone-400">
           <span>{module.totalChapters} Chapters</span>
           <span className="flex items-center gap-1 text-emerald-600 font-medium">
             Start Learning <ArrowRight className="w-3 h-3" />
           </span>
        </div>
        {/* Progress Bar */}
        <div className="mt-4 w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
           <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${module.progress}%` }} />
        </div>
      </div>
    </motion.div>
  );
}

function ChapterPlayer({ chapter, onClose, onComplete }: { chapter: Chapter; onClose: () => void; onComplete: () => void }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const totalSlides = chapter.slides.length;

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(curr => curr + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handlePrev = () => {
    if (showQuiz) {
       setShowQuiz(false);
    } else if (currentSlide > 0) {
      setCurrentSlide(curr => curr - 1);
    }
  };

  const handleQuizSubmit = () => {
     if (selectedOption === chapter.quiz.correctIndex) {
        setIsCorrect(true);
        toast.success("Correct! Well done.");
        // We'll show a "Success" UI before closing
     } else {
        setIsCorrect(false);
        toast.error("Not quite. Check the explanation below.");
     }
  };

  const getExplanation = () => {
     if (chapter.id === 101) return "Posts and comments are active footprints because you intentionally create them. IP addresses and cookies are usually passive.";
     if (chapter.id === 102) return "The disinhibition effect describes how people feel more free to act out online due to perceived anonymity.";
     return "Review the chapter content to find the correct answer.";
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 backdrop-blur-md p-4">
       <motion.div 
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         className="bg-white w-full max-w-4xl h-[650px] rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden relative"
       >
          <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors">
             <X className="w-5 h-5 text-stone-600" />
          </button>

          {/* Sidebar Navigation */}
          <div className="hidden md:flex flex-col w-64 bg-stone-50 border-r border-stone-100 p-6">
             <h3 className="font-bold text-stone-900 mb-6">{chapter.title}</h3>
             <div className="space-y-2">
                {chapter.slides.map((_, idx) => (
                   <div key={idx} className={clsx("flex items-center gap-3 p-2 rounded-lg text-sm transition-all", currentSlide === idx && !showQuiz ? "bg-white shadow-sm text-emerald-600 font-medium" : "text-stone-500")}>
                      <div className={clsx("w-6 h-6 rounded-full flex items-center justify-center text-xs", currentSlide === idx && !showQuiz ? "bg-emerald-100" : "bg-stone-200")}>
                         {idx + 1}
                      </div>
                      <span>Part {idx + 1}</span>
                   </div>
                ))}
                <div className={clsx("flex items-center gap-3 p-2 rounded-lg text-sm transition-all", showQuiz ? "bg-white shadow-sm text-emerald-600 font-medium" : "text-stone-500")}>
                   <div className={clsx("w-6 h-6 rounded-full flex items-center justify-center text-xs", showQuiz ? "bg-emerald-100" : "bg-stone-200")}>
                      <Award className="w-3 h-3" />
                   </div>
                   <span>Quiz</span>
                </div>
             </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col p-8 md:p-12 relative overflow-y-auto">
             <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
                <AnimatePresence mode='wait'>
                   {!showQuiz ? (
                      <motion.div 
                         key={currentSlide}
                         initial={{ opacity: 0, x: 20 }}
                         animate={{ opacity: 1, x: 0 }}
                         exit={{ opacity: 0, x: -20 }}
                         className="space-y-6"
                      >
                         <span className="text-emerald-600 font-bold tracking-wide uppercase text-sm">Part {currentSlide + 1} of {totalSlides}</span>
                         <h2 className="text-3xl md:text-4xl font-bold text-stone-900">{chapter.slides[currentSlide].title}</h2>
                         <p className="text-lg text-stone-600 leading-relaxed">{chapter.slides[currentSlide].content}</p>
                      </motion.div>
                   ) : (
                      <motion.div 
                         key="quiz"
                         initial={{ opacity: 0, scale: 0.9 }}
                         animate={{ opacity: 1, scale: 1 }}
                         className="space-y-6"
                      >
                         {isCorrect === true ? (
                            <motion.div 
                               initial={{ opacity: 0, scale: 0.8 }}
                               animate={{ opacity: 1, scale: 1 }}
                               className="text-center py-8"
                            >
                               <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                  <CheckCircle className="w-12 h-12 text-emerald-600" />
                               </div>
                               <h2 className="text-3xl font-bold text-stone-900 mb-2">Excellent!</h2>
                               <p className="text-stone-500 mb-8">You've mastered this chapter. You're ready for the next one!</p>
                               <button 
                                  onClick={onComplete}
                                  className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                                >
                                  {/* User said: "not keep knowledge its moving to the next chapter" */}
                                  Continue to Next Step
                                </button>
                            </motion.div>
                         ) : (
                            <>
                               <div className="flex items-center gap-3 text-emerald-600 mb-2">
                                  <Award className="w-8 h-8" />
                                  <h2 className="text-2xl font-bold">Knowledge Check</h2>
                               </div>
                               <h3 className="text-xl font-medium text-stone-900">{chapter.quiz.question}</h3>
                               <div className="space-y-3">
                                  {chapter.quiz.options.map((option, idx) => (
                                     <button 
                                        key={idx}
                                        onClick={() => { setSelectedOption(idx); setIsCorrect(null); }}
                                        className={clsx(
                                           "w-full p-4 rounded-xl border-2 text-left transition-all",
                                           selectedOption === idx 
                                              ? (isCorrect === false ? "border-red-500 bg-red-50 text-red-900" : "border-emerald-500 bg-emerald-50 text-stone-900")
                                              : "border-stone-100 hover:border-emerald-200 bg-white"
                                        )}
                                     >
                                        <div className="flex justify-between items-center">
                                           <span>{option}</span>
                                           {isCorrect === false && idx === chapter.quiz.correctIndex && (
                                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                                           )}
                                        </div>
                                     </button>
                                  ))}
                               </div>
                               
                               {isCorrect === false && (
                                  <motion.div 
                                     initial={{ opacity: 0, height: 0 }}
                                     animate={{ opacity: 1, height: 'auto' }}
                                     className="bg-red-50 p-4 rounded-xl border border-red-100"
                                  >
                                     <p className="text-xs text-red-900 font-bold mb-1 flex items-center gap-1">
                                        <AlertCircle className="w-3.5 h-3.5" /> Explanation:
                                     </p>
                                     <p className="text-xs text-red-700">{getExplanation()}</p>
                                  </motion.div>
                               )}

                               <button 
                                  onClick={handleQuizSubmit}
                                  disabled={selectedOption === null || isCorrect === true}
                                  className="w-full py-3 bg-stone-900 text-white font-medium rounded-xl hover:bg-stone-800 disabled:opacity-50 transition-all"
                               >
                                  {isCorrect === false ? 'Try Again' : 'Check Answer'}
                               </button>
                            </>
                         )}
                      </motion.div>
                   )}
                </AnimatePresence>
             </div>

             {/* Footer Controls */}
             <div className="mt-8 flex items-center justify-between border-t border-stone-100 pt-6">
                <button 
                   onClick={handlePrev}
                   disabled={currentSlide === 0 && !showQuiz}
                   className="flex items-center gap-2 text-stone-500 hover:text-stone-900 disabled:opacity-30 font-medium"
                >
                   <ChevronLeft className="w-5 h-5" /> Previous
                </button>
                
                {!showQuiz && (
                   <div className="flex gap-1">
                      {chapter.slides.map((_, i) => (
                         <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === currentSlide ? 'bg-emerald-600 w-4' : 'bg-stone-200'}`} />
                      ))}
                      <div className="w-2 h-2 rounded-full bg-stone-200" /> {/* Quiz dot */}
                   </div>
                )}

                {!showQuiz && (
                   <button 
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium transition-all shadow-sm"
                   >
                      Next <ChevronRight className="w-4 h-4" />
                   </button>
                )}
             </div>
          </div>
       </motion.div>
    </div>
  );
}

export function EducationalHub() {
  const [activeTab, setActiveTab] = useState<'Modules' | 'Resources'>('Modules');
  const [activeModule, setActiveModule] = useState<Module | null>(null);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResourceType, setSelectedResourceType] = useState<string>('All');
  const [viewingResource, setViewingResource] = useState<Resource | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  
  const userName = localStorage.getItem('peacenet_user_name') || 'Guest User';

  const handleChapterComplete = () => {
      if (!activeModule || !activeChapter) return;

      const currentChapterIndex = activeModule.chapters.findIndex(c => c.id === activeChapter.id);
      
      if (currentChapterIndex < activeModule.chapters.length - 1) {
         // Move to next chapter
         const nextChapter = activeModule.chapters[currentChapterIndex + 1];
         setActiveChapter(nextChapter);
         toast.success(`Chapter ${currentChapterIndex + 1} completed! Moving to Chapter ${currentChapterIndex + 2}.`);
      } else {
         // Module complete!
         setActiveChapter(null);
         setShowCertificate(true);
         toast.success("Congratulations! You've completed the entire module.");
      }
  };

  const handleShareCertificate = () => {
     const url = window.location.href + "/certificate/" + activeModule?.id;
     navigator.clipboard.writeText(url);
     toast.success("Certificate link copied to clipboard!");
  };

  const filteredResources = RESOURCES.filter(res => {
     const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           res.author.toLowerCase().includes(searchQuery.toLowerCase());
     const matchesType = selectedResourceType === 'All' || res.type === selectedResourceType;
     return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Education Hub</h1>
          <p className="text-stone-500">Master digital citizenship through interactive modules and expert resources.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-stone-200">
         {['Modules', 'Resources'].map((tab) => (
            <button
               key={tab}
               onClick={() => { setActiveTab(tab as any); setActiveModule(null); setViewingResource(null); }}
               className={clsx(
                  "pb-3 text-sm font-medium transition-all relative",
                  activeTab === tab ? "text-emerald-600" : "text-stone-500 hover:text-stone-800"
               )}
            >
               {tab}
               {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />}
            </button>
         ))}
      </div>

      {activeTab === 'Modules' ? (
        activeModule ? (
           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <button onClick={() => setActiveModule(null)} className="flex items-center gap-2 text-stone-500 hover:text-stone-900 text-sm font-medium">
                 <ChevronLeft className="w-4 h-4" /> Back to Modules
              </button>
              
              <div className="bg-white p-8 rounded-3xl border border-stone-100 flex flex-col md:flex-row gap-8 items-start shadow-sm">
                 <div className="w-full md:w-1/3 aspect-video rounded-2xl overflow-hidden shadow-md">
                    <ImageWithFallback src={activeModule.image} alt={activeModule.title} className="w-full h-full object-cover" />
                 </div>
                 <div className="flex-1">
                    <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase rounded-lg mb-3">
                       {activeModule.level}
                    </div>
                    <h2 className="text-3xl font-bold text-stone-900 mb-3">{activeModule.title}</h2>
                    <p className="text-stone-600 leading-relaxed mb-6">{activeModule.description}</p>
                    <div className="flex items-center gap-4 text-sm text-stone-500 mb-6">
                       <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {activeModule.chapters.length} Chapters</span>
                       <span className="flex items-center gap-1"><Award className="w-4 h-4" /> Certificate on Completion</span>
                    </div>
                 </div>
              </div>

              <h3 className="text-xl font-bold text-stone-900">Chapters</h3>
              <div className="space-y-4">
                 {activeModule.chapters.length > 0 ? (
                    activeModule.chapters.map((chapter) => (
                       <div key={chapter.id} className="bg-white p-6 rounded-2xl border border-stone-100 flex items-center justify-between hover:border-emerald-200 transition-all shadow-sm">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                                <Play className="w-4 h-4 ml-0.5" />
                             </div>
                             <div>
                                <h4 className="font-bold text-stone-900">{chapter.title}</h4>
                                <span className="text-xs text-stone-500">{chapter.duration} • Quiz included</span>
                             </div>
                          </div>
                          <button 
                             onClick={() => setActiveChapter(chapter)}
                             className="px-4 py-2 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors"
                          >
                             Start
                          </button>
                       </div>
                    ))
                 ) : (
                    <div className="text-center py-12 bg-stone-50 rounded-2xl border border-stone-100 border-dashed">
                       <p className="text-stone-400">Content coming soon for this module.</p>
                    </div>
                 )}
              </div>
           </motion.div>
        ) : (
           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MODULES.map(module => (
                 <ModuleCard key={module.id} module={module} onClick={() => setActiveModule(module)} />
              ))}
           </div>
        )
      ) : (
        /* Resources View */
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
               <div className="flex-1 flex gap-4 items-center bg-white p-3.5 px-5 rounded-2xl border border-stone-100 shadow-sm w-full">
                  <Search className="w-5 h-5 text-stone-400" />
                  <input 
                     type="text" 
                     placeholder="Search articles, whitepapers, blogs..." 
                     className="flex-1 bg-transparent outline-none text-stone-800 placeholder-stone-400"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                  />
               </div>
               <div className="flex gap-2 bg-stone-100 p-1 rounded-xl">
                  {['All', 'Article', 'Video', 'Guide'].map(type => (
                     <button
                        key={type}
                        onClick={() => setSelectedResourceType(type)}
                        className={clsx(
                           "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                           selectedResourceType === type ? "bg-white text-stone-900 shadow-sm" : "text-stone-500 hover:text-stone-700"
                        )}
                     >
                        {type}s
                     </button>
                  ))}
               </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
               {filteredResources.map((resource) => (
                  <motion.div 
                     key={resource.id}
                     whileHover={{ y: -4 }}
                     className="bg-white rounded-2xl border border-stone-100 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col h-full group"
                  >
                     {resource.image ? (
                        <div className="h-48 overflow-hidden relative">
                           <ImageWithFallback src={resource.image} alt={resource.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                     ) : (
                        <div className="h-48 bg-stone-100 flex items-center justify-center">
                           <FileText className="w-12 h-12 text-stone-300" />
                        </div>
                     )}
                     <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 mb-3">
                           <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded-md">{resource.category}</span>
                           <span className="text-[10px] font-bold text-stone-400 flex items-center gap-1 uppercase tracking-wider">
                              {resource.type === 'Video' ? <Video className="w-3 h-3" /> : <FileText className="w-3 h-3" />}
                              {resource.readTime}
                           </span>
                        </div>
                        <h3 className="text-lg font-bold text-stone-900 mb-2 line-clamp-2">{resource.title}</h3>
                        <p className="text-sm text-stone-500 mb-4">{resource.author}</p>
                        <div className="mt-auto pt-4 border-t border-stone-50">
                           <button 
                              onClick={() => setViewingResource(resource)}
                              className="text-emerald-600 text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all"
                           >
                              {resource.type === 'Video' ? 'Watch Now' : 'Read Now'} <ArrowRight className="w-4 h-4" />
                           </button>
                        </div>
                     </div>
                  </motion.div>
               ))}
               
               {filteredResources.length === 0 && (
                  <div className="col-span-full py-20 text-center bg-stone-50 rounded-3xl border border-stone-100 border-dashed">
                     <Search className="w-12 h-12 text-stone-200 mx-auto mb-4" />
                     <p className="text-stone-500 font-medium">No resources found matching your search.</p>
                     <button onClick={() => { setSearchQuery(''); setSelectedResourceType('All'); }} className="text-emerald-600 text-sm font-bold mt-2 hover:underline">Clear all filters</button>
                  </div>
               )}
            </div>
        </div>
      )}

      {/* Resource Detail Modal */}
      <AnimatePresence>
         {viewingResource && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
               <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
                  onClick={() => setViewingResource(null)}
               />
               <motion.div 
                  initial={{ opacity: 0, y: 50 }} 
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 50 }}
                  className="bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl overflow-hidden relative z-10 flex flex-col"
               >
                  <button onClick={() => setViewingResource(null)} className="absolute top-4 right-4 z-20 p-2 bg-white/80 hover:bg-white rounded-full shadow-md text-stone-600 transition-all">
                     <X className="w-5 h-5" />
                  </button>
                  
                  <div className="flex-1 overflow-y-auto">
                     <div className="h-64 relative">
                        <ImageWithFallback src={viewingResource.image || ''} alt={viewingResource.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                     </div>
                     
                     <div className="p-8 md:p-12 -mt-12 relative bg-white rounded-t-3xl">
                        <div className="flex items-center gap-3 mb-6">
                           <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold uppercase rounded-lg">{viewingResource.category}</span>
                           <span className="text-stone-400 text-sm">• {viewingResource.readTime}</span>
                        </div>
                        
                        <h2 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">{viewingResource.title}</h2>
                        <div className="flex items-center gap-3 mb-8 pb-8 border-b border-stone-100">
                           <div className="w-10 h-10 bg-stone-100 rounded-full flex items-center justify-center font-bold text-stone-500">
                              {viewingResource.author.charAt(0)}
                           </div>
                           <div>
                              <p className="text-sm font-bold text-stone-900">{viewingResource.author}</p>
                              <p className="text-xs text-stone-500">Published in PeaceNet Insights</p>
                           </div>
                        </div>
                        
                        <div className="prose prose-stone max-w-none text-stone-600 leading-relaxed space-y-6">
                           <p className="text-lg font-medium text-stone-800 italic">
                              "In an era where digital presence is synonymous with identity, understanding the mechanisms of online interaction is no longer optional—it is essential for mental well-being."
                           </p>
                           <p>
                              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                           </p>
                           <h3 className="text-xl font-bold text-stone-900 pt-4">Key Takeaways</h3>
                           <ul className="list-disc pl-5 space-y-2">
                              <li>Establishing clear boundaries is the first step to digital peace.</li>
                              <li>Muting and blocking are proactive tools, not signs of weakness.</li>
                              <li>Seeking support from communities like PeaceNet can accelerate healing.</li>
                           </ul>
                           <p>
                              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                           </p>
                        </div>
                     </div>
                  </div>
                  
                  <div className="p-6 bg-stone-50 border-t border-stone-100 flex justify-between items-center">
                     <p className="text-xs text-stone-500">Thank you for reading this resource.</p>
                     <button className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-md">
                        Share Article <Share2 className="w-4 h-4" />
                     </button>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
         {activeChapter && (
            <ChapterPlayer 
               key={activeChapter.id}
               chapter={activeChapter} 
               onClose={() => setActiveChapter(null)} 
               onComplete={handleChapterComplete}
            />
         )}
         {showCertificate && activeModule && (
            <Certificate 
               module={activeModule}
               userName={userName}
               score="100%"
               onShare={handleShareCertificate}
               onClose={() => setShowCertificate(false)}
            />
         )}
      </AnimatePresence>
    </div>
  );
}
