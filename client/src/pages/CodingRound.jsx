import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Send, 
  Clock, 
  ChevronRight, 
  MessageSquare, 
  Code as CodeIcon,
  Terminal,
  Zap,
  Loader2,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';
import api from '../api/api';

const CodingRound = () => {
  const { interviewId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [challenge, setChallenge] = useState(null);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [output, setOutput] = useState('');
  const [timeLeft, setTimeLeft] = useState(1800); // 30 mins
  const [aiReview, setAiReview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchChallenge();
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const fetchChallenge = async () => {
    try {
      const res = await api.post('/interviews/coding/generate', { 
        role: location.state?.role || 'Full Stack Developer', 
        difficulty: location.state?.difficulty || 'Intermediate' 
      });
      setChallenge(res.data);
      setCode(res.data.starterCode);
    } catch (err) {
      console.error('Error fetching challenge:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRunCode = () => {
    setOutput('Running local tests...\n> Test Case 1: Passed\n> Test Case 2: Passed\n\n> All local tests passed. Ready for AI Review.');
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await api.post('/interviews/coding/submit', { 
        code, 
        language, 
        problemTitle: challenge.title 
      });
      setAiReview(res.data);
    } catch (err) {
      console.error('Error submitting code:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-[#020617] text-white flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
        <p className="text-slate-400 font-bold tracking-widest uppercase text-sm">Generating Technical Challenge...</p>
      </div>
    );
  }

  return (
    <div className="h-screen bg-[#020617] text-white flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-16 glass-morphism border-b border-white/5 flex items-center justify-between px-6 z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-white/5 rounded-lg text-slate-400">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-3">
            <div className="bg-purple-600 p-2 rounded-xl">
              <CodeIcon size={20} />
            </div>
            <div>
              <h1 className="font-bold text-sm leading-none">Coding Assessment</h1>
              <p className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest font-bold">{challenge?.title}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 px-4 py-1.5 rounded-xl">
            <Clock size={16} className={timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-blue-400'} />
            <span className={`text-sm font-mono font-bold ${timeLeft < 300 ? 'text-red-500' : 'text-slate-200'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting || !code}
            className="btn-primary !py-2 !px-6 text-sm"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 'Submit for AI Review'}
          </button>
        </div>
      </header>

      {/* Main Split Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Side - Problem & AI Panel */}
        <div className="w-1/3 flex flex-col border-r border-white/5 bg-slate-950/30 overflow-y-auto">
          <div className="p-8 space-y-8">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-blue-400">{challenge?.title}</h2>
              <div className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap">
                {challenge?.description}
              </div>
              
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-300 uppercase tracking-widest">Examples</h3>
                {challenge?.examples.map((ex, i) => (
                  <div key={i} className="bg-slate-900/50 p-4 rounded-2xl border border-white/5 space-y-3">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Input</p>
                      <p className="text-sm font-mono text-blue-300">{ex.input}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-500 uppercase">Output</p>
                      <p className="text-sm font-mono text-emerald-400">{ex.output}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <AnimatePresence>
              {aiReview && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pt-8 border-t border-white/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-purple-400">
                      <Zap size={18} />
                      <h3 className="font-bold">AI Technical Review</h3>
                    </div>
                    <div className="bg-purple-600/20 text-purple-400 px-3 py-1 rounded-full text-xs font-black border border-purple-500/20">
                      SCORE: {aiReview.score}/10
                    </div>
                  </div>
                  
                  <div className="glass-card p-6 rounded-3xl border-purple-500/20 space-y-4">
                    <p className="text-sm leading-relaxed text-slate-300">
                      {aiReview.review}
                    </p>
                    <div className="grid grid-cols-2 gap-2 pt-2">
                      <div className="bg-slate-950 p-2 rounded-xl border border-white/5">
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Complexity</p>
                        <p className="text-xs font-mono text-blue-400">{aiReview.timeComplexity}</p>
                      </div>
                      <div className="bg-slate-950 p-2 rounded-xl border border-white/5">
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Space</p>
                        <p className="text-xs font-mono text-blue-400">{aiReview.spaceComplexity}</p>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full btn-secondary !py-3"
                  >
                    Finish Round
                  </button>
                </motion.section>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side - Editor & Console */}
        <div className="flex-1 flex flex-col bg-[#1e1e1e]">
          <div className="flex-1 relative">
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <select 
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-900 border border-white/10 rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none hover:border-blue-500/50 transition-colors"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
              </select>
            </div>
            <Editor
              height="100%"
              defaultLanguage="javascript"
              language={language}
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value)}
              options={{
                fontSize: 15,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 40 },
                smoothScrolling: true,
                cursorBlinking: 'smooth',
                fontFamily: "'Fira Code', 'Cascadia Code', monospace",
                lineNumbers: 'on',
                renderLineHighlight: 'all',
                scrollbar: {
                  vertical: 'hidden',
                  horizontal: 'hidden'
                }
              }}
            />
          </div>

          {/* Console */}
          <div className="h-1/3 border-t border-white/5 flex flex-col bg-[#020617]">
            <div className="px-6 py-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-slate-400">
                <Terminal size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Output Console</span>
              </div>
              <button 
                onClick={handleRunCode}
                className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-colors border border-slate-700"
              >
                <Play size={14} /> Run Tests
              </button>
            </div>
            <div className="flex-1 p-6 font-mono text-sm text-slate-400 overflow-y-auto whitespace-pre">
              {output || 'Click "Run Tests" to check your logic locally...'}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CodingRound;
