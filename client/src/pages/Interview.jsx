import React, { useState, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    ChevronRight, 
    Loader2, 
    Send, 
    MessageSquare, 
    Clock, 
    AlertCircle,
    CheckCircle2,
    ArrowLeft,
    Sparkles,
    Mic,
    MicOff,
    Volume2
} from 'lucide-react';
import AIAvatar from '../components/AIAvatar';

const Interview = () => {
    const { interviewId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    
    const [questions, setQuestions] = useState(location.state?.questions || []);
    const [totalQuestions, setTotalQuestions] = useState(location.state?.totalQuestions || 5);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [startTime, setStartTime] = useState(Date.now());
    const [timeLeft, setTimeLeft] = useState(600); // 10 minutes total
    const [isListening, setIsListening] = useState(false);
    const [speechSupported, setSpeechSupported] = useState(true);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [feedback, setFeedback] = useState(null);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            setSpeechSupported(false);
        }
    }, []);

    // Auto-speak question when it changes
    useEffect(() => {
        if (questions.length > 0 && questions[currentQuestionIndex]) {
            // Small delay to allow transition to finish
            const timer = setTimeout(() => {
                speakQuestion(questions[currentQuestionIndex].question_text);
            }, 1000);
            return () => {
                clearTimeout(timer);
                window.speechSynthesis.cancel();
            };
        }
    }, [currentQuestionIndex, questions]);

    const toggleListening = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;

        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            let interimTranscript = '';
            let finalTranscript = '';

            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            
            if (finalTranscript) {
                setAnswer(prev => prev + ' ' + finalTranscript);
            }
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.start();
        window.recognition = recognition;
    };

    const stopListening = () => {
        if (window.recognition) {
            window.recognition.stop();
        }
        setIsListening(false);
    };

    const speakQuestion = (text) => {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        
        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const currentQuestion = questions[currentQuestionIndex];

    const handleSubmitAnswer = async () => {
        if (!answer.trim()) return;
        
        setIsSubmitting(true);
        try {
            const res = await api.post('/interviews/submit', { 
                questionId: currentQuestion.question_id, 
                answer,
                currentQuestionIndex,
                totalQuestions
            });

            setFeedback(res.data.feedback);
            
            // Wait for 3 seconds to show feedback before moving on
            setTimeout(() => {
                if (currentQuestionIndex < totalQuestions - 1) {
                    if (res.data.nextQuestion) {
                        setQuestions(prev => [...prev, res.data.nextQuestion]);
                    }
                    setCurrentQuestionIndex(currentQuestionIndex + 1);
                    setAnswer('');
                    setFeedback(null);
                    setStartTime(Date.now());
                } else {
                    window.speechSynthesis.cancel();
                    navigate(`/results/${interviewId}`);
                }
            }, 3000);

        } catch (err) {
            console.error('Error submitting answer:', err);
        } finally {
            setIsSubmitting(false);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (questions.length === 0) {
        return (
            <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center p-4">
                <AlertCircle size={48} className="text-red-500 mb-4" />
                <h2 className="text-2xl font-bold mb-2">No Questions Found</h2>
                <p className="text-slate-400 mb-6">Something went wrong while generating questions.</p>
                <button 
                    onClick={() => navigate('/')}
                    className="px-6 py-2 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors"
                >
                    Return to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">
            {/* Top Navigation */}
            <header className="glass border-b border-slate-800 px-8 py-4 flex justify-between items-center sticky top-0 z-20">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => {
                            if (window.confirm('Are you sure you want to leave? Your progress will not be saved.')) {
                                navigate('/');
                            }
                        }}
                        className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className="font-bold text-lg leading-none">AI Practice Session</h1>
                        <p className="text-xs text-slate-500 mt-1">Interview ID: #{interviewId}</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 bg-slate-900/50 border border-slate-800 px-4 py-2 rounded-xl">
                        <Clock size={16} className={timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-blue-400'} />
                        <span className={`text-sm font-mono font-bold ${timeLeft < 60 ? 'text-red-500' : 'text-slate-200'}`}>
                            {formatTime(timeLeft)}
                        </span>
                    </div>
                    <div className="hidden sm:flex items-center gap-2">
                        <div className="text-right">
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Progress</p>
                            <p className="text-sm font-bold">{currentQuestionIndex + 1} / {totalQuestions}</p>
                        </div>
                        <div className="w-12 h-12 rounded-full border-4 border-slate-800 flex items-center justify-center relative">
                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                                <circle 
                                    cx="24" cy="24" r="20" 
                                    fill="none" stroke="currentColor" strokeWidth="4" 
                                    className="text-blue-600"
                                    strokeDasharray={125.6}
                                    strokeDashoffset={125.6 - (125.6 * (currentQuestionIndex + 1)) / totalQuestions}
                                />
                            </svg>
                            <span className="text-[10px] font-bold">{Math.round(((currentQuestionIndex + 1) / totalQuestions) * 100)}%</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 max-w-5xl mx-auto w-full">
                <AnimatePresence mode="wait">
                    <motion.div 
                        key={currentQuestionIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4 }}
                        className="w-full space-y-8"
                    >
                        {/* Question Section */}
                        <div className="space-y-6 text-center">
                            <div className="flex justify-center mb-4">
                                <AIAvatar isSpeaking={isSpeaking} isThinking={isSubmitting} />
                            </div>
                            <motion.div 
                                initial={{ scale: 0.9 }}
                                animate={{ scale: 1 }}
                                className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest"
                            >
                                <Sparkles size={14} /> Question {currentQuestionIndex + 1}
                            </motion.div>
                            <div className="flex flex-col items-center gap-4">
                                <h2 className="text-2xl md:text-4xl font-bold leading-tight text-white max-w-3xl mx-auto">
                                    {currentQuestion.question_text}
                                </h2>
                                <button 
                                    onClick={() => speakQuestion(currentQuestion.question_text)}
                                    className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-blue-400 transition-colors border border-slate-700"
                                    title="Speak Question"
                                >
                                    <Volume2 size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Answer Section */}
                        <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 shadow-2xl space-y-6 relative overflow-hidden">
                            <AnimatePresence>
                                {feedback && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="absolute inset-0 z-10 bg-slate-900/95 flex flex-col items-center justify-center p-8 text-center backdrop-blur-sm"
                                    >
                                        <div className="bg-blue-600/20 p-4 rounded-full mb-4">
                                            <Sparkles className="text-blue-400" size={32} />
                                        </div>
                                        <h3 className="text-xl font-bold mb-2">AI Feedback</h3>
                                        <p className="text-slate-300 leading-relaxed max-w-md">{feedback}</p>
                                        <div className="mt-6 flex items-center gap-2 text-blue-400 text-sm font-bold animate-pulse">
                                            Preparing next question <Loader2 size={16} className="animate-spin" />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <label className="text-slate-400 text-sm font-medium flex items-center gap-2">
                                        <MessageSquare size={16} /> Your Professional Response
                                    </label>
                                    {speechSupported && (
                                        <button 
                                            onClick={toggleListening}
                                            className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                                                isListening 
                                                ? 'bg-red-500/20 text-red-500 border border-red-500/30 animate-pulse' 
                                                : 'bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20'
                                            }`}
                                        >
                                            {isListening ? <MicOff size={14} /> : <Mic size={14} />}
                                            {isListening ? 'Listening...' : 'Answer with Voice'}
                                        </button>
                                    )}
                                </div>
                                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                                    {answer.length} characters
                                </span>
                            </div>

                            <textarea 
                                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-6 py-6 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all min-h-[250px] md:min-h-[300px] text-lg leading-relaxed resize-none shadow-inner"
                                placeholder="Structure your answer clearly. Start with your approach, then dive into details..."
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                disabled={isSubmitting}
                            />

                            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-2">
                                <div className="flex items-center gap-2 text-slate-500 text-xs">
                                    <AlertCircle size={14} />
                                    <span>AI will evaluate content, clarity, and relevance.</span>
                                </div>
                                <button 
                                    onClick={handleSubmitAnswer}
                                    disabled={!answer.trim() || isSubmitting}
                                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold shadow-xl shadow-blue-600/20"
                                >
                                    {isSubmitting ? (
                                        <>Analyzing Response <Loader2 className="animate-spin" size={20} /></>
                                    ) : (
                                        <>
                                            {currentQuestionIndex === questions.length - 1 ? 'Finish Interview' : 'Next Question'} 
                                            <ChevronRight size={20} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Bottom Status Bar */}
            <footer className="p-4 flex justify-center">
                <div className="flex gap-2">
                    {[...Array(totalQuestions)].map((_, idx) => (
                        <div 
                            key={idx}
                            className={`h-1.5 w-8 rounded-full transition-all duration-500 ${
                                idx === currentQuestionIndex ? 'bg-blue-500 w-12' : 
                                idx < currentQuestionIndex ? 'bg-green-500/50' : 'bg-slate-800'
                            }`}
                        />
                    ))}
                </div>
            </footer>
        </div>
    );
};

export default Interview;
