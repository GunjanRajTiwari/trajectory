import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { motion } from 'motion/react';
import { Loader2, Rocket } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();
  const { setUserProfile, setAnalysisResult, setLoading, isLoading } = useStore();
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
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <Card className="border-slate-200 shadow-2xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center mb-2 border border-indigo-100">
              <Rocket className="w-7 h-7 text-indigo-600" />
            </div>
            <CardTitle className="text-3xl font-bold tracking-tight text-slate-800">Welcome to Trajectory</CardTitle>
            <CardDescription className="text-lg text-slate-500">
              Let's map out your career future. Tell us about your professional self.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-5">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-700 font-semibold">Full Name</Label>
                <Input
                  id="name"
                  placeholder="Jane Doe"
                  className="border-slate-200 focus:ring-indigo-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="text-slate-700 font-semibold">Current Role</Label>
                <Input
                  id="role"
                  placeholder="Senior Product Designer"
                  className="border-slate-200 focus:ring-indigo-500"
                  value={formData.currentRole}
                  onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skills" className="text-slate-700 font-semibold">Skills (comma separated)</Label>
                <Textarea
                  id="skills"
                  placeholder="React, UI Design, Product Strategy..."
                  className="border-slate-200 focus:ring-indigo-500 min-h-[80px]"
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience" className="text-slate-700 font-semibold">Experience Summary</Label>
                <Textarea
                  id="experience"
                  placeholder="Briefly describe your career journey..."
                  className="border-slate-200 focus:ring-indigo-500 min-h-[120px]"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>
            </div>

            <Button
              className="w-full h-14 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
              onClick={handleGenerate}
              disabled={isLoading || !formData.name || !formData.currentRole}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                  Analyzing Trajectory...
                </>
              ) : (
                'Generate Career Trajectory'
              )}
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
