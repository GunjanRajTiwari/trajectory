import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { ArrowRight, Brain, Briefcase, Download, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { analysisResult, userProfile, setSelectedPivot } = useStore();

  if (!analysisResult) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Card className="p-10 text-center border-slate-200 shadow-xl max-w-md">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-8 h-8 text-slate-400" />
          </div>
          <CardTitle className="text-2xl font-bold text-slate-800 mb-2">No analysis found</CardTitle>
          <p className="text-slate-500 mb-8 leading-relaxed">Please complete your professional profile to generate your career trajectory.</p>
          <Button onClick={() => navigate('/')} className="w-full bg-indigo-600 hover:bg-indigo-700">Return to Onboarding</Button>
        </Card>
      </div>
    );
  }

  const getRiskColor = (score: number) => {
    if (score > 70) return 'text-rose-600 stroke-rose-600';
    if (score > 40) return 'text-amber-500 stroke-amber-500';
    return 'text-emerald-500 stroke-emerald-500';
  };

  const getRiskBg = (score: number) => {
    if (score > 70) return 'bg-rose-50';
    if (score > 40) return 'bg-amber-50';
    return 'bg-emerald-50';
  };

  const handleStartPathway = (pivot: any) => {
    setSelectedPivot(pivot);
    navigate('/learning');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 md:p-12 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
              Career Intelligence
            </h1>
            <p className="text-lg text-slate-500">
              Analysis for <span className="font-bold text-slate-700">{userProfile?.name}</span> • <span className="text-indigo-600 font-medium">{userProfile?.currentRole}</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-white border-slate-200 text-slate-600 shadow-sm hover:bg-slate-50">View Insights</Button>
            <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-100">Share Profile</Button>
          </div>
        </header>

        {/* Top Section: Risk Gauge */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-64 h-64">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="14"
                  fill="transparent"
                  className="text-slate-100"
                />
                <motion.circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="14"
                  fill="transparent"
                  strokeDasharray="691"
                  initial={{ strokeDashoffset: 691 }}
                  animate={{ strokeDashoffset: 691 - (691 * analysisResult.riskScore) / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={getRiskColor(analysisResult.riskScore)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-6xl font-black text-slate-800 tracking-tighter">{analysisResult.riskScore}%</span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1">Risk Score</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-2 space-y-6">
            <div className={`p-8 rounded-[2rem] border border-slate-200/50 ${getRiskBg(analysisResult.riskScore)} ${getRiskColor(analysisResult.riskScore)} shadow-sm`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/50 rounded-lg backdrop-blur-sm">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Automation Vulnerability Analysis</h2>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed font-medium">
                {analysisResult.riskReason}
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Card className="border-slate-200 shadow-sm bg-white p-5 flex items-center gap-4 hover:border-indigo-200 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Demand</p>
                  <p className="text-lg font-bold text-slate-800">High Growth</p>
                </div>
              </Card>
              <Card className="border-slate-200 shadow-sm bg-white p-5 flex items-center gap-4 hover:border-purple-200 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 border border-purple-100">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Skill Resilience</p>
                  <p className="text-lg font-bold text-slate-800">Adaptable</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Bottom Section: Pivots */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-100">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">Strategic Career Pivots</h2>
            </div>
            <p className="text-sm text-slate-400 font-bold uppercase tracking-widest">AI-Powered Recommendations</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {analysisResult.adjacentPivots.map((pivot, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
              >
                <Card className="group h-full border-slate-200 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 bg-white overflow-hidden flex flex-col">
                  <CardHeader className="pb-4">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2.5 bg-slate-50 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 border border-slate-100">
                        <Briefcase className="w-5 h-5 text-slate-400 group-hover:text-indigo-600" />
                      </div>
                      <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 border-emerald-100 font-black text-[10px] tracking-wider py-1 px-3">
                        {pivot.matchPercentage}% MATCH
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight">
                      {pivot.targetRole}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6 flex-grow">
                    <div className="space-y-3">
                      <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                        <span>Compatibility</span>
                        <span className="text-slate-600">{pivot.matchPercentage}%</span>
                      </div>
                      <Progress value={pivot.matchPercentage} className="h-2 bg-slate-100" />
                    </div>

                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Bridge the Gap</p>
                      <div className="flex flex-wrap gap-2">
                        {pivot.missingSkills.map((skill, sIdx) => (
                          <Badge 
                            key={sIdx} 
                            variant="outline" 
                            className="bg-white text-slate-600 border-slate-200 text-[10px] py-1 px-2.5 font-bold hover:border-indigo-300 transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <div className="p-8 pt-0 mt-auto">
                    <Button 
                      className="w-full group/btn bg-slate-900 hover:bg-indigo-600 text-white transition-all h-12 font-bold rounded-xl"
                      onClick={() => handleStartPathway(pivot)}
                    >
                      Start Upskilling Pathway
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating B2B Action Button */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-8 right-8"
      >
        <Button className="h-16 px-8 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-2xl shadow-slate-400 border border-slate-700 flex items-center gap-3 group">
          <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          <span className="font-bold tracking-tight">Export Enterprise Portfolio</span>
        </Button>
      </motion.div>
    </div>
  );
}
