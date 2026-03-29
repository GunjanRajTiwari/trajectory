import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  BookOpen, 
  CheckCircle2, 
  Lock, 
  PlayCircle, 
  Sparkles, 
  Loader2,
  ChevronRight,
  Zap,
  Target,
  Trophy,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

export default function Learning() {
  const navigate = useNavigate();
  const { selectedPivot, lessons, setLessons, currentDay, setCurrentDay } = useStore();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedLessonIndex, setSelectedLessonIndex] = useState<number | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<'correct' | 'incorrect' | null>(null);

  useEffect(() => {
    if (selectedPivot && lessons.length === 0) {
      fetchLessons();
    }
  }, [selectedPivot]);

  const fetchLessons = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/generate-lesson', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selectedPivot,
          missingSkills: selectedPivot?.missingSkills,
        }),
      });
      if (!response.ok) throw new Error('Failed to generate lessons');
      const data = await response.json();
      setLessons(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuizSubmit = () => {
    if (selectedLessonIndex !== null && quizAnswer === lessons[selectedLessonIndex].quickQuiz.correctAnswer) {
      setQuizFeedback('correct');
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0052ff', '#f5ff7d', '#a9cdd3']
      });
      
      setTimeout(() => {
        if (selectedLessonIndex === currentDay && currentDay < 4) {
          setCurrentDay(currentDay + 1);
        }
        setSelectedLessonIndex(null);
        setQuizAnswer(null);
        setQuizFeedback(null);
      }, 2000);
    } else {
      setQuizFeedback('incorrect');
      setTimeout(() => setQuizFeedback(null), 1000);
    }
  };

  if (!selectedPivot) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="glass-card rounded-3xl p-12 text-center max-w-md border border-outline-variant">
          <h2 className="text-3xl font-bold mb-4">No pathway selected</h2>
          <Button 
            onClick={() => navigate('/dashboard')} 
            className="w-full h-14 bg-primary-container text-white hover:bg-primary-container/90 rounded-2xl font-bold"
          >
            Return to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-12">
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-label uppercase tracking-widest">
                Upskilling Path
              </div>
              <span className="text-on-surface-variant text-xs font-label">Day {currentDay + 1} of 5</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
              The <span className="text-primary">Growth</span> Track
            </h1>
            <p className="text-on-surface-variant text-lg">
              Mastering <span className="text-on-surface font-bold">{selectedPivot.targetRole}</span>
            </p>
          </div>
          <Button 
            variant="outline" 
            className="h-14 px-8 rounded-2xl border-outline-variant hover:bg-surface-container-high"
            onClick={() => navigate('/dashboard')}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Dashboard
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Path Column */}
          <div className="lg:col-span-4 relative py-8">
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-surface-container-highest -translate-x-1/2 rounded-full" />
            
            <div className="space-y-16 relative">
              {[0, 1, 2, 3, 4].map((idx) => {
                const isLocked = idx > currentDay;
                const isCompleted = idx < currentDay;
                const isCurrent = idx === currentDay;
                const lesson = lessons[idx];

                return (
                  <div key={idx} className="flex flex-col items-center group">
                    <motion.button
                      whileHover={!isLocked ? { scale: 1.1 } : {}}
                      onClick={() => !isLocked && setSelectedLessonIndex(idx)}
                      className={cn(
                        "w-20 h-20 rounded-3xl flex items-center justify-center text-2xl font-bold transition-all duration-500 border-4 z-10 relative",
                        isLocked 
                          ? "bg-surface-container-low text-on-surface-variant border-outline-variant cursor-not-allowed" 
                          : isCompleted 
                            ? "bg-primary-container text-white border-primary-container shadow-lg shadow-primary-container/20" 
                            : "bg-surface-container-highest text-primary border-primary ring-8 ring-primary/10 shadow-xl shadow-primary/20"
                      )}
                    >
                      {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : `0${idx + 1}`}
                      {isCurrent && (
                        <div className="absolute -inset-2 rounded-[2rem] border-2 border-primary animate-ping opacity-20" />
                      )}
                    </motion.button>
                    <span className={cn(
                      "mt-4 text-[10px] font-label uppercase tracking-widest text-center max-w-[100px]",
                      isLocked ? "text-on-surface-variant" : "text-on-surface font-bold"
                    )}>
                      {lesson?.title || `Module 0${idx + 1}`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-8 space-y-8">
            {isLoading ? (
              <div className="glass-card rounded-3xl p-12 border border-outline-variant space-y-6">
                <Skeleton className="h-8 w-1/3" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-14 w-full" />
              </div>
            ) : lessons[currentDay] ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card rounded-3xl p-10 border border-outline-variant relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-primary-container flex items-center justify-center text-4xl shadow-lg shadow-primary-container/20">
                      {lessons[currentDay].emoji}
                    </div>
                    <div>
                      <p className="text-xs font-label uppercase tracking-widest text-primary mb-1">Active Module</p>
                      <h3 className="text-3xl font-bold">{lessons[currentDay].title}</h3>
                    </div>
                  </div>

                  <div className="space-y-6 mb-10">
                    <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant">
                      <p className="text-on-surface-variant leading-relaxed text-lg italic">
                        "{lessons[currentDay].conceptSummary}"
                      </p>
                    </div>
                  </div>

                  <Button 
                    className="h-16 px-10 bg-primary-container text-white hover:bg-primary-container/90 rounded-2xl font-bold text-lg shadow-xl shadow-primary-container/20 transition-all flex items-center gap-3 group/btn"
                    onClick={() => setSelectedLessonIndex(currentDay)}
                  >
                    Take Quiz
                    <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ) : null}

            {/* Bento Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="glass-card rounded-3xl p-6 border border-outline-variant flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Flame className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="text-2xl font-bold">4</span>
                </div>
                <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Weekly Momentum</p>
              </div>

              <div className="glass-card rounded-3xl p-6 border border-outline-variant flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-2xl font-bold">1,240</span>
                </div>
                <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Skill Points</p>
              </div>

              <div className="glass-card rounded-3xl p-6 border border-outline-variant flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-tertiary" />
                  </div>
                  <span className="text-2xl font-bold">02</span>
                </div>
                <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Next Milestone</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quiz Dialog */}
      <Dialog open={selectedLessonIndex !== null} onOpenChange={(open) => !open && setSelectedLessonIndex(null)}>
        <DialogContent className="max-w-2xl p-0 overflow-hidden border-outline-variant bg-surface-container-lowest rounded-[2rem] shadow-2xl">
          {selectedLessonIndex !== null && lessons[selectedLessonIndex] && (
            <div className="flex flex-col h-[80vh]">
              <div className="p-10 bg-surface-container-low border-b border-outline-variant relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                <DialogHeader className="relative z-10">
                  <div className="text-5xl mb-6">{lessons[selectedLessonIndex].emoji}</div>
                  <DialogTitle className="text-3xl font-bold tracking-tight">{lessons[selectedLessonIndex].title}</DialogTitle>
                  <DialogDescription className="text-on-surface-variant font-label uppercase tracking-widest text-xs mt-2">
                    Module 0{selectedLessonIndex + 1} • Knowledge Check
                  </DialogDescription>
                </DialogHeader>
              </div>

              <div className="flex-grow overflow-y-auto p-10 space-y-10">
                <section className="space-y-8">
                  <div className="flex items-center gap-3 text-primary">
                    <PlayCircle className="w-5 h-5" />
                    <h3 className="text-xs font-label uppercase tracking-widest">Quick Quiz</h3>
                  </div>
                  <div className="space-y-8">
                    <p className="text-2xl font-bold leading-tight">{lessons[selectedLessonIndex].quickQuiz.question}</p>
                    <RadioGroup value={quizAnswer || ''} onValueChange={setQuizAnswer} className="grid gap-4">
                      {lessons[selectedLessonIndex].quickQuiz.options.map((option, oIdx) => (
                        <div key={oIdx} className="flex items-center">
                          <RadioGroupItem value={option} id={`opt-${oIdx}`} className="sr-only" />
                          <Label 
                            htmlFor={`opt-${oIdx}`}
                            className={cn(
                              "flex-grow p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 font-bold text-sm",
                              quizAnswer === option 
                                ? "border-primary bg-primary/10 text-primary shadow-lg shadow-primary/10" 
                                : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-outline-variant/80 hover:bg-surface-container-high"
                            )}
                          >
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </section>
              </div>

              <div className="p-10 bg-surface-container-low border-t border-outline-variant flex justify-end gap-4">
                <Button variant="ghost" onClick={() => setSelectedLessonIndex(null)} className="font-bold text-on-surface-variant hover:text-on-surface">Dismiss</Button>
                <motion.div
                  animate={quizFeedback === 'correct' ? { scale: [1, 1.05, 1] } : {}}
                >
                  <Button 
                    disabled={!quizAnswer || quizFeedback === 'correct'}
                    className={cn(
                      "px-10 h-14 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl transition-all",
                      quizFeedback === 'correct' 
                        ? "bg-secondary text-secondary-foreground hover:bg-secondary/90" 
                        : "bg-primary-container text-white hover:bg-primary-container/90 shadow-primary-container/20"
                    )}
                    onClick={handleQuizSubmit}
                  >
                    {quizFeedback === 'correct' ? 'Verified ✨' : 'Verify Knowledge'}
                  </Button>
                </motion.div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
