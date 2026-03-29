import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, BookOpen, CheckCircle2, Lock, PlayCircle, Sparkles, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Skeleton } from '@/components/ui/skeleton';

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
        colors: ['#6366f1', '#10b981', '#f59e0b']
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
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Card className="p-10 text-center border-slate-200 shadow-xl max-w-md">
          <CardTitle className="text-2xl font-bold text-slate-800 mb-4">No pathway selected</CardTitle>
          <Button onClick={() => navigate('/dashboard')} className="w-full bg-indigo-600 hover:bg-indigo-700">Return to Dashboard</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <Button 
          variant="ghost" 
          className="group text-slate-500 hover:text-slate-900 font-bold text-xs uppercase tracking-widest"
          onClick={() => navigate('/dashboard')}
        >
          <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Dashboard
        </Button>

        <header className="space-y-6 text-center">
          <div className="flex items-center justify-center gap-3 text-indigo-600">
            <Sparkles className="w-6 h-6" />
            <h2 className="text-xs font-black uppercase tracking-[0.3em]">Your Personalized Path</h2>
          </div>
          <h1 className="text-5xl font-black tracking-tight text-slate-800 leading-tight">
            Mastering <span className="text-indigo-600">{selectedPivot.targetRole}</span>
          </h1>
          <div className="max-w-md mx-auto space-y-3">
            <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <span>Path Progress</span>
              <span>{Math.round((currentDay / 5) * 100)}%</span>
            </div>
            <Progress value={(currentDay / 5) * 100} className="h-2.5 bg-slate-100" />
          </div>
        </header>

        {isLoading ? (
          <div className="space-y-12 py-10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-center gap-8">
                <Skeleton className="w-24 h-24 rounded-full" />
                <Skeleton className="h-10 w-48 rounded-xl" />
              </div>
            ))}
          </div>
        ) : (
          <div className="relative py-12">
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1.5 bg-slate-100 -translate-x-1/2 rounded-full" />

            <div className="space-y-20 relative">
              {lessons.map((lesson, idx) => {
                const isLocked = idx > currentDay;
                const isCompleted = idx < currentDay;
                const isCurrent = idx === currentDay;

                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`flex items-center justify-center ${idx % 2 === 0 ? 'md:justify-start md:pl-20' : 'md:justify-end md:pr-20'}`}
                  >
                    <div className="relative group">
                      <button
                        disabled={isLocked}
                        onClick={() => setSelectedLessonIndex(idx)}
                        className={`
                          w-28 h-28 rounded-[2.5rem] flex items-center justify-center text-4xl shadow-xl transition-all duration-500 border-4
                          ${isLocked ? 'bg-slate-100 text-slate-300 border-slate-50 cursor-not-allowed' : 
                            isCompleted ? 'bg-emerald-500 text-white border-emerald-400 hover:scale-110 shadow-emerald-100' : 
                            'bg-indigo-600 text-white border-indigo-400 hover:scale-110 ring-[12px] ring-indigo-50 shadow-indigo-100'}
                        `}
                      >
                        {isCompleted ? <CheckCircle2 className="w-12 h-12" /> : isLocked ? <Lock className="w-10 h-10" /> : lesson.emoji}
                      </button>
                      
                      <div className={`
                        absolute top-1/2 -translate-y-1/2 whitespace-nowrap px-6 py-3 rounded-2xl shadow-xl border border-slate-100 bg-white font-black text-xs uppercase tracking-widest
                        ${idx % 2 === 0 ? 'left-full ml-10' : 'right-full mr-10'}
                        ${isLocked ? 'text-slate-300' : 'text-slate-700'}
                      `}>
                        Day {idx + 1}: {lesson.title}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Lesson Dialog */}
        <Dialog open={selectedLessonIndex !== null} onOpenChange={(open) => !open && setSelectedLessonIndex(null)}>
          <DialogContent className="max-w-2xl p-0 overflow-hidden border-none rounded-[2.5rem] shadow-2xl">
            {selectedLessonIndex !== null && (
              <div className="flex flex-col h-[85vh]">
                <div className="bg-slate-900 p-10 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                  <DialogHeader className="relative z-10">
                    <div className="text-5xl mb-6 drop-shadow-lg">{lessons[selectedLessonIndex].emoji}</div>
                    <DialogTitle className="text-3xl font-black tracking-tight leading-tight">{lessons[selectedLessonIndex].title}</DialogTitle>
                    <DialogDescription className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs mt-2">
                      Day {selectedLessonIndex + 1} • Knowledge Module
                    </DialogDescription>
                  </DialogHeader>
                </div>

                <div className="flex-grow overflow-y-auto p-10 space-y-10 bg-white">
                  <section className="space-y-5">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-indigo-500" />
                      The Concept
                    </h3>
                    <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 text-lg text-slate-700 leading-relaxed font-medium">
                      "{lessons[selectedLessonIndex].conceptSummary}"
                    </div>
                  </section>

                  <section className="space-y-8">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                      <PlayCircle className="w-4 h-4 text-indigo-500" />
                      Quick Quiz
                    </h3>
                    <div className="space-y-6">
                      <p className="text-xl font-bold text-slate-800 leading-snug">{lessons[selectedLessonIndex].quickQuiz.question}</p>
                      <RadioGroup value={quizAnswer || ''} onValueChange={setQuizAnswer} className="grid gap-4">
                        {lessons[selectedLessonIndex].quickQuiz.options.map((option, oIdx) => (
                          <div key={oIdx} className="flex items-center">
                            <RadioGroupItem value={option} id={`opt-${oIdx}`} className="sr-only" />
                            <Label 
                              htmlFor={`opt-${oIdx}`}
                              className={`flex-grow p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 font-bold text-sm ${quizAnswer === option ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md' : 'border-slate-100 bg-slate-50 text-slate-600 hover:border-slate-200 hover:bg-white'}`}
                            >
                              {option}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  </section>
                </div>

                <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-4">
                  <Button variant="ghost" onClick={() => setSelectedLessonIndex(null)} className="font-bold text-slate-400 hover:text-slate-600">Dismiss</Button>
                  <motion.div
                    animate={quizFeedback === 'correct' ? { scale: [1, 1.05, 1] } : {}}
                  >
                    <Button 
                      disabled={!quizAnswer || quizFeedback === 'correct'}
                      className={`px-10 h-14 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl transition-all ${quizFeedback === 'correct' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-100'}`}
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
    </div>
  );
}
