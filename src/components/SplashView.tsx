/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { motion } from 'motion/react';
import { Film } from 'lucide-react';

interface SplashViewProps {
  onComplete: () => void;
}

export default function SplashView({ onComplete }: SplashViewProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="absolute inset-0 bg-[#050505] flex flex-col items-center justify-center p-6 text-center select-none">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="flex flex-col items-center"
      >
        {/* Projector Reel in Sophisticated Orange */}
        <div id="splash_reel_shell" className="w-28 h-28 bg-[#f27d26] rounded-full flex items-center justify-center shadow-lg shadow-[#000]/60 relative mb-8">
          <div className="w-16 h-16 border-4 border-dashed border-[#050505] rounded-full flex items-center justify-center animate-spin" style={{ animationDuration: '24s' }}>
            <Film className="w-8 h-8 text-[#050505]" />
          </div>
          {/* Inner dots representing projector feeds */}
          <div className="absolute w-2 h-2 rounded-full bg-[#050505] top-8 left-8"></div>
          <div className="absolute w-2 h-2 rounded-full bg-[#050505] top-8 right-8"></div>
          <div className="absolute w-2 h-2 rounded-full bg-[#050505] bottom-8 left-8"></div>
          <div className="absolute w-2 h-2 rounded-full bg-[#050505] bottom-8 right-8"></div>
        </div>

        <h1 id="splash_app_name" style={{ fontFamily: 'Georgia, serif' }} className="text-3xl font-bold tracking-tighter text-white leading-none italic flex items-center gap-2">
          <span className="bg-[#f27d26] text-black px-1.5 py-0.5 rounded-sm not-italic text-2xl font-sans font-bold">C</span> CINEPHILER
        </h1>
        
        <p id="splash_branding_quote" className="mt-4 text-white/60 text-sm leading-relaxed max-w-sm italic font-light px-4">
          &ldquo;Track films you&rsquo;ve watched. Save those you want to see.&rdquo;
        </p>
      </motion.div>

      {/* Loading micro indicator */}
      <div className="absolute bottom-16 flex items-center gap-1.5 justify-center">
        <span className="w-2 h-2 rounded-full bg-[#f27d26] opacity-30 animate-pulse"></span>
        <span className="w-2 h-2 rounded-full bg-[#f27d26] opacity-60 animate-pulse" style={{ animationDelay: '0.2s' }}></span>
        <span className="w-2 h-2 rounded-full bg-[#f27d26] animate-pulse" style={{ animationDelay: '0.4s' }}></span>
      </div>
    </div>
  );
}
