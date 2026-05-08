import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Sparkles } from 'lucide-react';

const AIAvatar = ({ isSpeaking, isThinking }) => {
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative">
        {/* Outer Glowing Rings */}
        <AnimatePresence>
          {isSpeaking && (
            <>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0.3 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 rounded-full bg-blue-500/30"
              />
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 0.5 }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                className="absolute inset-0 rounded-full bg-blue-400/20"
              />
            </>
          )}
        </AnimatePresence>

        {/* Thinking Pulse */}
        <AnimatePresence>
          {isThinking && (
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 border-2 border-dashed border-blue-500/50 rounded-full"
            />
          )}
        </AnimatePresence>

        {/* Main Avatar Body */}
        <motion.div
          animate={isSpeaking ? {
            scale: [1, 1.05, 1],
            borderColor: ['rgba(59, 130, 246, 0.8)', 'rgba(147, 197, 253, 1)', 'rgba(59, 130, 246, 0.8)'],
            boxShadow: [
              '0 0 20px rgba(59, 130, 246, 0.3)',
              '0 0 40px rgba(59, 130, 246, 0.6)',
              '0 0 20px rgba(59, 130, 246, 0.3)'
            ]
          } : {
            scale: 1,
            borderColor: 'rgba(59, 130, 246, 0.4)',
            boxShadow: '0 0 15px rgba(59, 130, 246, 0.1)'
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-slate-800 border-4 flex items-center justify-center shadow-2xl overflow-hidden"
        >
          {/* Inner Mesh/Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-indigo-500/10 opacity-50" />
          
          <User size={48} className={`z-10 transition-colors duration-500 ${isSpeaking ? 'text-blue-300' : 'text-slate-400'}`} />
          
          {/* Mouth Animation for Speaking */}
          {isSpeaking && (
            <motion.div 
              animate={{ 
                height: [2, 10, 2],
                width: [12, 16, 12],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{ duration: 0.3, repeat: Infinity }}
              className="absolute bottom-6 bg-blue-400 rounded-full blur-[2px] shadow-[0_0_10px_rgba(96,165,250,0.8)]"
            />
          )}
        </motion.div>

        {/* Status Indicator */}
        <div className="absolute -bottom-1 -right-1">
          <motion.div 
            animate={isSpeaking ? { scale: [1, 1.2, 1] } : { scale: 1 }}
            transition={{ duration: 1, repeat: Infinity }}
            className={`w-6 h-6 rounded-full border-4 border-slate-950 flex items-center justify-center ${
              isSpeaking ? 'bg-green-500' : isThinking ? 'bg-amber-500' : 'bg-blue-500'
            }`}
          >
            {isSpeaking ? (
              <Sparkles size={10} className="text-white" />
            ) : (
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            )}
          </motion.div>
        </div>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-400">
          {isSpeaking ? 'Interviewer is Speaking' : isThinking ? 'Analyzing Response...' : 'AI Interviewer'}
        </p>
      </div>
    </div>
  );
};

export default AIAvatar;
