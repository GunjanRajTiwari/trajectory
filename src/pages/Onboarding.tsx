import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { motion } from 'motion/react';
import { Loader2, Upload, FileText, User, Briefcase, Code, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Onboarding() {
  const navigate = useNavigate();
  const { setUserProfile, setAnalysisResult, setLoading, isLoading } = useStore();
  const [activeTab, setActiveTab] = useState<'upload' | 'manual'>('manual');
  const [formData, setFormData] = useState({
    name: '',
    currentRole: '',
    skills: '',
    experience: '',
  });

  const handleGenerate = async () => {
    if (!formData.name || !formData.currentRole) return;

    setLoading(true);
    const profile = {
      ...formData,
      skills: formData.skills.split(',').map(s => s.trim()),
    };

    setUserProfile(profile);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile: profile }),
      });

      if (!response.ok) throw new Error('Failed to analyze');

      const data = await response.json();
      setAnalysisResult(data);
      navigate('/dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 overflow-y-auto p-8 lg:p-12">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-label uppercase tracking-widest">
                AI Career Analysis
              </div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Discover Your <span className="text-primary">AI-Proof</span> Trajectory
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-on-surface-variant max-w-2xl"
            >
              Map your professional journey against the evolving AI landscape. Upload your resume or enter your details to begin.
            </motion.p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-8">
              {/* Tabs */}
              <div className="flex p-1 bg-surface-container-low rounded-2xl border border-outline-variant w-fit">
                <button
                  onClick={() => setActiveTab('upload')}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-200",
                    activeTab === 'upload' ? "bg-surface-container-high text-on-surface shadow-sm" : "text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  <Upload className="w-4 h-4" />
                  <span className="font-medium">Upload Resume</span>
                </button>
                <button
                  onClick={() => setActiveTab('manual')}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 rounded-xl transition-all duration-200",
                    activeTab === 'manual' ? "bg-surface-container-high text-on-surface shadow-sm" : "text-on-surface-variant hover:text-on-surface"
                  )}
                >
                  <FileText className="w-4 h-4" />
                  <span className="font-medium">Manual Entry</span>
                </button>
              </div>

              {activeTab === 'upload' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="border-2 border-dashed border-outline-variant rounded-3xl p-12 flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container-high transition-all cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Drop your resume here</h3>
                  <p className="text-on-surface-variant text-center max-w-xs mb-8">
                    PDF, DOCX, or TXT supported. Max file size 5MB.
                  </p>
                  <Button variant="outline" className="rounded-xl px-8">Select File</Button>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass-card rounded-3xl p-8 border border-outline-variant space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Full Name</Label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                        <Input
                          placeholder="Jane Doe"
                          className="pl-12 h-14 bg-surface-container-lowest border-outline-variant rounded-xl focus:ring-primary"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Current Job Title</Label>
                      <div className="relative">
                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
                        <Input
                          placeholder="Senior Product Designer"
                          className="pl-12 h-14 bg-surface-container-lowest border-outline-variant rounded-xl focus:ring-primary"
                          value={formData.currentRole}
                          onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Current Skills</Label>
                    <div className="relative">
                      <Code className="absolute left-4 top-4 w-4 h-4 text-on-surface-variant" />
                      <Textarea
                        placeholder="React, UI Design, Product Strategy..."
                        className="pl-12 min-h-[100px] bg-surface-container-lowest border-outline-variant rounded-xl focus:ring-primary pt-3"
                        value={formData.skills}
                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Experience Summary</Label>
                    <Textarea
                      placeholder="Briefly describe your career journey..."
                      className="min-h-[140px] bg-surface-container-lowest border-outline-variant rounded-xl focus:ring-primary p-4"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    />
                  </div>

                  <Button
                    className="w-full h-16 text-lg font-bold bg-primary-container text-white hover:bg-primary-container/90 rounded-2xl shadow-xl shadow-primary-container/20 transition-all group"
                    onClick={handleGenerate}
                    disabled={isLoading || !formData.name || !formData.currentRole}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                        Running AI Analysis...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-3 h-5 w-5 group-hover:animate-pulse" />
                        Generate Career Trajectory
                      </>
                    )}
                  </Button>
                </motion.div>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="glass-card rounded-3xl p-6 border border-outline-variant">
                <h4 className="text-sm font-label uppercase tracking-widest text-primary mb-4">Why Trajectory?</h4>
                <ul className="space-y-4">
                  {[
                    { title: 'AI Risk Assessment', desc: 'Identify which of your skills are most at risk of automation.' },
                    { title: 'Strategic Pivots', desc: 'Discover adjacent roles that leverage your existing strengths.' },
                    { title: 'Personalized Learning', desc: 'Get a 5-day micro-syllabus to bridge your skill gaps.' },
                  ].map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-sm">{item.title}</p>
                        <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl p-6 bg-secondary/10 border border-secondary/20">
                <p className="text-xs font-label uppercase tracking-widest text-secondary mb-2">Beta Feature</p>
                <p className="text-sm font-medium leading-relaxed">
                  Our AI model has been updated with the latest 2026 market data for high-accuracy projections.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
  );
}
