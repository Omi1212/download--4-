"use client";

import { useState, useEffect } from "react";
import Envelope from "@/components/envelope";
import SurpriseMessage from "@/components/surprise-message";

export default function Home() {
  const [step, setStep] = useState(0); // 0: closed, 1: peeking, 2: opened up, 3: resting on top
  const [unfoldStep, setUnfoldStep] = useState(0); // For unfolding the card pages
  const [isAnimating, setIsAnimating] = useState(false);

  // Effect to automatically transition from step 2 (up) to step 3 (resting)
  useEffect(() => {
    if (step === 2) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setStep(3);
        setIsAnimating(false);
      }, 750); // A bit longer than the 700ms transition

      return () => clearTimeout(timer);
    }
  }, [step]);

  const handleToggle = () => {
    if (isAnimating) return;
  
    if (step < 2) { // Steps 0 and 1: Open the envelope
      setStep(prev => prev + 1);
      return;
    }
  
    if (step === 3) {
      const MAX_UNFOLD_STEP = 5; // Total number of pages
      if (unfoldStep < MAX_UNFOLD_STEP - 1) {
        setUnfoldStep(prev => prev + 1);
      } else {
        // Reset everything
        setStep(0);
        setUnfoldStep(0);
      }
    }
  };

  const getInstructionText = () => {
    if (isAnimating) {
        return '...';
    }
    const MAX_UNFOLD_STEP = 5;
    switch (step) {
      case 0:
        return 'Haz clic en la carta para abrir';
      case 1:
        return 'Haz clic para sacar la carta';
      case 3:
        if (unfoldStep === 0) {
            return 'Haz clic para leer la carta';
        }
        if (unfoldStep < MAX_UNFOLD_STEP - 1) {
            return 'Sigue leyendo...';
        }
        return 'Haz clic para volver a guardar la carta';
      default:
        return '';
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 transition-colors duration-500 overflow-y-auto bg-background font-headline">
      <div 
        className="relative cursor-pointer w-full max-w-xl aspect-[16/10] mb-8"
        onClick={handleToggle}
      >
        <Envelope step={step}>
          <SurpriseMessage step={step} unfoldStep={unfoldStep} />
        </Envelope>
      </div>
      <p className="relative z-0 mt-8 text-sm text-muted-foreground animate-pulse">
        {getInstructionText()}
      </p>
    </main>
  );
}
