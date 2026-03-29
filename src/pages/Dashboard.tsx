import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Brain, 
  Briefcase, 
  Download, 
  ShieldAlert, 
  Sparkles, 
  TrendingUp, 
  Target, 
  Zap,
  ChevronRight,
  Info
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '@/lib/utils';

const salaryData = [
  { year: '2024', current: 85000, projected: 85000 },
  { year: '2025', current: 88000, projected: 95000 },
  { year: '2026', current: 91000, projected: 115000 },
  { year: '2027', current: 94000, projected: 145000 },
  { year: '2028', current: 97000, projected: 185000 },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { analysisResult, userProfile, setSelectedPivot } = useStore();

  if (!analysisResult) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="glass-card rounded-3xl p-12 text-center max-w-md border border-outline-variant">
          <div className="w-20 h-20 bg-surface-container-high rounded-3xl flex items-center justify-center mx-auto mb-8 border border-outline-variant">
            <Briefcase className="w-10 h-10 text-on-surface-variant" />
          </div>
          <h2 className="text-3xl font-bold mb-4">No analysis found</h2>
          <p className="text-on-surface-variant mb-10 leading-relaxed">
            Please complete your professional profile to generate your AI-powered career trajectory.
          </p>
          <Button 
            onClick={() => navigate('/')} 
            className="w-full h-14 bg-primary-container text-white hover:bg-primary-container/90 rounded-2xl font-bold"
          >
            Return to Onboarding
          </Button>
        </div>
      </div>
    );
  }

  const handleStartPathway = (pivot: any) => {
    setSelectedPivot(pivot);
    navigate('/learning');
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 lg:p-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 mb-2">
              <div className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-label uppercase tracking-widest">
                Real-time Analysis
              </div>
              <span className="text-on-surface-variant text-xs font-label">Last updated: Today, 10:41 AM</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Career <span className="text-primary">Intelligence</span>
            </h1>
            <p className="text-on-surface-variant text-lg">
              Strategic roadmap for <span className="text-on-surface font-bold">{userProfile?.name}</span>
            </p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="h-14 px-8 rounded-2xl border-outline-variant hover:bg-surface-container-high">
              <Download className="w-5 h-5 mr-2" />
              Export PDF
            </Button>
            <Button className="h-14 px-8 rounded-2xl bg-primary-container text-white hover:bg-primary-container/90 shadow-xl shadow-primary-container/20">
              Share Profile
            </Button>
          </div>
        </header>

        {/* Top Stats Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Threat Level */}
          <div className="lg:col-span-4 glass-card rounded-3xl p-8 border border-outline-variant flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-right from-error to-transparent opacity-50" />
            <div className="relative w-48 h-48 mb-6">
              <div className="absolute inset-0 rounded-full radial-progress-threat" />
              <div className="absolute inset-4 rounded-full bg-surface-container-lowest flex flex-col items-center justify-center text-center">
                <span className="text-5xl font-black tracking-tighter text-error">{analysisResult.riskScore}%</span>
                <span className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mt-1">Threat Level</span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-2">Automation Risk</h3>
            <p className="text-on-surface-variant text-sm text-center leading-relaxed">
              Your current role has a high vulnerability to large language model integration.
            </p>
            <button className="mt-6 text-primary text-xs font-label uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
              View Detailed Breakdown <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card rounded-3xl p-8 border border-outline-variant flex flex-col justify-between group hover:border-primary/50 transition-all">
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Brain className="w-7 h-7 text-primary" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-1">Analyzed Skills</p>
                  <p className="text-3xl font-bold">128</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-on-surface-variant">Skill Resilience</span>
                  <span className="text-primary font-bold">82%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full w-[82%] bg-primary rounded-full" />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl p-8 border border-outline-variant flex flex-col justify-between group hover:border-secondary/50 transition-all">
              <div className="flex justify-between items-start mb-8">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-7 h-7 text-secondary" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-1">Market Demand</p>
                  <p className="text-3xl font-bold text-secondary">High</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                <Zap className="w-4 h-4 text-secondary" />
                <span>+14% growth in adjacent sectors</span>
              </div>
            </div>

            <div className="md:col-span-2 glass-card rounded-3xl p-8 border border-outline-variant flex items-center justify-between bg-gradient-to-right from-primary/5 to-transparent">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-surface-container-highest flex items-center justify-center border border-outline-variant">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-bold">Suggested Pathways</h4>
                  <p className="text-on-surface-variant">We've identified 14 new roles that match your profile.</p>
                </div>
              </div>
              <Button className="h-12 px-6 rounded-xl bg-surface-container-highest border border-outline-variant hover:bg-surface-container-highest/80">
                Explore All
              </Button>
            </div>
          </div>
        </div>

        {/* Adjacent Pivots */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-container flex items-center justify-center shadow-lg shadow-primary-container/20">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-3xl font-bold">Adjacent <span className="text-primary">Pivots</span></h2>
            </div>
            <div className="hidden md:flex items-center gap-2 text-on-surface-variant text-xs font-label uppercase tracking-widest">
              <Info className="w-4 h-4" />
              Based on your skill overlap
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {analysisResult.adjacentPivots.map((pivot, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="glass-card h-full rounded-3xl p-8 border border-outline-variant hover:border-primary/50 transition-all duration-500 flex flex-col relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4">
                    <div className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-label uppercase tracking-widest">
                      {pivot.matchPercentage}% Match
                    </div>
                  </div>
                  
                  <div className="w-14 h-14 rounded-2xl bg-surface-container-high flex items-center justify-center mb-6 group-hover:bg-primary-container group-hover:text-white transition-all duration-300">
                    <Briefcase className="w-7 h-7" />
                  </div>

                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{pivot.targetRole}</h3>
                  
                  <div className="space-y-6 flex-grow">
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] font-label uppercase tracking-widest text-on-surface-variant">
                        <span>Compatibility</span>
                        <span>{pivot.matchPercentage}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-1000" 
                          style={{ width: `${pivot.matchPercentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="text-[10px] font-label uppercase tracking-widest text-on-surface-variant">Bridge the Gap</p>
                      <div className="flex flex-wrap gap-2">
                        {pivot.missingSkills.map((skill, sIdx) => (
                          <span 
                            key={sIdx} 
                            className="px-3 py-1 rounded-lg bg-surface-container-highest border border-outline-variant text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full mt-8 h-14 bg-surface-container-highest border border-outline-variant hover:bg-primary-container hover:text-white hover:border-primary-container rounded-2xl font-bold transition-all flex items-center justify-center gap-2 group/btn"
                    onClick={() => handleStartPathway(pivot)}
                  >
                    Start Pathway
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Salary Chart */}
        <section className="glass-card rounded-3xl p-8 border border-outline-variant">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div>
              <h2 className="text-2xl font-bold mb-2">Projected Salary Trajectory</h2>
              <p className="text-on-surface-variant">Comparison between current path and AI-optimized pivot.</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-outline-variant" />
                <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Current Path</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-xs font-label uppercase tracking-widest text-primary">Optimized Pivot</span>
              </div>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salaryData}>
                <defs>
                  <linearGradient id="colorProjected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0052ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0052ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#292a2b" vertical={false} />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#8d90a2', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#8d90a2', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  tickFormatter={(value) => `$${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1b1c1d', border: '1px solid #434656', borderRadius: '12px' }}
                  itemStyle={{ color: '#e3e2e3' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="current" 
                  stroke="#434656" 
                  fill="transparent" 
                  strokeWidth={2} 
                  strokeDasharray="5 5"
                />
                <Area 
                  type="monotone" 
                  dataKey="projected" 
                  stroke="#0052ff" 
                  fillOpacity={1} 
                  fill="url(#colorProjected)" 
                  strokeWidth={4}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Floating B2B Action Button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8 z-40"
      >
        <Button className="h-16 px-8 rounded-full bg-on-surface text-surface hover:bg-on-surface/90 shadow-2xl shadow-primary-container/20 border border-outline-variant flex items-center gap-3 group">
          <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          <span className="font-bold tracking-tight">Export Enterprise Portfolio</span>
        </Button>
      </motion.div>
    </div>
  );
}
