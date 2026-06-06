import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Eye, VolumeX, Volume2, Wind, EyeOff, RotateCcw, Heart, Smile } from 'lucide-react';

export default function ZenControls() {
  const [isOpen, setIsOpen] = useState(false);
  const [eyeCareActive, setEyeCareActive] = useState(false);
  const [soundActive, setSoundActive] = useState(false);
  
  // Breathing guide helper state
  const [breathPhase, setBreathPhase] = useState<'In' | 'Hold' | 'Out'>('In');
  const [breathTimer, setBreathTimer] = useState(4);

  // Audio nodes referenced for synthesized warm ambient soundscape
  const audioCtxRef = useRef<AudioContext | null>(null);
  const synthNodesRef = useRef<{
    noiseNode: AudioWorkletNode | ScriptProcessorNode | null;
    filterNode: BiquadFilterNode | null;
    oscNode1: OscillatorNode | null;
    gainNode: GainNode | null;
  }>({ noiseNode: null, filterNode: null, oscNode1: null, gainNode: null });

  // Breathing Loop effect
  useEffect(() => {
    const breathInterval = setInterval(() => {
      setBreathTimer((prev) => {
        if (prev <= 1) {
          // Switch phase
          setBreathPhase((current) => {
            if (current === 'In') return 'Hold';
            if (current === 'Hold') return 'Out';
            return 'In';
          });
          return 4; // Rest to 4 seconds
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(breathInterval);
  }, []);

  // Synthesize soft, relaxing organic drone using Web Audio API
  useEffect(() => {
    if (soundActive) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Custom low-frequency warm synthesizer node
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const mainGain = ctx.createGain();

        // Very low soothing cosmic frequency
        osc.type = 'triangle';
        osc.frequency.value = 110; // A2 soothing core frequency

        // Mellow warm low-pass filter
        filter.type = 'lowpass';
        filter.frequency.value = 220;
        filter.Q.value = 3;

        // Soft amplitude modulation (simulating wave/steam)
        mainGain.gain.setValueAtTime(0.06, ctx.currentTime);

        osc.connect(filter);
        filter.connect(mainGain);
        mainGain.connect(ctx.destination);

        osc.start();

        // Slow modulation loop
        const lfo = setInterval(() => {
          if (ctx.state === 'running') {
            const time = ctx.currentTime;
            // Slowly sweep filter back and forth for wave effect
            filter.frequency.setValueAtTime(
              220 + Math.sin(time * 0.4) * 80,
              time
            );
            mainGain.gain.setValueAtTime(
              0.04 + Math.sin(time * 0.4) * 0.02,
              time
            );
          }
        }, 100);

        synthNodesRef.current = {
          noiseNode: null,
          filterNode: filter,
          oscNode1: osc,
          gainNode: mainGain
        };

        // Store reference to clean up intervals
        (ctx as any)._lfoInterval = lfo;

      } catch (err) {
        console.warn('Web Audio synthesis failed:', err);
      }
    } else {
      // Disconnect and stop sounds
      if (audioCtxRef.current) {
        try {
          if ((audioCtxRef.current as any)._lfoInterval) {
            clearInterval((audioCtxRef.current as any)._lfoInterval);
          }
          if (synthNodesRef.current.oscNode1) {
            synthNodesRef.current.oscNode1.stop();
          }
          audioCtxRef.current.close();
        } catch (e) {
          // ignore
        }
        audioCtxRef.current = null;
      }
    }

    return () => {
      if (audioCtxRef.current) {
        try {
          if ((audioCtxRef.current as any)._lfoInterval) {
            clearInterval((audioCtxRef.current as any)._lfoInterval);
          }
          if (synthNodesRef.current.oscNode1) {
            synthNodesRef.current.oscNode1.stop();
          }
          audioCtxRef.current.close();
        } catch (e) {
          // Ignore
        }
      }
    };
  }, [soundActive]);

  return (
    <>
      {/* Eye-care anti-fatigue screen warmth overlay (soothing candlelight filter) */}
      <AnimatePresence>
        {eyeCareActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.055 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="fixed inset-0 bg-[#e48300] mix-blend-multiply pointer-events-none z-[9999]"
            id="eyecare-filter"
          />
        )}
      </AnimatePresence>

      {/* Floating controls launcher button */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className={`p-3.5 rounded-full shadow-xl shadow-forest/15 border flex items-center justify-center cursor-pointer transition-all duration-300 ${
            isOpen 
              ? 'bg-gold-accent border-gold-accent text-forest rotate-90 scale-105'
              : 'bg-white text-forest border-forest/10 hover:border-gold-accent hover:text-gold-accent'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title="Open Eye Soothing Zen Center"
          id="btn-zen-center"
        >
          <Sparkles className="h-5 w-5 animate-pulse" />
        </motion.button>
      </div>

      {/* Zen Settings Panel drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -30, y: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -30, y: 30 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 left-6 z-40 w-80 max-w-[calc(100vw-3rem)] rounded-3xl bg-forest-dark/95 border border-gold-accent/30 text-white p-6 shadow-2xl backdrop-blur-md"
            id="zen-config-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-4.5 w-4.5 text-gold-accent" />
                <span className="font-serif font-bold text-lg text-beige-warm">
                  Zen Tea Harmony
                </span>
              </div>
              <span className="bg-forest-light border border-gold-accent/20 text-gold-accent text-[8.5px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
                Eye-Soothing
              </span>
            </div>

            <p className="font-sans text-xs text-beige-warm/80 leading-relaxed mb-5">
              Personalize your digital stay. Dim bright screens or play a cozy synthesized café acoustic sound wave.
            </p>

            {/* Toggle Panel List */}
            <div className="space-y-4">
              
              {/* Option 1: Warm Ambiance Overlay */}
              <div className="flex items-center justify-between bg-white/[0.04] p-3 rounded-2xl border border-white/5 hover:border-gold-accent/20 transition-all">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-xl flex items-center justify-center ${eyeCareActive ? 'bg-gold-accent/20 text-gold-accent' : 'bg-white/5 text-white/50'}`}>
                    {eyeCareActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                  </div>
                  <div>
                    <span className="block font-sans text-xs font-semibold text-white">Warm Ambiance</span>
                    <span className="block text-[10px] text-white/50">Reduces blue light strain</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setEyeCareActive(!eyeCareActive)}
                  className={`w-10 h-5.5 rounded-full transition-colors relative cursor-pointer ${eyeCareActive ? 'bg-gold-accent' : 'bg-white/20'}`}
                  id="toggle-warm-ambiance"
                >
                  <div className={`w-4.5 h-4.5 rounded-full bg-forest absolute top-0.5 transition-all ${eyeCareActive ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </div>

              {/* Option 2: Ambient Steam Hum */}
              <div className="flex items-center justify-between bg-white/[0.04] p-3 rounded-2xl border border-white/5 hover:border-gold-accent/20 transition-all">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-xl flex items-center justify-center ${soundActive ? 'bg-gold-accent/20 text-gold-accent' : 'bg-white/5 text-white/50'}`}>
                    {soundActive ? <Volume2 className="h-4 w-4 animate-pulse" /> : <VolumeX className="h-4 w-4" />}
                  </div>
                  <div>
                    <span className="block font-sans text-xs font-semibold text-white">Tea Garden Hum</span>
                    <span className="block text-[10px] text-white/50">Synthetic relaxing drone</span>
                  </div>
                </div>
                
                <button
                  onClick={() => setSoundActive(!soundActive)}
                  className={`w-10 h-5.5 rounded-full transition-colors relative cursor-pointer ${soundActive ? 'bg-gold-accent' : 'bg-white/20'}`}
                  id="toggle-ambient-hum"
                >
                  <div className={`w-4.5 h-4.5 rounded-full bg-forest absolute top-0.5 transition-all ${soundActive ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </div>

              {/* Guide component: Breathing Companion (Helps eye & body relaxation) */}
              <div className="bg-forest-light/60 p-4 rounded-2.5xl border border-gold-accent/15 space-y-3.5 text-center relative overflow-hidden">
                <span className="text-[9px] uppercase tracking-widest font-bold text-gold-accent block mb-1">
                  Paced Guided Breathing
                </span>

                {/* Pulsating Ring based on Breath phase */}
                <div className="flex justify-center my-1">
                  <motion.div
                    animate={{
                      scale: breathPhase === 'In' ? [1, 1.3] : breathPhase === 'Hold' ? 1.3 : [1.3, 1],
                    }}
                    transition={{
                      duration: 4,
                      ease: 'easeInOut',
                    }}
                    className="h-16 w-16 rounded-full border border-gold-accent/40 bg-gold-accent/5 flex flex-col items-center justify-center shadow-lg relative"
                  >
                    <Wind className="h-5 w-5 text-gold-accent" />
                  </motion.div>
                </div>

                <div className="space-y-1">
                  <span className="block font-serif text-sm font-bold text-beige-warm">
                    {breathPhase === 'In' && '🌬️ Breathe In...'}
                    {breathPhase === 'Hold' && '⏳ Pause and Hold...'}
                    {breathPhase === 'Out' && '😌 Exhale Slow...'}
                  </span>
                  
                  <span className="block font-mono text-[10px] text-white/40 uppercase tracking-widest">
                    Next status in {breathTimer}s
                  </span>
                </div>
              </div>

            </div>

            {/* Panel footer */}
            <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between text-[9px] text-white/40 uppercase tracking-widest font-mono">
              <span>Life is a Story. Rest well.</span>
              <Smile className="h-3.5 w-3.5 text-gold-accent" />
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
